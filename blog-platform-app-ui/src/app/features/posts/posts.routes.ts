import {Routes} from '@angular/router';
import {authGuards} from '@core/guards/auth.guards';
import {guestGuard} from '@core/guards/guest.guard';
import {ownerGuard} from '@core/guards/owner.guard';
import {unsavedChangesGuard} from '@core/guards/unsaved-changes.guard';

export const postsRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/post-home/post-home')
      .then((m) => m.PostHome),
    canActivate: [guestGuard]
  },
  {
    path: 'explore',
    loadComponent: () => import('./pages/posts-explore/posts-explore')
      .then((m) => m.PostsExplore),
  },
  {
    path: 'explore/:postId',
    loadComponent: () => import('./pages/post-details/post-details')
      .then((m) => m.PostDetails),
    canDeactivate: [unsavedChangesGuard]
  },
  {
    path: 'add',
    loadComponent: () => import('./pages/post-add/post-add')
      .then((m) => m.PostAdd),
    canActivate: [authGuards],
    canDeactivate: [unsavedChangesGuard]
  },
  {
    path: 'edit/:postId',
    loadComponent: () => import('./pages/post-edit/post-edit')
      .then((m) => m.PostEdit),
    canActivate: [authGuards, ownerGuard],
    canDeactivate: [unsavedChangesGuard]
  },

];
