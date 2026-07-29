import { HttpInterceptorFn } from '@angular/common/http';

/**
 * 88. AuthInterceptor adding Authorization Header to outgoing HTTP requests
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authReq = req.clone({
    setHeaders: {
      Authorization: 'Bearer mock-token-12345'
    }
  });
  return next(authReq);
};
