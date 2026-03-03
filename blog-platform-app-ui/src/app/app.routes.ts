import { Routes } from '@angular/router';
import {guestGuard} from '@core/guards/guest.guard';
import {authGuards} from '@core/guards/auth.guards';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes')
      .then((m) => m.authRoutes),
    canActivate: [guestGuard]
  },
  {
    path: 'posts',
    loadChildren: () => import('./features/posts/posts.routes')
      .then((m) => m.postsRoutes),
  },
  {
    path: 'profile',
    loadChildren: () => import('./features/profile/profile.routes')
      .then((m) => m.profileRoutes),
    canActivate: [authGuards]
  },
  {
    path: '',
    redirectTo: 'posts',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'posts',
  }
];
