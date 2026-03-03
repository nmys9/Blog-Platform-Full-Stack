import {Role} from '@features/auth/models/role.model';
import {CanActivateFn, Router} from '@angular/router';
import {inject} from '@angular/core';
import {AuthStateService} from '@state/auth-state.service';

export function roleGuard(requiredRole: Role): CanActivateFn {
  return () => {
    const authState = inject(AuthStateService);
    const router = inject(Router);

    if( authState.currentUser()?.role === requiredRole) {
      return true;
    }

    return router.createUrlTree(['/posts']);
  }
}
