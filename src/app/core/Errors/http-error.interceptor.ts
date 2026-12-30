import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../service/auth-service';

export const httpErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const authService = inject(AuthService);

  return next(req).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse) {
        const isLoginRequest = req.url.includes('/api/v1/auth/login');

        if (error.status === 401 && !isLoginRequest) {
          authService.clearSession();
          void router.navigate(['/login']);
        } else if (error.status === 403) {
          void router.navigate(['/']);
        } else if (error.status >= 500) {
          console.error('Server error:', error.status, error.message);
        }
      }

      return throwError(() => error);
    }),
  );
};
