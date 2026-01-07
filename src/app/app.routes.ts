import { Routes } from '@angular/router';
import { authGuard, guestGuard, adminGuard } from './core';

export const routes: Routes = [
  // Auth routes (sin autenticación)
  {
    path: '',
    loadComponent: () =>
      import('./layouts/auth-layout/auth-layout').then((m) => m.AuthLayoutComponent),
    canActivate: [guestGuard],
    children: [
      {
        path: 'login',
        loadComponent: () => import('./features/auth/login/login').then((m) => m.LoginComponent),
      },
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full',
      },
    ],
  },

  // Main app routes (requieren autenticación)
  {
    path: '',
    loadComponent: () =>
      import('./layouts/main-layout/main-layout').then((m) => m.MainLayoutComponent),
    canActivate: [authGuard],
    children: [
      // Rutas accesibles para todos los usuarios autenticados (primeros 3 items)
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard').then((m) => m.DashboardComponent),
      },
      {
        path: 'orders',
        loadComponent: () => import('./features/orders/orders').then((m) => m.OrdersComponent),
      },
      {
        path: 'api-demo',
        loadComponent: () => import('./features/api-demo/api-demo').then((m) => m.ApiDemoComponent),
      },

      // Rutas solo para administradores
      {
        path: 'users',
        loadComponent: () => import('./features/admin/users/users').then((m) => m.UsersComponent),
        canActivate: [adminGuard],
      },
      {
        path: 'reports',
        loadComponent: () =>
          import('./features/admin/reports/reports').then((m) => m.ReportsComponent),
        canActivate: [adminGuard],
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./features/admin/settings/settings').then((m) => m.SettingsComponent),
        canActivate: [adminGuard],
      },
    ],
  },

  // Fallback
  {
    path: '**',
    redirectTo: 'login',
  },
];
