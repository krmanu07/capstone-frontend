import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = (_r, s) => {
  const a = inject(AuthService);
  return a.isLoggedIn() || inject(Router).createUrlTree(['/login'], { queryParams: { next: s.url } });
};
export const adminGuard: CanActivateFn = () => {
  const a = inject(AuthService);
  return a.isAdmin() || inject(Router).createUrlTree(['/']);
};
