import {CanActivateFn, Router} from '@angular/router';
import {inject} from '@angular/core';
import {PostStateService} from '@state/post-state.service';
import {AuthStateService} from '@state/auth-state.service';
import {catchError, map, of} from 'rxjs';

export const ownerGuard: CanActivateFn = (route, state) => {
  const postState = inject(PostStateService);
  const authState = inject(AuthStateService);
  const router = inject(Router);

  const postId = Number(route.paramMap.get('postId'));

  if(!postId) {
    return router.createUrlTree(['/posts/explore']);
  }

  return postState.getPostById(postId).pipe(
    map(post => {
      const currentUserId = authState.currentUser()?.id;

      if(post.user.id === currentUserId) {
        return true;
      } else {
        return router.createUrlTree(['/posts/explore']);
      }
    }),
    catchError(() => {
      return of(router.createUrlTree(['/posts/explore']));
    })
  );
};
