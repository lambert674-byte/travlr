import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Authentication } from '../services/authentication';

// Prevent unauthenticated users from accessing protected routes
export const authGuard: CanActivateFn = () => {

  const auth = inject(Authentication);
  const router = inject(Router);

  // Allow access when the user has an unexpired token
  if (auth.isLoggedIn()) {
    return true;
  }

  // Remove any expired or invalid token
  auth.logout();

  // Redirect unauthenticated users to the login page
  return router.createUrlTree(['/login']);
};