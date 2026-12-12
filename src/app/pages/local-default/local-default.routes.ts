import type { Routes } from '@angular/router';
import { authGuard } from '@platform/core/auth/auth.guard';
import { permissionChildGuard } from '@platform/core/auth/permission.guard';

/** This is an explicit opt-in. Existing institution profiles have their unchanged route tree. */
export function usesLocalDefaultRoutes(runtime: unknown): boolean {
  if (!runtime || typeof runtime !== 'object') return false;
  const config = runtime as { deploymentMode?: unknown; moduleId?: unknown };
  return config.deploymentMode === 'local-default' && !config.moduleId;
}

export const localDefaultRoutes: Routes = [
  { path: '', pathMatch: 'full', loadComponent: () => import('./local-default.pages').then(m => m.LocalDefaultLanding) },
  { path: 'auth/callback', loadComponent: () => import('@platform/core/auth/login-callback.component').then(m => m.LoginCallbackComponent) },
  { path: '', canActivate: [authGuard], canActivateChild: [permissionChildGuard],
    loadComponent: () => import('./local-default.pages').then(m => m.LocalDefaultShell),
    children: [
      { path: 'home', loadComponent: () => import('./local-default.pages').then(m => m.LocalDefaultHome) },
      { path: 'home/403', loadComponent: () => import('@platform/pages/forbidden/forbidden-page.component').then(m => m.ForbiddenPageComponent) },
      { path: 'nextid', data: { permission: 'nextid.view' }, loadComponent: () => import('@platform/features/nextid/nextid-page.component').then(m => m.NextIdPageComponent) }
    ]
  },
  { path: '**', redirectTo: '' }
];
