import {HttpHandlerFn, HttpInterceptorFn, HttpRequest} from '@angular/common/http';
import {inject} from '@angular/core';
import {TokenService} from '@core/auth/token.service';
import {Router} from '@angular/router';
import {AuthStateService} from '@state/auth-state.service';
import {catchError, throwError} from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn)=> {
  const tokenService = inject(TokenService);
  const authState = inject(AuthStateService);
  const router = inject(Router);
  const token = tokenService.getToken();

  const authReq = token ? req.clone({
    setHeaders: { Authorization: `Bearer ${token}` }
  }) : req;

  return next(authReq).pipe(
    catchError((error) => {
      const isPublicGet = req.method === 'GET' &&
        (req.url.includes('/posts') || req.url.includes('/categories'));

      const isAuthRoute = req.url.includes('/auth/login') ||
        req.url.includes('/auth/register');

      if(error.status === 401 && !isPublicGet && !isAuthRoute) {
        authState.clearSession();
        router.navigateByUrl('/auth/login');
      }
      return throwError(() => error);
    })
  );


}
