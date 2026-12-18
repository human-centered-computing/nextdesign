import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Router, Routes } from '@angular/router';
import { ShellComponent } from './nextdesign/layout/shell.component';
import { AuthService } from '@platform/core/auth/auth.service';
import { authGuard } from '@platform/core/auth/auth.guard';
import { permissionChildGuard } from '@platform/core/auth/permission.guard';
import { NEXTAPI_CATALOG } from './pages/nextapi/nextapi.catalog';
import { moduleRoutes } from '@platform/app.routes';
import { r18ModuleGuideRoute } from './nextdesign/module-guide/r18-module-guide';

const moduleId = (window as Window & { nextLifeConfig?: { moduleId?: string } }).nextLifeConfig?.moduleId;
@Component({ standalone: true, changeDetection: ChangeDetectionStrategy.Eager,
 template: '' })
class NativeApplicationRedirect {
  constructor() { window.location.replace(window.location.pathname.replace(/\/$/, '') + '/' + window.location.search + window.location.hash); }
}
const nativeIds = new Set(['nextcode', 'nextdeveloper', 'nextledger']);
const localDeveloperWorkspace = window.location.hostname === 'nextlife.localhost' && !moduleId;
const concreteSharedPageGuides: Readonly<Record<string, string>> = {
  nextai:'NextAI', nextcontribution:'NextContribution', nextdocs:'NextDocs', nextid:'NextID',
  nextlog:'NextLog', nextmonitor:'NextMonitor', nextnotify:'NextNotify', nextorg:'NextOrg',
  nextproject:'NextProject', nextresult:'NextResult', nextroadmap:'NextRoadmap', nextrole:'NextRole',
  nextstorage:'NextStorage', nextsupport:'NextSupport', nextvoice:'NextVoice',
  nextvoicecenter:'NextVoiceCenter', nextvoiceresponse:'NextVoiceResponse', nextvote:'NextVote',
  ...(localDeveloperWorkspace ? { nextdeveloper:'NextDeveloper' } : {}),
};
const applicationRoutes: Routes = moduleRoutes.filter(route => route.path !== 'nextdesign').map(route =>
  route.path === 'nextroadmap'
    ? { ...route, loadComponent: () => import('./pages/nextroadmap/nextroadmap.page').then(m => m.NextRoadmapPageComponent) }
    : route.path === 'nextsupport' ? { ...route, loadComponent: () => import('./pages/nextsupport/nextsupport.page').then(m => m.SupportPageComponent) }
    : route.path === 'nextmonitor' ? { ...route, loadComponent: () => import('./pages/nextmonitor/monitor.page').then(m => m.NextMonitorPage) }
    : ['nextstorage','nextvote'].includes(route.path ?? '') ? { ...route, loadComponent: () => import('./pages/nextstorage/storage.page').then(m => m.StoragePageComponent) }
    : route.path === 'nextdeveloper' && localDeveloperWorkspace
      ? { ...route, loadComponent: () => import('./pages/nextdeveloper/nextdeveloper-workspace.page').then(m => m.NextDeveloperWorkspacePage) }
    : nativeIds.has(route.path ?? '') ? { path: route.path, data: route.data, component: NativeApplicationRedirect } : route
).map(route => route.component === NativeApplicationRedirect || route.path === 'nextmessage'
  ? route : { ...route, data: { ...route.data, sharedWorkSurface: true } }).map(route => {
  const guide = concreteSharedPageGuides[route.path ?? ''];
  return guide && route.loadComponent ? r18ModuleGuideRoute(route, guide) : route;
});
const designRoute: Routes = !moduleId || moduleId === 'nextdesign' ? [{
  path: 'nextdesign', data: { sharedWorkSurface: true, permission: 'nextdesign.view', title: 'NextDesign', r18ModuleGuide: 'NextDesign' },
  loadComponent: () => import('./pages/design-system/design-system.page').then(m => m.DesignSystemPageComponent)
}] : [];

