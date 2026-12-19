import { Routes } from '@angular/router';
import { authGuard } from './auth-guard';
import { Home } from './home/home';
import { Login } from './login/login';
import { AllCourses } from './all-courses/all-courses';
import { DevelopmentCourses } from './development-courses/development-courses';
import { CloudCourses } from './cloud-courses/cloud-courses';
import { DatabaseCourses } from './database-courses/database-courses';
import { Profile } from './profile/profile';
import { Progress } from './progress/progress';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'login', component: Login },

  {
    // lazy loaded: the Courses code is downloaded only when /courses is opened
    path: 'courses',
    loadComponent: () => import('./courses/courses').then(m => m.Courses),
    children: [
      { path: '', redirectTo: 'all', pathMatch: 'full' },
      { path: 'all', component: AllCourses },
      { path: 'development', component: DevelopmentCourses },
      { path: 'cloud', component: CloudCourses },
      { path: 'database', component: DatabaseCourses },
    ],
  },

  {
    // protected: authGuard sends a logged out user to /login
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard),
    children: [
      { path: '', redirectTo: 'profile', pathMatch: 'full' },
      { path: 'profile', component: Profile },
      { path: 'progress', component: Progress },
    ],
  },

  { path: '**', redirectTo: 'home' },
];
