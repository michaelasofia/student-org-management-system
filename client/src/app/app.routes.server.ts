import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';

import { Login } from './pages/auth/login/login';
import { Register } from './pages/auth/register/register';
import { Dashboard } from './pages/dashboard/dashboard';
import { Organizations } from './pages/organizations/organizations';
import { Events } from './pages/events/events';
import { Documents } from './pages/documents/documents';
import { Announcements } from './pages/announcements/announcements';
import { Memberships } from './pages/memberships/memberships';
import { MainLayout } from './layout/main-layout/main-layout';
import { authGuard } from './core/guards/auth.guard';


export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter([
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: Login },
      { path: 'register', component: Register },

      {
        path: '',
        component: MainLayout,
        canActivate: [authGuard],
        children: [
          { path: 'dashboard', component: Dashboard },
          { path: 'organizations', component: Organizations },
          { path: 'events', component: Events },
          { path: 'documents', component: Documents },
          { path: 'announcements', component: Announcements },
          { path: 'memberships', component: Memberships }
        ]
      }
    ])
  ]
};