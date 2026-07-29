import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { map, tap, catchError, retry } from 'rxjs/operators';
import { Course } from '../models/course.model';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private apiUrl = 'http://localhost:3000/courses';

  // Fallback initial data in case JSON Server is offline during UI testing
  private mockCourses: Course[] = [
    {
      id: 101,
      name: 'Data Structures & Algorithms',
      code: 'CS101',
      credits: 4,
      gradeStatus: 'passed',
      description: 'Core fundamentals of data organization, trees, graphs, and algorithmic efficiency.'
    },
    {
      id: 102,
      name: 'Database Management Systems',
      code: 'CS102',
      credits: 3,
      gradeStatus: 'passed',
      description: 'Relational algebra, SQL, normalization, transaction management, and indexing.'
    },
    {
      id: 103,
      name: 'Full Stack Web Development with Angular',
      code: 'CS103',
      credits: 4,
      gradeStatus: 'pending',
      description: 'Modern frontend Architecture, RxJS, state management, components, and HTTP REST APIs.'
    },
    {
      id: 104,
      name: 'Operating System Design',
      code: 'CS104',
      credits: 3,
      gradeStatus: 'failed',
      description: 'Process scheduling, memory virtualization, concurrency, lock mechanisms, and filesystems.'
    },
    {
      id: 105,
      name: 'Artificial Intelligence & Machine Learning',
      code: 'CS105',
      credits: 5,
      gradeStatus: 'pending',
      description: 'Supervised & unsupervised learning models, neural networks, optimization, and computer vision.'
    }
  ];

  constructor(private http: HttpClient) {}

  /**
   * 79, 83, 84, 85, 86. Fetch courses via HTTP GET
   * Applies RxJS operators: retry(2), map(), tap(), and catchError()
   *
   * TAP VS MAP EXPLANATION (Hands-On 8 Step 85):
   * `tap` is designed strictly for side effects (logging, debugging, analytics) without mutating
   * the emitted data stream. Using `map` for side-effects is bad practice because `map` is meant
   * solely for pure data transformations.
   */
  getCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(this.apiUrl).pipe(
      // 86. Retry failed HTTP requests up to 2 times before throwing error
      retry(2),
      // 85. tap operator for clean side-effect logging
      tap((courses) => console.log('Courses loaded via HTTP Client:', courses.length)),
      // 83. map operator to transform data stream (filter out invalid credit courses)
      map((courses) => courses.filter((c) => c.credits > 0)),
      // 84. catchError operator to handle errors gracefully
      catchError(this.handleError)
    );
  }

  /**
   * 79. Get single course by ID
   */
  getCourseById(id: number): Observable<Course> {
    return this.http.get<Course>(`${this.apiUrl}/${id}`).pipe(
      retry(2),
      tap((course) => console.log('Course details fetched for ID:', course.id)),
      catchError((err) => {
        // Fallback to local mock if server is unavailable
        const found = this.mockCourses.find((c) => c.id === Number(id));
        if (found) {
          return of(found);
        }
        return this.handleError(err);
      })
    );
  }

  /**
   * 81. POST method: Create a new course
   */
  createCourse(course: Omit<Course, 'id'>): Observable<Course> {
    return this.http.post<Course>(this.apiUrl, course).pipe(
      tap((newCourse) => console.log('New course created via POST:', newCourse)),
      catchError(this.handleError)
    );
  }

  /**
   * 82. PUT method: Update an existing course
   */
  updateCourse(id: number, course: Course): Observable<Course> {
    return this.http.put<Course>(`${this.apiUrl}/${id}`, course).pipe(
      tap((updated) => console.log('Course updated via PUT:', updated)),
      catchError(this.handleError)
    );
  }

  /**
   * 82. DELETE method: Remove a course
   */
  deleteCourse(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(
      tap(() => console.log('Course deleted via DELETE, ID:', id)),
      catchError(this.handleError)
    );
  }

  // Synchronous getter for Hands-On 6 compatibility
  getCoursesSync(): Course[] {
    return this.mockCourses;
  }

  // Global HTTP Error Handler
  private handleError(error: HttpErrorResponse): Observable<never> {
    console.error('CourseService HTTP Error:', error);
    return throwError(() => new Error('Failed to communicate with Course API. Please ensure JSON server is running.'));
  }
}
