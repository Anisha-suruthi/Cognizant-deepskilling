import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseService } from '../../services/course.service';
import { Course } from '../../models/course.model';

@Component({
  selector: 'app-course-summary-widget',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="summary-widget">
      <h4>📊 Shared Course Data Widget (Singleton Verification)</h4>
      <p>Live Course Count: <strong>{{ courseCount }}</strong></p>
      <ul>
        <li *ngFor="let c of courses">{{ c.code }}: {{ c.name }} ({{ c.credits }} Cr)</li>
      </ul>
    </div>
  `,
  styles: [`
    .summary-widget {
      background: #f1f5f9;
      border: 1px solid #cbd5e1;
      padding: 1rem 1.25rem;
      border-radius: 10px;
      margin-top: 1.5rem;
    }
    .summary-widget h4 { margin-bottom: 0.5rem; color: #1e293b; }
    .summary-widget ul { margin-top: 0.5rem; padding-left: 1.25rem; color: #475569; font-size: 0.9rem; }
  `]
})
export class CourseSummaryWidgetComponent implements OnInit {
  courses: Course[] = [];
  courseCount: number = 0;

  // 62. Demonstrates Singleton Service pattern across multiple components
  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    this.courses = this.courseService.getCoursesSync();
    this.courseCount = this.courses.length;
  }
}
