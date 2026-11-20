import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SessionService } from './session.service';

export const authGuard: CanActivateFn = () => {
  const platformId = inject(PLATFORM_ID);
  const router = inject(Router);
  const attempted = router.url;
  const returnUrl = attempted.startsWith('/') && !attempted.startsWith('//') ? attempted : '/dashboard';
  const login = router.createUrlTree(['/login'], { queryParams: { returnUrl } });

  if (!isPlatformBrowser(platformId)) {
    return login;
  }

  const session = inject(SessionService);
  session.restore();
  return session.isLoggedIn() ? true : login;
};
