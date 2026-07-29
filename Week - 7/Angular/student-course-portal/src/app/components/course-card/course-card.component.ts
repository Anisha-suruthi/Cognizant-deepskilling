import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { Course } from '../../models/course.model';
import { CreditLabelPipe } from '../../pipes/credit-label.pipe';
import { HighlightDirective } from '../../directives/highlight.directive';
import { EnrollmentService } from '../../services/enrollment.service';
import * as EnrollmentActions from '../../store/enrollment/enrollment.actions';
import { selectEnrolledIds } from '../../store/enrollment/enrollment.selectors';

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [CommonModule, CreditLabelPipe, HighlightDirective],
  templateUrl: './course-card.component.html',
  styleUrl: './course-card.component.css'
})
export class CourseCardComponent implements OnChanges {
  @Input() course!: Course;
  @Input() isEnrolled: boolean = false;

  @Output() enrollRequested = new EventEmitter<number>();

  isExpanded: boolean = false;
  enrolledIds$: Observable<number[]>;

  // 65. Inject EnrollmentService & NgRx Store into CourseCardComponent
  constructor(
    private enrollmentService: EnrollmentService,
    private store: Store
  ) {
    // 100. Select enrolled course IDs observable from NgRx Store
    this.enrolledIds$ = this.store.select(selectEnrolledIds);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['course']) {
      const prev = changes['course'].previousValue;
      const curr = changes['course'].currentValue;
      console.log('ngOnChanges fired - Course input changed:', { previousValue: prev, currentValue: curr });
    }
  }

  toggleDetails(): void {
    this.isExpanded = !this.isExpanded;
  }

  /**
   * 65, 100. Enroll/Unenroll button click handler
   * Calls EnrollmentService and dispatches NgRx action
   */
  onEnrollToggle(event: Event): void {
    event.stopPropagation();
    const id = this.course.id;

    if (this.enrollmentService.isEnrolled(id)) {
      this.enrollmentService.unenroll(id);
      this.store.dispatch(EnrollmentActions.unenrollFromCourse({ courseId: id }));
    } else {
      this.enrollmentService.enroll(id);
      this.store.dispatch(EnrollmentActions.enrollInCourse({ courseId: id }));
    }

    this.enrollRequested.emit(id);
  }

  get cardClasses(): { [key: string]: boolean } {
    return {
      'card--enrolled': this.isEnrolled || this.enrollmentService.isEnrolled(this.course?.id ?? 0),
      'card--full': (this.course?.credits ?? 0) >= 4,
      'expanded': this.isExpanded
    };
  }

  get borderStyle(): { [key: string]: string } {
    let color = '#94a3b8';
    if (this.course?.gradeStatus === 'passed') {
      color = '#16a34a';
    } else if (this.course?.gradeStatus === 'failed') {
      color = '#dc2626';
    }
    return {
      'border-left': `6px solid ${color}`
    };
  }
}
