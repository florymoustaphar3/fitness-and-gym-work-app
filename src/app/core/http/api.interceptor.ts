import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '@env/environment';

/** Sends the session cookie to our own API only, never to third-party URLs. */
export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith(`${environment.apiUrl}/`)) {
    return next(req);
  }
  return next(
    req.clone({
      withCredentials: true,
      setHeaders: { 'X-Requested-With': 'XMLHttpRequest' },
    }),
  );
};
