import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from './auth';

export const authGuard: CanActivateFn = (route, state) => {

  const auth = inject(Auth);
  const router = inject(Router);

  if (auth.isLoggedIn()) {
    return true;
  }

  // remember the page the user wanted, so the login page can send them back after login
  return router.createUrlTree(['/login'], {
    queryParams: { returnUrl: state.url }
  });

};
