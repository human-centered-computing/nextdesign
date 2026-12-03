import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home/home.page';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomePageComponent, title: 'NextLife — Portal Home' },
  {
    path: 'auth/callback',
    loadComponent: () =>
      import('./pages/auth-callback/auth-callback.page').then((m) => m.AuthCallbackPageComponent),
    title: 'NextID SSO Callback'
  },
  {
    path: 'nextdesign',
    loadComponent: () =>
      import('./pages/design-system/design-system.page').then((m) => m.DesignSystemPageComponent),
    title: 'NextDesign — Theme Studio & Template'
  },
  {
    path: 'nextid',
    loadComponent: () =>
      import('./pages/nextid/nextid.page').then((m) => m.NextIdPageComponent),
    title: 'NextID — Identity & SSO'
  },
  {
    path: 'nextvoice',
    loadComponent: () =>
      import('./pages/nextvoice/nextvoice.page').then((m) => m.NextVoicePageComponent),
    title: 'NextVoice — Feedback & Tracking'
  },
  {
    path: 'nextorg',
    loadComponent: () =>
      import('./pages/nextorg/nextorg.page').then((m) => m.NextOrgPageComponent),
    title: 'NextOrg — Institutional Directory'
  },
  {
    path: 'nextdeveloper',
    loadComponent: () =>
      import('./pages/nextdeveloper/nextdeveloper.page').then((m) => m.NextDeveloperPageComponent),
    title: 'NextDeveloper — 12-Role Workflow'
  },
  {
    path: ':moduleId',
    loadComponent: () =>
      import('./pages/module-placeholder/module-placeholder.page').then(
        (m) => m.ModulePlaceholderPageComponent
      ),
    title: 'NextLife Module'
  },
  { path: '**', redirectTo: 'home' }
];

