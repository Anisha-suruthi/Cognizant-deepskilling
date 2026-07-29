import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { Course } from '../../models/course.model';
import { CourseCardComponent } from '../../components/course-card/course-card.component';
import { CourseSummaryWidgetComponent } from '../../components/course-summary-widget/course-summary-widget.component';
import { NotificationComponent } from '../../components/notification/notification.component';
import { HighlightDirective } from '../../directives/highlight.directive';

import { CourseService } from '../../services/course.service';
import { EnrollmentService } from '../../services/enrollment.service';
import * as CourseActions from '../../store/course/course.actions';
import * as EnrollmentActions from '../../store/enrollment/enrollment.actions';
import { selectAllCourses, selectCoursesLoading, selectCoursesError } from '../../store/course/course.selectors';
import { selectEnrolledIds } from '../../store/enrollment/enrollment.selectors';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [
    CommonModule,
    CourseCardComponent,
    CourseSummaryWidgetComponent,
    NotificationComponent,
    HighlightDirective
  ],
  templateUrl: './course-list.component.html',
  styleUrl: './course-list.component.css'
})
export class CourseListComponent implements OnInit {
  // 96. NgRx Store Observables for Async Pipe
  courses$: Observable<Course[]>;
  loading$: Observable<boolean>;
  error$: Observable<string | null>;
  enrolledIds$: Observable<number[]>;

  selectedCourseId: number | null = null;
  searchParam: string | null = null;
  errorMessage: string = '';

  constructor(
    // 60. Inject CourseService & EnrollmentService via constructor
    private courseService: CourseService,
    private enrollmentService: EnrollmentService,
    private router: Router,
    private route: ActivatedRoute,
    private store: Store
  ) {
    // 96. Select state slices from NgRx Store
    this.courses$ = this.store.select(selectAllCourses);
    this.loading$ = this.store.select(selectCoursesLoading);
    this.error$ = this.store.select(selectCoursesError);
    this.enrolledIds$ = this.store.select(selectEnrolledIds);
  }

  ngOnInit(): void {
    // 96. Dispatch loadCourses action on initialization
    this.store.dispatch(CourseActions.loadCourses());

    // 71. Read query parameter search: /courses?search=angular
    this.searchParam = this.route.snapshot.queryParamMap.get('search');
    if (this.searchParam) {
      console.log('Query Parameter search detected:', this.searchParam);
    }
  }

  // 70. Navigate to /courses/:id when card is clicked
  navigateToCourse(courseId: number): void {
    this.router.navigate(['/courses', courseId]);
  }

  // 71. Update URL query parameter
  onSearchQuery(term: string): void {
    this.router.navigate(['/courses'], { queryParams: { search: term } });
  }

  // 100. Dispatch NgRx enroll action
  onEnroll(courseId: number): void {
    this.selectedCourseId = courseId;
    this.enrollmentService.enroll(courseId);
    this.store.dispatch(EnrollmentActions.enrollInCourse({ courseId }));
  }

  trackByCourseId(index: number, course: Course): number {
    return course.id;
  }
}
