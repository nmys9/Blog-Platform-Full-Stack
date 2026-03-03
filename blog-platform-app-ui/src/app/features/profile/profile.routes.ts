import {Routes} from '@angular/router';
import {unsavedChangesGuard} from '@core/guards/unsaved-changes.guard';

export const profileRoutes: Routes = [
  {
    path: 'me',
    loadComponent: () => import('./pages/my-profile/my-profile')
      .then((m) => m.MyProfile),
    canDeactivate: [unsavedChangesGuard]
  },
  {
    path: 'me/posts',
    loadComponent: () => import('./pages/my-posts/my-posts')
      .then((m) => m.MyPosts),
  },
];
