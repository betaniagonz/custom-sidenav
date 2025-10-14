import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () => import('./components/pages/dashboard/dashboard').then((m) => m.Dashboard),
  },
  {
    path: 'videos',
    loadComponent: () => import('./components/pages/videos/videos').then((m) => m.Videos),
  },
  {
    path: 'analytics',
    loadComponent: () => import('./components/pages/analytics/analytics').then((m) => m.Analytics),
  },
  {
    path: 'settings',
    loadComponent: () => import('./components/pages/settings/settings').then((m) => m.Settings),
  },
];
