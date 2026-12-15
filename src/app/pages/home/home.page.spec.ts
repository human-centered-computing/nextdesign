import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { HomePageComponent } from './home.page';
import { HOME_WORKSPACE_COPY } from './workspace.copy';
import { ModuleCatalogService } from '../../nextdesign/services/module-catalog.service';
import { AuthSessionService } from '../../nextdesign/services/auth-session.service';
import { NextLifePortalApiService, type OperationalSummaryCard } from '../../nextdesign/services/nextlife-portal-api.service';
import { I18nService, type NdLang } from '../../nextdesign/services/i18n.service';
import { ThemeService } from '../../nextdesign/services/theme.service';

describe('personal NextLife home', () => {
  const lang = signal<NdLang>('tr');
  const allow = signal(new Set<string>());
  const modules = signal<{route:string}[]>([]);
  const registry = signal<'live-api'|'local-fallback'>('live-api');
  const cards = signal<OperationalSummaryCard[]>([]);
  const card = (id:string, source:OperationalSummaryCard['source']):OperationalSummaryCard => ({
    id,name:id,route:'/'+id,source,icon:'T',endpoint:'/api/'+id,metricKey:'metric',subKey:'sub',
    ...(source==='live-api'?{liveMetric:'0'}:{})
  });
  beforeEach(() => {
    lang.set('tr');
    registry.set('live-api');
    allow.set(new Set(['nextlog.view','nextrole.view','nextorg.view']));
    modules.set([{route:'/nextlog'},{route:'/nextnotify'},{route:'/nextvoice'},{route:'/nextorg'}]);
    cards.set([card('nextlog','local-fallback'),card('nextrole','live-api'),card('nextvoice','live-api'),card('nextorg','live-api')]);
    TestBed.configureTestingModule({ imports:[HomePageComponent], providers: [provideRouter([]),
      {provide:ModuleCatalogService,useValue:{navModules:modules,pinnedModules:()=>[],modules:()=>[],activeCount:()=>0,plannedCount:()=>0,configuredHealthModules:()=>[{id:'nextlog',name:'NextLog',route:'/nextlog'},{id:'nextorg',name:'NextOrg',route:'/nextorg'}],isModuleHealthy:(id:string)=>id==='nextlog',autoPoll:()=>false,lastCheckedAt:()=>'',serviceLinks:()=>[]}},
      {provide:NextLifePortalApiService,useValue:{operationalCards:cards,syncing:()=>false,registrySource:registry}},
      {provide:AuthSessionService,useValue:{hasPermission:(p:string)=>allow().has(p),authenticated:()=>true,username:()=> 'Deneme'}},
      {provide:I18nService,useValue:{lang,t:(key:string)=>key}},
      {provide:ThemeService,useValue:{remoteThemeEndpoint:()=>'',remoteThemeVersion:()=>1}},
    ]});
  });
  it('requires both an available route and permission for operational cards', () => {
    const page = TestBed.runInInjectionContext(() => new HomePageComponent());
    expect(page.visibleOperations().map(op=>op.id)).toEqual(['nextlog']);
    expect(page.hasLiveOperations()).toBe(false);
    expect(page.authorizedRoutes().has('/nextnotify')).toBe(true);
    expect(page.authorizedRoutes().has('/nextorg')).toBe(true);
    expect(page.visibleOperations().some(op=>op.id==='nextorg')).toBe(false);
    modules.update(value=>[...value,{route:'/nextrole'}]);
    expect(page.visibleOperations().map(op=>op.id)).toEqual(['nextlog','nextrole']);
    expect(page.hasLiveOperations()).toBe(true);
    allow.set(new Set());
    expect(page.visibleOperations()).toEqual([]);
  });
  it('renders two honest entry actions and marks fallback without a made-up metric', () => {
    const fixture=TestBed.createComponent(HomePageComponent);
    fixture.detectChanges();
    const root:HTMLElement=fixture.nativeElement;
    expect(root.querySelector('h1')?.textContent).toBe(HOME_WORKSPACE_COPY.tr[0]);
    expect(root.querySelector('a[href="/home#workspace-tools"]')).not.toBeNull();
    expect(root.querySelector('.workspace-arrival a[href="/nextnotify"]')).not.toBeNull();
    expect(root.querySelectorAll('.ops-card')).toHaveLength(1);
    expect(root.querySelector('.ops-card')?.textContent).toContain(HOME_WORKSPACE_COPY.tr[5]);
    expect(root.querySelector('.ops-metric')).toBeNull();
    cards.set([card('nextlog','live-api')]);
    fixture.detectChanges();
    expect(root.querySelector('.ops-metric')?.textContent).toBe('0');
  });
  it('links the entire healthy tile without an Open button and marks other tiles without hidden-menu copy', () => {
    const fixture=TestBed.createComponent(HomePageComponent);
    fixture.componentInstance.activeTab.set('health');
    fixture.detectChanges();
    const root:HTMLElement=fixture.nativeElement;
    expect(root.querySelector('a.health-tile')?.getAttribute('href')).toBe('/nextlog');
    expect(root.querySelector('a.health-tile .health-online-label.nd-badge--success')?.textContent).toContain('home.online');
    expect(root.querySelector('.health-tile--offline')?.textContent).toContain('NextOrg');
    expect(root.querySelector('.health-tile--offline a')).toBeNull();
    expect(root.querySelector('.health-grid')?.textContent).not.toContain('home.offline');
    expect(root.querySelector('.health-grid button')).toBeNull();
    registry.set('local-fallback');
    fixture.detectChanges();
    expect(root.querySelector('a.health-tile')).toBeNull();
  });
  it('keeps the home prompts localized in all eight languages', () => {
    const page = TestBed.runInInjectionContext(() => new HomePageComponent());
    expect(page.workspaceCopy()[0]).toBe('Bugün ne yapmak istersin?');
    lang.set('ar');
    expect(page.workspaceCopy()).toBe(HOME_WORKSPACE_COPY.ar);
    expect(Object.values(HOME_WORKSPACE_COPY).every(v=>v.length===10 && v.every(Boolean))).toBe(true);
  });
});
