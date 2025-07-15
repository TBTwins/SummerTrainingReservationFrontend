import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth-service/auth';

export const roleGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const allowedRoles = route.data['roles'] as string[] | undefined;
  const userRole = auth.getUserRole();

  if (allowedRoles && userRole && allowedRoles.includes(userRole)) {
    return true;
  }

  // Role not authorized, redirect to unauthorized page
  return router.parseUrl('/unauthorized');
};
