import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CourseService } from './course.service';
import { Course } from '../models/course.model';

@Injectable({
  providedIn: 'root'
})
export class EnrollmentService {
  // 63. Internal state managing enrolled course IDs
  private enrolledCourseIds: number[] = [101, 102];

  // 64. Service-to-Service Injection: Injecting CourseService & HttpClient into EnrollmentService
  constructor(
    private courseService: CourseService,
    private http: HttpClient
  ) {}

  enroll(courseId: number): void {
    if (!this.isEnrolled(courseId)) {
      this.enrolledCourseIds.push(courseId);
      console.log(`Enrolled in course ID: ${courseId}. Current enrolled list:`, this.enrolledCourseIds);
    }
  }

  unenroll(courseId: number): void {
    const index = this.enrolledCourseIds.indexOf(courseId);
    if (index !== -1) {
      this.enrolledCourseIds.splice(index, 1);
      console.log(`Unenrolled from course ID: ${courseId}. Current enrolled list:`, this.enrolledCourseIds);
    }
  }

  isEnrolled(courseId: number): boolean {
    return this.enrolledCourseIds.includes(courseId);
  }

  getEnrolledCourseIds(): number[] {
    return [...this.enrolledCourseIds];
  }

  /**
   * 63. Uses CourseService internally to resolve enrolled IDs to full Course objects
   */
  getEnrolledCourses(): Course[] {
    const allCourses = this.courseService.getCoursesSync();
    return allCourses.filter((course) => this.enrolledCourseIds.includes(course.id));
  }

  /**
   * 87. Used for switchMap chaining test in Hands-On 8
   * Fetches students enrolled in a specific course ID from backend API
   */
  getStudentsByCourse(courseId: number): Observable<any[]> {
    return this.http.get<any[]>(`http://localhost:3000/students?courseId=${courseId}`);
  }
}
