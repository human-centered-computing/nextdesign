import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Routes } from '@angular/router';
import { ShellComponent } from './nextdesign/layout/shell.component';
import { authGuard } from '@platform/core/auth/auth.guard';
import { permissionChildGuard } from '@platform/core/auth/permission.guard';
import { moduleRoutes } from '@platform/app.routes';
import { localDefaultRoutes, localTestSupportRoutes, usesLocalDefaultRoutes } from './pages/local-default/local-default.routes';
import { requestsLocalTestSupport, usesLocalTestSupportRoutes } from './pages/local-default/local-test-support';

const moduleId = (window as Window & { nextLifeConfig?: { moduleId?: string } }).nextLifeConfig?.moduleId;
@Component({ standalone: true, changeDetection: ChangeDetectionStrategy.Eager,
 template: '' })
class NativeApplicationRedirect {
  constructor() { window.location.replace(window.location.pathname.replace(/\/$/, '') + '/' + window.location.search + window.location.hash); }
}
const nativeIds = new Set(['nextcode', 'nextdeveloper', 'nextcontribution', 'nextledger']);
const applicationRoutes: Routes = moduleRoutes.filter(route => route.path !== 'nextdesign').map(route =>
  route.path === 'nextroadmap'
    ? { ...route, loadComponent: () => import('./pages/nextroadmap/nextroadmap.page').then(m => m.NextRoadmapPageComponent) }
    : route.path === 'nextsupport' ? { ...route, loadComponent: () => import('./pages/nextsupport/nextsupport.page').then(m => m.SupportPageComponent) }
    : route.path === 'nextmonitor' ? { ...route, loadComponent: () => import('./pages/nextmonitor/monitor.page').then(m => m.NextMonitorPage) }
    : ['nextstorage','nextvote'].includes(route.path ?? '') ? { ...route, loadComponent: () => import('./pages/nextstorage/storage.page').then(m => m.StoragePageComponent) }
    : nativeIds.has(route.path ?? '') ? { path: route.path, data: route.data, component: NativeApplicationRedirect } : route
);
const designRoute: Routes = !moduleId || moduleId === 'nextdesign' ? [{
  path: 'nextdesign', data: { permission: 'nextdesign.view', title: 'NextDesign' },
  loadComponent: () => import('./pages/design-system/design-system.page').then(m => m.DesignSystemPageComponent)
}] : [];

const existingRoutes: Routes = [
  ...(moduleId ? [{ path: '', pathMatch: 'full' as const, redirectTo: '/' + moduleId },
    { path: 'home', pathMatch: 'full' as const, redirectTo: '/' + moduleId }] : [{
    path: '', pathMatch: 'full' as const,
    loadComponent: () => import('@platform/features/landing/landing-page.component').then(m => m.LandingPageComponent)
  }]),
  { path: 'auth/callback', loadComponent: () => import('@platform/core/auth/login-callback.component').then(m => m.LoginCallbackComponent) },
  { path: '', component: ShellComponent, canActivate: [authGuard], canActivateChild: [permissionChildGuard], children: [
    { path: 'home', loadComponent: () => import('./pages/home/home.page').then(m => m.HomePageComponent) },
    { path: 'home/403', loadComponent: () => import('@platform/pages/forbidden/forbidden-page.component').then(m => m.ForbiddenPageComponent) },
    { path: 'home/500', loadComponent: () => import('@platform/pages/server-error/server-error-page.component').then(m => m.ServerErrorPageComponent) },
    { path: 'module-results/:moduleId', data: { permission: 'nextresult.view' }, loadComponent: () => import('./pages/module-results/module-results.page').then(m => m.ModuleResultsPage) },
    { path: 'module-contributions/:moduleId', loadComponent: () => import('./pages/module-contributions/module-contributions.page').then(m => m.ModuleContributionsPage) },
    { path: 'nextethics', data: { permission: 'nextethics.view' }, loadComponent: () => import('./pages/nextethics/nextethics.page').then(m => m.NextEthicsPage) },
    { path: 'nextshield', data: { permission: 'nextshield.view' }, loadComponent: () => import('./pages/nextshield/nextshield.page').then(m => m.NextShieldPage) },
    { path: 'nextsupport/:moduleId', loadComponent: () => import('./pages/nextsupport/nextsupport.page').then(m => m.SupportPageComponent) },
    { path: 'nextdeveloper/docs', data: { permission: 'nextdeveloper.view' }, loadComponent: () => import('./pages/developer-docs/developer-docs.page').then(m => m.DeveloperDocsPage) },
    { path: 'nextdeveloper/:moduleId', data: { permission: 'nextdeveloper.view' }, loadComponent: () => import('./pages/developer-docs/developer-docs.page').then(m => m.DeveloperDocsPage) },
    { path: 'nextmonitor/storage', data: { permission: 'nextstorage.view', mode: 'nextmonitor', title: 'NextMonitor' }, loadComponent: () => import('./pages/nextstorage/storage.page').then(m => m.StoragePageComponent) },
    ...applicationRoutes, ...designRoute,
    ...applicationRoutes.map(route => ({ path: 'home/' + route.path, redirectTo: '/' + route.path, pathMatch: 'full' as const })),
    { path: 'support', redirectTo: '/nextsupport', pathMatch: 'full' }
  ] },
  { path: '**', loadComponent: () => import('@platform/pages/not-found/not-found-page.component').then(m => m.NotFoundPageComponent) }
];


const runtime = (window as Window & { nextLifeConfig?: unknown }).nextLifeConfig;
export const routes: Routes = window.location.protocol === 'https:' && usesLocalTestSupportRoutes(runtime, window.location.hostname)
  ? localTestSupportRoutes
  : usesLocalDefaultRoutes(runtime) || requestsLocalTestSupport(runtime) ? localDefaultRoutes : existingRoutes;
