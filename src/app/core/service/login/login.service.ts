import { HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { TranslationService } from '../../../shared/i18n/translation.service';
import { LoginRequest } from '../../model/Request/login-request.model';
import { LoginResponse } from '../../model/Response/login-response.model';
import { AuthService } from '../auth-service';
import { LoginApiService } from './login-api.service';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private readonly loginApi = inject(LoginApiService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly translationService = inject(TranslationService);

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.loginApi
      .authenticate({
        email: credentials.email.trim(),
        password: credentials.password,
      })
      .pipe(
        tap((response) => {
          this.authService.saveSession(response.token, response.role);
          void this.router.navigate(['/']);
        }),
        catchError((error: unknown) => {
          const message = this.resolveErrorMessage(error);
          return throwError(() => new Error(message));
        }),
      );
  }

  private resolveErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 401) {
        return this.translationService.translate('login.error.invalidCredentials');
      }
      if (error.status === 0) {
        return this.translationService.translate('login.error.network');
      }
      if (error.status >= 500) {
        return this.translationService.translate('login.error.server');
      }
      if (typeof error.error === 'string' && error.error.trim().length > 0) {
        return error.error;
      }
      if (
        error.error &&
        typeof error.error === 'object' &&
        'message' in error.error &&
        typeof (error.error as { message: unknown }).message === 'string'
      ) {
        return (error.error as { message: string }).message;
      }
    }

    return this.translationService.translate('login.error.generic');
  }
}
