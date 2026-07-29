import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * 75. AuthGuard CanActivate implementation
 * Protects routes requiring user login authentication.
 */
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  }

  console.warn('AuthGuard: Access denied. Redirecting to home...');
  router.navigate(['/']);
  return false;
};
