import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SessionService } from './session.service';

export const adminGuard: CanActivateFn = () => {
  const platformId = inject(PLATFORM_ID);
  const router = inject(Router);
  const session = inject(SessionService);

  if (!isPlatformBrowser(platformId)) {
    return router.createUrlTree(['/login']);
  }

  session.restore();
  if (!session.isLoggedIn()) {
    return router.createUrlTree(['/login'], { queryParams: { returnUrl: '/admin/exercise-videos' } });
  }
  return session.isAdmin() ? true : router.createUrlTree(['/dashboard']);
};