export const routes: Routes = [
  ...(moduleId ? [{ path: '', pathMatch: 'full' as const, redirectTo: '/' + moduleId },
    { path: 'home', pathMatch: 'full' as const, redirectTo: '/' + moduleId }] : [{
    path: '', pathMatch: 'full' as const,
    loadComponent: () => import('@platform/features/landing/landing-page.component').then(m => m.LandingPageComponent)
  }]),
  { path: 'auth/callback', loadComponent: () => import('@platform/core/auth/login-callback.component').then(m => m.LoginCallbackComponent) },
  { path: '', component: ShellComponent, canActivate: [authGuard], canActivateChild: [permissionChildGuard], children: [
    { path: 'home', data: { sharedWorkSurface: true }, loadComponent: () => import('./pages/home/home.page').then(m => m.HomePageComponent) },
    { path: 'home/403', loadComponent: () => import('@platform/pages/forbidden/forbidden-page.component').then(m => m.ForbiddenPageComponent) },
    { path: 'home/500', loadComponent: () => import('@platform/pages/server-error/server-error-page.component').then(m => m.ServerErrorPageComponent) },
    { path: 'module-results/:moduleId', data: { sharedWorkSurface: true, permission: 'nextresult.view' }, loadComponent: () => import('./pages/module-results/module-results.page').then(m => m.ModuleResultsPage) },
    { path: 'module-contributions/:moduleId', data: { sharedWorkSurface: true }, loadComponent: () => import('./pages/module-contributions/module-contributions.page').then(m => m.ModuleContributionsPage) },
    ...(!moduleId ? [{ path: 'nextsetup', data: { permission: 'nextlife.admin', title: 'NextSetup', r18ModuleGuide: 'NextSetup' }, loadComponent: () => import('./pages/nextsetup/nextsetup.page').then(m => m.NextSetupPageComponent) }] : []),
    ...(!moduleId ? [{ path: 'nextapi',
      canActivate: [() => window.location.hostname === 'nextlife.localhost' || inject(Router).createUrlTree(['/home/403'])],
      data: { sharedWorkSurface: true, permission: 'nextlife.admin', title: 'NextAPI', r18ModuleGuide: 'NextAPI' },
      loadComponent: () => import('./pages/nextapi/nextapi.page').then(m => m.NextApiPage)
    }] : []),
    ...(!moduleId ? [{ path: 'nextapi/:module', canActivate: [(route: import('@angular/router').ActivatedRouteSnapshot) =>
      (window.location.hostname === 'nextlife.localhost' && NEXTAPI_CATALOG.some(m => m.name.toLowerCase() === route.paramMap.get('module'))) ||
      inject(Router).createUrlTree(['/home/403'])],
      data: { sharedWorkSurface: true, permission: 'nextlife.admin', title: 'NextAPI', r18ModuleGuide: 'NextAPI' },
      loadComponent: () => import('./pages/nextapi/nextapi.page').then(m => m.NextApiPage)
    }] : []),
    ...(!moduleId ? [{ path: 'nextethics', pathMatch: 'full' as const,
      canMatch: [async () => {
        if (window.location.hostname !== 'nextlife.localhost') return false;
        const auth=inject(AuthService);
        return await auth.initialize() && auth.hasPermission('nextlife.admin') && !auth.hasPermission('nextethics.view');
      }],
      data: { permission:'nextlife.admin', title:'NextEthics', publicDirectoryOnly:true },
      loadComponent: () => import('./pages/nextethics/nextethics-directory.page').then(m => m.NextEthicsDirectoryPage)
    }] : []),
    { path: 'nextethics', data: { sharedWorkSurface: true, permission: 'nextethics.view', r18ModuleGuide: 'NextEthics' }, loadComponent: () => import('./pages/nextethics/nextethics.page').then(m => m.NextEthicsPage) },
    ...(!moduleId ? [{ path: 'nextshield/manage', canActivate: [() => window.location.hostname === 'nextlife.localhost' || inject(Router).createUrlTree(['/home/403'])], data: { permission: 'nextlife.admin', title: 'NextShield' }, loadComponent: () => import('./pages/nextshield/nextshield-management.page').then(m => m.NextShieldManagementPage) }] : []),
    ...(!moduleId ? [{ path: 'nextshield', pathMatch: 'full' as const,
      canMatch: [async () => {
        if (window.location.hostname !== 'nextlife.localhost') return false;
        const auth = inject(AuthService);
        return await auth.initialize() && auth.hasPermission('nextlife.admin') && !auth.hasPermission('nextshield.view');
      }],
      data: { permission: 'nextlife.admin', title: 'NextShield', statusOnly: true },
      loadComponent: () => import('./pages/nextshield/nextshield-management.page').then(m => m.NextShieldManagementPage)
    }] : []),
    { path: 'nextshield', data: { sharedWorkSurface: true, permission: 'nextshield.view', r18ModuleGuide: 'NextShield' }, loadComponent: () => import('./pages/nextshield/nextshield.page').then(m => m.NextShieldPage) },
    { path: 'nextsupport/:moduleId', data: { sharedWorkSurface: true, r18ModuleGuide:'NextSupport' }, loadComponent: () => import('./pages/nextsupport/nextsupport.page').then(m => m.SupportPageComponent) },
    ...(localDeveloperWorkspace ? [
      { path: 'nextdeveloper/alt-calisma', data: { sharedWorkSurface: true, permission:'nextdeveloper.view', title:'NextDeveloper', projectWorkspace:true, r18ModuleGuide:'NextDeveloper' },
        loadComponent: () => import('./pages/nextdeveloper/nextdeveloper-workspace.page').then(m=>m.NextDeveloperWorkspacePage) },
      { path: 'nextdeveloper/alt-calisma/:stage', data: { sharedWorkSurface: true, permission:'nextdeveloper.view', title:'NextDeveloper', projectWorkspace:true, r18ModuleGuide:'NextDeveloper' },
        loadComponent: () => import('./pages/nextdeveloper/nextdeveloper-workspace.page').then(m=>m.NextDeveloperWorkspacePage) }
    ] : []),
    { path: 'nextdeveloper/docs', data: { permission: 'nextdeveloper.view' }, loadComponent: () => import('./pages/developer-docs/developer-docs.page').then(m => m.DeveloperDocsPage) },
    { path: 'nextdeveloper/:moduleId', data: { permission: 'nextdeveloper.view' }, loadComponent: () => import('./pages/developer-docs/developer-docs.page').then(m => m.DeveloperDocsPage) },
    { path: 'nextmonitor/storage', data: { sharedWorkSurface: true, permission: 'nextstorage.view', mode: 'nextmonitor', title: 'NextMonitor' }, loadComponent: () => import('./pages/nextstorage/storage.page').then(m => m.StoragePageComponent) },
    ...(localDeveloperWorkspace ? [
      { path: 'nextagora', pathMatch: 'full' as const, data: { permission:'nextagora.view', title:'NextAgora', r18ModuleGuide:'NextAgora' },
        loadComponent: () => import('./pages/nextagora/nextagora-discussion.page').then(m => m.NextAgoraDiscussionPage) },
      { path: 'nextagora/discussions/human-centered-transformation-ai-software-development',
        data: { permission:'nextagora.view', title:'NextAgora', r18ModuleGuide:'NextAgora', discussionDetail:true },
        loadComponent: () => import('./pages/nextagora/nextagora-discussion.page').then(m => m.NextAgoraDiscussionPage) }
    ] : []),
    ...applicationRoutes, ...designRoute,
    ...applicationRoutes.map(route => ({ path: 'home/' + route.path, redirectTo: '/' + route.path, pathMatch: 'full' as const })),
    { path: 'support', redirectTo: '/nextsupport', pathMatch: 'full' }
  ] },
  { path: '**', loadComponent: () => import('@platform/pages/not-found/not-found-page.component').then(m => m.NotFoundPageComponent) }
];

