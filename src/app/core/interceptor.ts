import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, switchMap, throwError } from 'rxjs';
import { AuthService } from './auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const withToken = (t: string | null) => (t ? req.clone({ setHeaders: { Authorization: `Bearer ${t}` } }) : req);
  return next(withToken(auth.access)).pipe(
    catchError((e: HttpErrorResponse) => {
      const authCall = /\/auth\/(login|register|refresh|logout)$/.test(req.url);
      if (e.status !== 401 || authCall || !auth.refreshToken) return throwError(() => e);
      return auth.refresh().pipe(
        switchMap(t => next(withToken(t.access_token))),
        catchError(err => { auth.clear(); return throwError(() => err); }));
    }));
};

export const errText = (e: any, fallback = 'Something went wrong') => {
  const d = e?.error?.detail;
  return typeof d === 'string' ? d : Array.isArray(d) ? d.map((x: any) => x.msg).join(', ') : fallback;
};
