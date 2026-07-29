import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { StudentProfile } from '../../models/student.model';
import { EnrollmentService } from '../../services/enrollment.service';
import { Course } from '../../models/course.model';
import { selectEnrolledCourses } from '../../store/enrollment/enrollment.selectors';

@Component({
  selector: 'app-student-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-profile.component.html',
  styleUrl: './student-profile.component.css'
})
export class StudentProfileComponent implements OnInit {
  student: StudentProfile = {
    id: 2026001,
    name: 'Anisha Suruthi',
    email: 'anisha.suruthi@university.edu',
    department: 'Computer Science & Engineering',
    gpa: 3.8,
    enrolledCoursesCount: 3,
    availableCoursesCount: 12
  };

  // Service enrolled courses fallback
  serviceEnrolledCourses: Course[] = [];

  // NgRx Cross-Slice Selector Observable
  storeEnrolledCourses$: Observable<Course[]>;

  // 66. Inject EnrollmentService & NgRx Store in constructor
  constructor(
    private enrollmentService: EnrollmentService,
    private store: Store
  ) {
    // 99. Cross-Slice selector reading joined course + enrollment state
    this.storeEnrolledCourses$ = this.store.select(selectEnrolledCourses);
  }

  ngOnInit(): void {
    // 66. Display list of enrolled courses using getEnrolledCourses()
    this.serviceEnrolledCourses = this.enrollmentService.getEnrolledCourses();
    console.log('Enrolled courses fetched via EnrollmentService:', this.serviceEnrolledCourses);
  }
}
