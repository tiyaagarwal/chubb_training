import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { AccessDenied } from './access-denied/access-denied';
import { NotFound } from './not-found/not-found';
import { authGuard } from './auth-guard';
import { adminGuard } from './admin-guard';

export const routes: Routes = [

  { path: '', component: Home, title: 'Home' },

  { path: 'login', component: Login, title: 'Login' },

  // lazy loaded dashboard: login required, with its own child routes
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard),
    loadChildren: () => import('./dashboard/dashboard.routes').then(m => m.DASHBOARD_ROUTES)
  },

  // lazy loaded admin page: admin role required
  {
    path: 'admin',
    title: 'Administration',
    canActivate: [adminGuard],
    loadComponent: () => import('./admin/admin').then(m => m.Admin)
  },

  { path: 'access-denied', component: AccessDenied, title: 'Access Denied' },

  // anything else
  { path: '**', component: NotFound, title: 'Page Not Found' }

];
