import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

/**
 * 90. ErrorHandlerInterceptor handling global HTTP errors (401, 500)
 */
export const errorHandlerInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      console.error('Global HTTP Interceptor Caught Error:', error.status, error.message);

      if (error.status === 401) {
        console.warn('Unauthorized (401) request! Redirecting to home...');
        router.navigate(['/']);
      } else if (error.status === 500) {
        alert('Server Error (500): An unexpected backend error occurred.');
      }

      return throwError(() => error);
    })
  );
};
