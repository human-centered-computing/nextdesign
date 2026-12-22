import { workspacePartModule, workspaceNumberedPart } from './pages/workspace-parts/workspace-parts';
import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Router, Routes, type UrlMatcher, UrlSegment } from '@angular/router';
import { ShellComponent } from './nextdesign/layout/shell.component';
import { AuthService } from '@platform/core/auth/auth.service';
import { APP_CONFIG } from '@platform/core/config/app-config';
import { authGuard } from '@platform/core/auth/auth.guard';
import { permissionChildGuard } from '@platform/core/auth/permission.guard';
import { NEXTAPI_CATALOG } from './pages/nextapi/nextapi.catalog';
import { moduleRoutes, nextProjectPaneRoutes } from '@platform/app.routes';
import { moduleDesignGuard } from './pages/module-designs/module-design-access';

const moduleId = (window as Window & { nextLifeConfig?: { moduleId?: string } }).nextLifeConfig?.moduleId;
@Component({ standalone: true, changeDetection: ChangeDetectionStrategy.Eager,
 template: '' })
class NativeApplicationRedirect {
  constructor() { window.location.replace(window.location.pathname.replace(/\/$/, '') + '/' + window.location.search + window.location.hash); }
}
const nativeIds = new Set(['nextcode', 'nextdeveloper', 'nextledger']);
const localDeveloperWorkspace = window.location.hostname === 'nextlife.localhost' && !moduleId;
const matchNumberedWorkspacePart: UrlMatcher = (segments) => {
  if (segments.length !== 2) return null;
  const part = workspaceNumberedPart(segments[0]?.path, segments[1]?.path);
  return part ? { consumed: segments, posParams: {
    moduleDesignId: segments[0], workspacePartId: new UrlSegment(part.id, {})
  } } : null;
};
const nextVoiceFunctionAliases = [
  ['nextvoice','kullanici',['ozgun-soz','siniflandirma','yanit-ve-yeniden-acma']],
  ['nextvoicecenter','merkez',['triyaj','triyaj','bagimsiz-inceleme']],
  ['nextvoiceresponse','temsilci',['temsilci-notu','duzeltme-ve-geri-cekme','bagimsiz-inceleme']],
] as const;
const nextVoiceFunctionRoutes: Routes = !moduleId ? [
  { path:'nextvoice/islevler', data:{title:'NextVoice · İşlevler'},
    loadComponent:()=>import('./pages/nextvoice/nextvoice-functions.page').then(m=>m.NextVoiceFunctionsPage) },
  ...nextVoiceFunctionAliases.flatMap(([module,group,parts])=>parts.flatMap((part,index)=>{
    const destinationGroup=part==='duzeltme-ve-geri-cekme'?'kullanici':part==='bagimsiz-inceleme'?'merkez':group;
    const redirectTo='/nextvoice/islevler?grup='+destinationGroup+'#'+part;
    return [
      {path:module+'/bilesen'+(index+1),pathMatch:'full' as const,redirectTo},
      {path:module+'/bilesen/part-0'+(index+1),pathMatch:'full' as const,redirectTo},
    ];
  })),
] : [];
const localWorkspacePartRoutes: Routes = !localDeveloperWorkspace ? [] : [
  { matcher: matchNumberedWorkspacePart, canActivate: [moduleDesignGuard],
    loadComponent: () => import('./pages/workspace-parts/workspace-part.page').then(m => m.WorkspacePartPage) },
  { path: ':moduleDesignId/bilesen', pathMatch: 'full', canMatch: [(_route, segments) => !!workspacePartModule(segments[0]?.path)], canActivate: [moduleDesignGuard],
    loadComponent: () => import('./pages/workspace-parts/workspace-part.page').then(m => m.WorkspacePartPage) },
  { path: ':moduleDesignId/bilesenler', pathMatch: 'full', canMatch: [(_route, segments) => !!workspacePartModule(segments[0]?.path)], canActivate: [moduleDesignGuard],
    loadComponent: () => import('./pages/workspace-parts/workspace-part.page').then(m => m.WorkspacePartPage) },
  { path: ':moduleDesignId/bilesen/:workspacePartId', pathMatch: 'full', canMatch: [(_route, segments) => !!workspacePartModule(segments[0]?.path)], canActivate: [moduleDesignGuard],
    loadComponent: () => import('./pages/workspace-parts/workspace-part.page').then(m => m.WorkspacePartPage) },
];
const applicationRoutes: Routes = moduleRoutes.filter(route => route.path !== 'nextdesign').map(route =>
  route.path === 'nextroadmap'
    ? { ...route, loadComponent: () => import('./pages/nextroadmap/nextroadmap.page').then(m => m.NextRoadmapPageComponent) }
    : route.path === 'nextsupport' ? { ...route, loadComponent: () => import('./pages/nextsupport/nextsupport.page').then(m => m.SupportPageComponent) }
    : route.path === 'nextapproval' ? { ...route, loadComponent: () => import('./pages/nextapproval/nextapproval.page').then(m => m.NextApprovalPage) }
    : route.path === 'nextmonitor' ? { ...route, loadComponent: () => import('./pages/nextmonitor/monitor.page').then(m => m.NextMonitorPage) }
    : route.path === 'nextvote' ? { ...route, loadComponent: () => import('./pages/nextvote/nextvote-survey.page').then(m => m.NextVoteSurveyPage) }
    : route.path === 'nextstorage' ? { ...route, loadComponent: () => import('./pages/nextstorage/storage.page').then(m => m.StoragePageComponent) }
    : route.path === 'nextdeveloper' && localDeveloperWorkspace
      ? { ...route, loadComponent: () => import('./pages/nextdeveloper/nextdeveloper-workspace.page').then(m => m.NextDeveloperWorkspacePage) }
    : nativeIds.has(route.path ?? '') ? { path: route.path, data: route.data, component: NativeApplicationRedirect } : route
);
const designRoute: Routes = !moduleId || moduleId === 'nextdesign' ? [{
  path: 'nextdesign', data: { permission: 'nextdesign.view', title: 'NextDesign' },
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
    ...(!moduleId ? ['inventory', 'plan', 'rollback'].map((section, i) => ({
      path: 'nextsetup/bilesen' + (i + 1), pathMatch: 'full' as const,
      data: { permission: 'nextlife.admin', title: 'NextSetup', setupSection: section },
      loadComponent: () => import('./pages/nextsetup/nextsetup.page').then(m => m.NextSetupPageComponent),
    })) : []),
    ...(!moduleId || moduleId === 'nextvoicecenter' ? [
      { path:'nextvoicecenter/bagimsiz-inceleme', pathMatch:'full' as const,
        data:{title:'NextVoiceCenter · Bağımsız İnceleme',permission:'nextvoice.center.independent-review'},
        canActivate:[async () => {
          const enabled = inject(APP_CONFIG).features?.nextVoiceIndependentReviewPilot === true;
          const auth = inject(AuthService);
          const router = inject(Router);
          return (enabled && (await auth.initialize()) && auth.hasPermission('nextvoice.center.view') &&
            auth.hasPermission('nextvoice.center.independent-review')) || router.createUrlTree(['/home/403']);
        }],
        loadComponent:() => import('@platform/features/nextvoicecenter/independent-review-queue.component').then(m=>m.IndependentReviewQueueComponent) },
      { path:'nextvoicecenter/temsilci-atama', pathMatch:'full' as const,
        data:{title:'NextVoiceCenter · Temsilci Atama',permission:'nextvoice.center.representatives'},
        canActivate:[async () => {
          const auth = inject(AuthService);
          const router = inject(Router);
          return ((await auth.initialize()) && auth.hasPermission('nextvoice.center.view')) || router.createUrlTree(['/home/403']);
        }],
        loadComponent:() => import('@platform/features/nextvoicecenter/nextvoicecenter-administration.component').then(m=>m.NextVoiceCenterRepresentativesPage) },
      { path:'nextvoicecenter/otomatik-geri-bildirim', pathMatch:'full' as const,
        data:{title:'NextVoiceCenter · Karekod Tasarımı',permission:'nextvoice.center.view'},
        loadComponent:() => import('@platform/features/nextvoicecenter/nextvoicecenter-feedback-qr.component').then(m=>m.NextVoiceCenterFeedbackQrComponent) },
      { path:'nextvoicecenter/hazir-karekodlar', pathMatch:'full' as const,
        data:{title:'NextVoiceCenter · Hazır Karekodlar',permission:'nextvoice.center.view',qrLibrary:true},
        loadComponent:() => import('@platform/features/nextvoicecenter/nextvoicecenter-feedback-qr.component').then(m=>m.NextVoiceCenterFeedbackQrComponent) },
      { path:'nextvoicecenter/ayarlar', pathMatch:'full' as const,
        data:{title:'NextVoiceCenter · Ayarlar',permission:'nextvoice.center.view'},
        loadComponent:() => import('@platform/features/nextvoicecenter/nextvoicecenter-administration.component').then(m=>m.NextVoiceCenterSettingsPage) },
    ] : []),
    {path:'nextvote/sonuclar',pathMatch:'full' as const,data:{title:'NextVote · Anket Sonuçları',permission:'nextvote.view',surveyResults:true},
      loadComponent:()=>import('./pages/nextvote/nextvote-survey.page').then(m=>m.NextVoteSurveyPage)},
    {path:'nextvote/ek-kaynaklar',pathMatch:'full' as const,data:{title:'NextVote · Ek Kaynaklar',permission:'nextvote.view',mode:'nextvote'},
      loadComponent:()=>import('./pages/nextstorage/storage.page').then(m=>m.StoragePageComponent)},
    ...nextVoiceFunctionRoutes,
    ...nextProjectPaneRoutes,
    ...localWorkspacePartRoutes,
    ...(localDeveloperWorkspace ? [{
      path: 'nextlifecoin', pathMatch: 'full' as const, data: { title: 'NextLifeCoin · Cüzdan' },
      loadComponent: () => import('@platform/features/nextlifecoin/nextlifecoin-overview.component').then(m => m.NextLifeCoinOverviewComponent)
    }, {
      path: 'nextteach', pathMatch: 'full' as const, data: { title: 'NextTeach · Genel Bakış' },
      loadComponent: () => import('./pages/nextteach/local-modules.page').then(m => m.LocalNextTeachModulesPage)
    }, {
      path: 'nextteach/:lessonModuleId', pathMatch: 'full' as const, data: { title: 'NextTeach · Modül eğitimi' },
      loadComponent: () => import('./pages/nextteach/local-modules.page').then(m => m.LocalNextTeachModulesPage)
    }, {
      path: 'nextteach/modules/:lessonModuleId', pathMatch: 'full' as const, redirectTo: '/nextteach/:lessonModuleId'
    }, {
      path: 'nextteach/moduler/:lessonModuleId', pathMatch: 'full' as const, redirectTo: '/nextteach/:lessonModuleId'
    }, {
      path: 'nextperson/cuzdan-dersi', pathMatch: 'full' as const, redirectTo: '/nextteach/nextlifecoin'
    }] : []),
    ...(!moduleId && window.location.hostname === 'nextlife.localhost' ? [{
      path: 'nextdesign/modul-tasarimlari',
      canActivate: [moduleDesignGuard],
      canActivateChild: [moduleDesignGuard],
      children: [
        { path: '', pathMatch: 'full' as const, loadComponent: () => import('./pages/module-designs/module-design.page').then(m => m.ModuleDesignPage) },
        { path: 'bilesenler', pathMatch: 'full' as const, redirectTo: '/nextdesign/modul-tasarimlari' },
        { path: ':moduleDesignId/bilesen/:workspacePartId', pathMatch: 'full' as const, redirectTo: '/:moduleDesignId/bilesen/:workspacePartId' },
        { path: ':moduleDesignId', loadComponent: () => import('./pages/module-designs/module-design.page').then(m => m.ModuleDesignPage) },
      ],
    }] : []),
    ...(localDeveloperWorkspace ? [{ path: 'nextmonitor/pilot/:pilotId', canActivate: [moduleDesignGuard],
      loadComponent: () => import('./pages/nextmonitor/local-pilot.page').then(m => m.LocalPilotPage),
    }] : []),
    { path: 'home', loadComponent: () => import('./pages/home/home.page').then(m => m.HomePageComponent) },
    ...(localDeveloperWorkspace ? [{ path: 'nextlife', pathMatch: 'full' as const,
      loadComponent: () => import('./pages/home/home.page').then(m => m.HomePageComponent) }] : []),
    { path: 'home/403', loadComponent: () => import('@platform/pages/forbidden/forbidden-page.component').then(m => m.ForbiddenPageComponent) },
    { path: 'home/500', loadComponent: () => import('@platform/pages/server-error/server-error-page.component').then(m => m.ServerErrorPageComponent) },
    { path: 'module-results/:moduleId', data: { permission: 'nextresult.view' }, loadComponent: () => import('./pages/module-results/module-results.page').then(m => m.ModuleResultsPage) },
    { path: 'module-contributions/:moduleId', loadComponent: () => import('./pages/module-contributions/module-contributions.page').then(m => m.ModuleContributionsPage) },
    ...(!moduleId ? [{ path: 'nextsetup/github', pathMatch: 'full' as const, data: { permission: 'nextlife.admin', title: 'NextSetup · GitHub' },
      loadComponent: () => import('./pages/nextsetup/github-integration.page').then(m => m.GitHubIntegrationPage) }] : []),
    ...(!moduleId ? [{ path: 'nextsetup', data: { permission: 'nextlife.admin', title: 'NextSetup' }, loadComponent: () => import('./pages/nextsetup/nextsetup.page').then(m => m.NextSetupPageComponent) }] : []),
    ...(!moduleId ? [{ path: 'nextapi',
      canActivate: [() => window.location.hostname === 'nextlife.localhost' || inject(Router).createUrlTree(['/home/403'])],
      data: { permission: 'nextlife.admin', title: 'NextAPI' },
      loadComponent: () => import('./pages/nextapi/nextapi.page').then(m => m.NextApiPage)
    }] : []),
    ...(!moduleId ? [{ path: 'nextapi/:module', canActivate: [(route: import('@angular/router').ActivatedRouteSnapshot) =>
      (window.location.hostname === 'nextlife.localhost' && NEXTAPI_CATALOG.some(m => m.id === route.paramMap.get('module'))) ||
      inject(Router).createUrlTree(['/home/403'])],
      data: { permission: 'nextlife.admin', title: 'NextAPI' },
      loadComponent: () => import('./pages/nextapi/nextapi.page').then(m => m.NextApiPage)
    }] : []),
    ...(!moduleId ? [{ path: 'nextethics', pathMatch: 'full' as const,
      canMatch: [async () => {
        if (window.location.hostname !== 'nextlife.localhost') return false;
        const auth=inject(AuthService);
        return await auth.initialize() && auth.hasPermission('nextlife.admin') && !auth.hasPermission('nextethics.view');
      }],
      data: { permission:'nextlife.admin', title:'NextEthics', publicDirectoryOnly:true },
      loadComponent: () => import('./pages/nextethics/nextethics.page').then(m => m.NextEthicsPage)
    }] : []),
    { path: 'nextethics', data: { permission: 'nextethics.view' }, loadComponent: () => import('./pages/nextethics/nextethics.page').then(m => m.NextEthicsPage) },
    ...(!moduleId ? [{ path: 'nextshield/manage', data: { permission: 'nextlife.admin', title: 'NextShield' }, loadComponent: () => import('./pages/nextshield/nextshield-management.page').then(m => m.NextShieldManagementPage) }] : []),
    ...(!moduleId ? [{ path: 'nextshield', pathMatch: 'full' as const,
      canMatch: [async () => {
        if (window.location.hostname !== 'nextlife.localhost') return false;
        const auth = inject(AuthService);
        return await auth.initialize() && auth.hasPermission('nextlife.admin') && !auth.hasPermission('nextshield.view');
      }],
      data: { permission: 'nextlife.admin', title: 'NextShield', statusOnly: true },
      loadComponent: () => import('./pages/nextshield/nextshield-management.page').then(m => m.NextShieldManagementPage)
    }] : []),
    { path: 'nextshield', data: { permission: 'nextshield.view' }, loadComponent: () => import('./pages/nextshield/nextshield.page').then(m => m.NextShieldPage) },
    ...(localDeveloperWorkspace ? [{
      path: 'nextid/yonetim', pathMatch: 'full' as const,
      data: { permission: 'nextlife.admin', title: 'NextID yönetimi' },
      loadComponent: () => import('@platform/features/nextid/nextid-management.component').then(m => m.NextIdManagementComponent)
    }] : []),
    { path: 'nextsupport/github', pathMatch: 'full', data: { sharedWorkSurface: true, title: 'GitHub yardımı' }, loadComponent: () => import('./pages/nextsupport/github-help.page').then(m => m.GitHubHelpPageComponent) },
    { path: 'nextsupport/:moduleId', loadComponent: () => import('./pages/nextsupport/nextsupport.page').then(m => m.SupportPageComponent) },
    ...(localDeveloperWorkspace ? [
      { path: 'nextdeveloper/alt-calisma', data: { permission:'nextdeveloper.view', title:'NextDeveloper', projectWorkspace:true },
        loadComponent: () => import('./pages/nextdeveloper/nextdeveloper-workspace.page').then(m=>m.NextDeveloperWorkspacePage) },
      { path: 'nextdeveloper/alt-calisma/:stage', data: { permission:'nextdeveloper.view', title:'NextDeveloper', projectWorkspace:true },
        loadComponent: () => import('./pages/nextdeveloper/nextdeveloper-workspace.page').then(m=>m.NextDeveloperWorkspacePage) }
    ] : []),
    { path: 'nextdeveloper/docs', data: { permission: 'nextdeveloper.view' }, loadComponent: () => import('./pages/developer-docs/developer-docs.page').then(m => m.DeveloperDocsPage) },
    { path: 'nextdeveloper/:moduleId', data: { permission: 'nextdeveloper.view' }, loadComponent: () => import('./pages/developer-docs/developer-docs.page').then(m => m.DeveloperDocsPage) },
    { path: 'nextmonitor/storage', data: { permission: 'nextstorage.view', mode: 'nextmonitor', title: 'NextMonitor' }, loadComponent: () => import('./pages/nextstorage/storage.page').then(m => m.StoragePageComponent) },
    ...(localDeveloperWorkspace ? [
      { path: 'nextagora/contribute', pathMatch: 'full' as const,
        data: { permission:'nextagora.view', title:'NextAgora', sharedWorkSurface:true },
        loadComponent: () => import('./pages/nextagora/nextagora-human-contribution.page').then(m => m.NextAgoraHumanContributionPage) },
      { path: 'nextagora', pathMatch: 'full' as const, data: { permission:'nextagora.view', title:'NextAgora' },
        loadComponent: () => import('./pages/nextagora/nextagora-discussion.page').then(m => m.NextAgoraDiscussionPage) },
      { path: 'nextagora/discussions/human-centered-transformation-ai-software-development',
        data: { permission:'nextagora.view', title:'NextAgora', discussionDetail:true },
        loadComponent: () => import('./pages/nextagora/nextagora-discussion.page').then(m => m.NextAgoraDiscussionPage) }
    ] : []),
    ...applicationRoutes, ...designRoute,
    ...applicationRoutes.map(route => ({ path: 'home/' + route.path, redirectTo: '/' + route.path, pathMatch: 'full' as const })),
    { path: 'support', redirectTo: '/nextsupport', pathMatch: 'full' },
    // Design-only modules still open their named overview, not an automatic jump into components.
    ...(localDeveloperWorkspace ? [{
      path: ':moduleDesignId', pathMatch: 'full' as const,
      canMatch: [(_route: unknown, segments: UrlSegment[]) => !!workspacePartModule(segments[0]?.path)],
      canActivate: [moduleDesignGuard], data: { workspaceModuleOverview: true },
      loadComponent: () => import('./pages/workspace-parts/workspace-part.page').then(m => m.WorkspacePartPage)
    }] : [])
  ] },
  { path: '**', loadComponent: () => import('@platform/pages/not-found/not-found-page.component').then(m => m.NotFoundPageComponent) }
];

