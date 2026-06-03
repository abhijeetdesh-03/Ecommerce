import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth/auth.service';
import { catchError, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const user = authService.currentUser();
  
  let clonedRequest = req;
  if (user?.token) {
    clonedRequest = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${user.token}`)
    });
  }

  return next(clonedRequest).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        // Auto logout and show login modal
        authService.logout();
        authService.openAuthModal('login');
      }
      return throwError(() => error);
    })
  );
};
