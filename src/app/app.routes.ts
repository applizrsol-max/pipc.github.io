import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.gaurd';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'dashboard',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent),
  },
  {
    path: 'store',
    canActivate: [AuthGuard],
    loadComponent: () => import('./features/store/store.component').then((m) => m.StoreComponent),
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
