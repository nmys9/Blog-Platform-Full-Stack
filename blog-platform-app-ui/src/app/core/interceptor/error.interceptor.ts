import {HttpHandlerFn, HttpInterceptorFn, HttpRequest} from '@angular/common/http';
import {catchError, throwError} from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {
  return next(req).pipe(
    catchError((error) => {
      if (error.status === 0 ) {
        return throwError(() =>
          new Error('Unable to connect to the server. Please try again later.')
        );
      }

      const message = error.error?.message || error.message || 'An unexpected error occurred.';
      return throwError(() => new Error(message));
    })
  );

}
