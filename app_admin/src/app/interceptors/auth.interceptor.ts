import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { Authentication } from '../services/authentication';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const authentication = inject(Authentication);

  const isProtectedRequest =
    (req.url === '/api/trips' ||
      req.url.startsWith('/api/trips/')) &&
    ['POST', 'PUT', 'DELETE'].includes(req.method);

  if (isProtectedRequest && authentication.isLoggedIn()) {

    const token = authentication.getToken();

    if (token) {
      const authenticatedRequest = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });

      return next(authenticatedRequest);
    }
  }

  return next(req);
};