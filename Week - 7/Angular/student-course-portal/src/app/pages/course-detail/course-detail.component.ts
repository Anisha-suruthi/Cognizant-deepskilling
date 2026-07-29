import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CourseService } from '../../services/course.service';
import { EnrollmentService } from '../../services/enrollment.service';
import { Course } from '../../models/course.model';
import { CreditLabelPipe } from '../../pipes/credit-label.pipe';
import { switchMap } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, CreditLabelPipe],
  templateUrl: './course-detail.component.html',
  styleUrl: './course-detail.component.css'
})
export class CourseDetailComponent implements OnInit {
  course: Course | null = null;
  enrolledStudents: any[] = [];
  courseId: number = 0;
  isLoading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private courseService: CourseService,
    private enrollmentService: EnrollmentService
  ) {}

  ngOnInit(): void {
    // 69. Read route parameter :id from ActivatedRoute
    const idParam = this.route.snapshot.paramMap.get('id');
    this.courseId = idParam ? Number(idParam) : 0;

    if (this.courseId) {
      // 69. Load course details using CourseService
      this.courseService.getCourseById(this.courseId).subscribe({
        next: (data) => {
          this.course = data;
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Error loading course details:', err);
          this.isLoading = false;
        }
      });

      // 87. SWITCHMAP CHAINING EXPLANATION (Hands-On 8 Step 87):
      // switchMap is used to chain two asynchronous HTTP calls (Route param change -> Enrolled students API).
      // If a new route ID arrives before the previous student request finishes, switchMap automatically
      // CANCELS the previous inner Observable subscription, preventing out-of-order responses and race conditions.
      this.route.paramMap.pipe(
        switchMap((params) => {
          const id = Number(params.get('id'));
          return id ? this.enrollmentService.getStudentsByCourse(id) : of([]);
        })
      ).subscribe((students) => {
        this.enrolledStudents = students;
      });
    }
  }
}
