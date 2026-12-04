import { Routes } from '@angular/router';
import { authGuard } from './shared/guards/auth/auth-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/pages/login/login').then((page) => page.Login),
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/pages/dashboard/dashboard').then((page) => page.Dashboard),
    canActivate: [authGuard],
  },
];
