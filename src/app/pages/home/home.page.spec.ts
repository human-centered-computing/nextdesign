import { ThemeService } from '../../nextdesign/services/theme.service';
import { of } from 'rxjs';
import { NextVoiceService } from '@platform/features/nextvoice/nextvoice.service';
import { I18nService as PlatformI18nService } from '@platform/core/i18n/i18n.service';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HomePageComponent } from './home.page';
import { HOME_WORKSPACE_COPY } from './workspace.copy';
import { ModuleCatalogService } from '../../nextdesign/services/module-catalog.service';
import { AuthSessionService } from '../../nextdesign/services/auth-session.service';
import { NextLifePortalApiService } from '../../nextdesign/services/nextlife-portal-api.service';
import { I18nService, type NdLang } from '../../nextdesign/services/i18n.service';
import { AuthService } from '@platform/core/auth/auth.service';
import { NextNotifyService, type Inbox } from '@platform/features/nextnotify/nextnotify.service';

describe('personal NextLife home', () => {
  const lang = signal<NdLang>('tr');
  it('reflects layout preference on the real Home while keeping the directory below personal work', () => {
    const f = TestBed.createComponent(HomePageComponent);
    const theme = TestBed.inject(ThemeService);
    f.detectChanges();
    const page = f.nativeElement.querySelector('.workspace-home');
    expect(page.querySelector('[aria-labelledby=workspace-entry-title]')).toBeTruthy();
    expect(page.querySelector('.workspace-topline')).toBeNull();
    const work = page.querySelector('.nd-home-layout-work');
    const directory = page.querySelector('#workspace-tools');
    for (const id of ['atelier', 'reading', 'control', 'forum', 'horizon'] as const) {
      theme.setWorkspaceLayout(id);
      f.detectChanges();
      expect(page.getAttribute('data-home-layout')).toBe(id);
      expect(Boolean(work.compareDocumentPosition(directory) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
    }
  });
  const allow = signal(new Set<string>());
  const modules = signal<{route:string; id?:string; name?:string}[]>([]);
  const healthSnapshot=signal<{ids:Set<string>;checkedAt:string;docker?:Record<string,'running'|'stopped'|'not-installed'>}|null>(null);
  const refresh=vi.fn(async () => {});
  const pinned=signal(false);
  const togglePin=vi.fn((id:string)=>{if(id==='nextlog')pinned.update(value=>!value);});
  const allHealth=[{id:'nextlog',name:'NextLog',route:'/nextlog'},{id:'nextorg',name:'NextOrg',route:'/nextorg'}];
  const voiceList=vi.fn();
  const inbox = vi.fn<() => Promise<Inbox>>();
  const identity = signal<{id:string}|null>({id:'devtest'});
  const revision = signal(0);
  const unread = signal<number|null>(null);
  const notifyFailed = signal(false);
  beforeEach(() => {
    lang.set('tr');
    healthSnapshot.set({ids:new Set(['nextlog']),checkedAt:'2026-12-15T00:00:00Z'}); refresh.mockClear(); pinned.set(false); togglePin.mockClear();
    allow.set(new Set(['nextlog.view','nextrole.view','nextorg.view','nextnotify.view']));
    modules.set([{route:'/nextlog'},{route:'/nextnotify'},{route:'/nextvoice',id:'nextvoice',name:'NextVoice'},{route:'/nextorg'}]);
    identity.set({id:'devtest'}); revision.set(0); unread.set(null); notifyFailed.set(false); inbox.mockReset(); voiceList.mockReset();voiceList.mockReturnValue(of({items:[]}));
    inbox.mockResolvedValue({items:[],total:0,page:0,size:3,unread:0});
    TestBed.configureTestingModule({ imports:[HomePageComponent], providers: [provideRouter([]),
      {provide:ModuleCatalogService,useValue:{navModules:modules,pinnedModules:()=>[],modules:()=>[{id:'nextlog',route:'/nextlog',name:'NextLog',maturity:'planned',descKey:'desc',sectionKey:'sec',sectionLabel:'Analiz ve Sistem'}],isPinned:()=>pinned(),togglePin,activeCount:()=>0,plannedCount:()=>0,authorizedHealthModules:()=>allHealth.filter(m=>allow().has(m.id+'.view')),isModuleHealthy:(id:string)=>id==='nextlog',autoPoll:()=>false,lastCheckedAt:()=>'',serviceLinks:()=>[{id:'nextdocs',label:'NextDocs',category:'Documents',url:'https://example.invalid/docs'},{id:'nextlog',label:'NextLog',category:'Audit',url:'https://example.invalid/log'}]}},
      {provide:NextLifePortalApiService,useValue:{healthSnapshot,refreshLiveModuleRegistry:refresh}},
      {provide:AuthSessionService,useValue:{hasPermission:(p:string)=>allow().has(p),authenticated:()=>true,username:()=> 'Deneme'}},
      {provide:I18nService,useValue:{lang,t:(key:string)=>key}},
      {provide:AuthService,useValue:{user:identity,getAccessToken:async()=> 'test-token'}},
      {provide:NextNotifyService,useValue:{inbox,revision,unread,failed:notifyFailed}},
      {provide:NextVoiceService,useValue:{list:voiceList}},{provide:PlatformI18nService,useValue:{translate:(key:string)=>key,legacyLanguage:()=> 'tr'}},
    ]});
  });
  it('lets each account choose hero modules without changing its module permissions', async()=>{
    const key='nextlife.workspace.hero-modules.v1:';
    const a='workspace-preference-a',b='workspace-preference-b';
    const base=localStorage.getItem(key+a), other=localStorage.getItem(key+b);
    try{
      localStorage.removeItem(key+a);localStorage.removeItem(key+b);
      identity.set({id:a});
      modules.set([{id:'nextsupport',name:'NextSupport',route:'/nextsupport'},
        {id:'nextapproval',name:'NextApproval',route:'/nextapproval'}]);
      allow.update(before=>new Set([...before,'nextstorage.view']));
      TestBed.inject(Router).resetConfig([{path:'',canActivateChild:[()=>true],children:[
        {path:'nextstorage',component:HomePageComponent,data:{permission:'nextstorage.view',title:'NextStorage'}},
        {path:'nextapproval',component:HomePageComponent,data:{permission:'nextapproval.view',title:'NextApproval'}},
      ]}]);
      const f=TestBed.createComponent(HomePageComponent),page=f.componentInstance;
      Object.defineProperty(page,'localIdentityLinks',{value:true});
      f.detectChanges();
      const root:HTMLElement=f.nativeElement;
      expect(root.querySelector('.workspace-live-grid')?.textContent).toContain('NextSupport');
      expect(root.querySelector('#workspace-hero-module-editor')).toBeNull();
      page.toggleModuleEditor();
      const options=await page.searchHeroModules('approve',0,new AbortController().signal);
      expect(options.items).toHaveLength(0);
      expect((await page.searchHeroModules('nextstorage',0,new AbortController().signal)).items.map(mod=>mod.id)).toEqual(['nextstorage']);
      const choices=await page.searchHeroModules('approval',0,new AbortController().signal);
      expect(choices.items.map(mod=>mod.id)).toEqual(['nextapproval']);
      page.addHeroModule(choices.items[0]);
      f.detectChanges();
      const move=root.querySelector<HTMLButtonElement>('button[aria-label="NextApproval: Yukarı taşı"]')!;
      expect(move.disabled).toBe(false);
      move.click();f.detectChanges();
      expect(page.stagedModules().map(mod=>mod.id)).toEqual(['nextapproval','nextsupport']);
      page.saveHeroModules();f.detectChanges();
      expect(JSON.parse(localStorage.getItem(key+a)!)).toEqual(['nextapproval','nextsupport']);
      expect([...root.querySelectorAll('.workspace-live-tile h2')].map(h=>h.textContent)).toEqual(['NextApproval','NextSupport']);
      page.toggleModuleEditor();
      page.removeHeroModule('nextsupport');
      expect(page.workspaceEntryPoints().map(mod=>mod.route)).toEqual(['/nextapproval','/nextsupport']);
      page.saveHeroModules();f.detectChanges();
      expect(root.querySelector('.workspace-live-grid')?.textContent).toContain('NextApproval');
      expect(root.querySelector('#workspace-tools')).toBeTruthy();
      expect(page.authorizedRoutes().has('/nextsupport')).toBe(true);
      expect(JSON.parse(localStorage.getItem(key+a)!)).toEqual(['nextapproval']);
      identity.set({id:b});f.detectChanges();
      expect(page.workspaceEntryPoints().map(mod=>mod.route)).toEqual(['/nextsupport']);
      identity.set({id:a});f.detectChanges();
      modules.set([{id:'nextsupport',name:'NextSupport',route:'/nextsupport'}]);f.detectChanges();
      expect(page.workspaceEntryPoints()).toEqual([]);
      page.toggleModuleEditor();page.resetHeroModules();page.saveHeroModules();f.detectChanges();
      expect(localStorage.getItem(key+a)).toBeNull();
      expect(page.workspaceEntryPoints().map(mod=>mod.route)).toEqual(['/nextsupport']);
    }finally{
      if(base===null)localStorage.removeItem(key+a);else localStorage.setItem(key+a,base);
      if(other===null)localStorage.removeItem(key+b);else localStorage.setItem(key+b,other);
    }
  });
  it('shows live personal work for the selected approval module and reloads it',async()=>{
    const key='nextlife.workspace.hero-modules.v1:workspace-live-account';
    const old=localStorage.getItem(key);
    let count=2;
    const fetcher=vi.fn(async(_path:string)=>Response.json({total:count}));
    vi.stubGlobal('fetch',fetcher);
    try{
      identity.set({id:'workspace-live-account'});
      allow.update(before=>new Set([...before,'nextapproval.view']));
      modules.set([{id:'nextapproval',name:'NextApproval',route:'/nextapproval'}]);
      localStorage.setItem(key,JSON.stringify(['nextapproval']));
      const f=TestBed.createComponent(HomePageComponent);
      Object.defineProperty(f.componentInstance,'localIdentityLinks',{value:true});
      f.detectChanges();
      await f.whenStable();f.detectChanges();
      expect(f.nativeElement.querySelector('.workspace-live-heading h1')?.textContent).toContain('Kişisel');
      expect(f.componentInstance.liveSignatures.value()).toBe(2);
      expect(f.nativeElement.querySelector('.workspace-live-tile strong')?.textContent).toBe('2');
      count=1;f.componentInstance.refreshLiveWorkspace();
      await f.whenStable();f.detectChanges();
      expect(f.componentInstance.liveSignatures.value()).toBe(1);
      expect(fetcher).toHaveBeenCalledTimes(2);
      expect(fetcher.mock.calls[0][0]).toBe('/api/nextapproval/signing-queue?offset=0');
    }finally{
      if(old===null)localStorage.removeItem(key);else localStorage.setItem(key,old);
      vi.unstubAllGlobals();
    }
  });
  it('shows the latest authenticated action summaries without exposing external notice links',async()=>{
    const make=(id:string,title:string,created_at:string)=>({
      id,title,created_at,source:'NextApprove',target:'demo',preview:'Private preview',category:'approval',priority:'action' as const,
      read_at:null,dismissed_at:null,href:'https://example.invalid/private',
    });
    inbox.mockResolvedValue({total:8,items:[
      make('older','Eski görev','2026-12-18T10:00:00Z'),
      make('latest','Yeni görev','2026-12-20T10:00:00Z'),
    ],page:0,size:3,unread:8});
    const f=TestBed.createComponent(HomePageComponent);
    Object.defineProperty(f.componentInstance,'localIdentityLinks',{value:true});
    f.detectChanges();await f.whenStable();f.detectChanges();
    const tile=f.nativeElement.querySelector('.workspace-live-task-tile') as HTMLElement;
    expect(tile.querySelector('.workspace-live-count')?.textContent).toBe('8');
    expect([...tile.querySelectorAll('li strong')].map(x=>x.textContent)).toEqual(['Yeni görev','Eski görev']);
    expect(tile.querySelectorAll('a')).toHaveLength(1);
    expect(tile.querySelector('a')?.getAttribute('href')).toContain('/nextnotify');
    expect(tile.textContent).not.toContain('Private preview');
  });
  it('loads only personal unread action notifications when authorized', async () => {
    const f=TestBed.createComponent(HomePageComponent);
    f.detectChanges(); await f.whenStable(); f.detectChanges();
    expect(inbox).toHaveBeenCalledWith({status:'unread',priority:'action',size:3});
    const root:HTMLElement=f.nativeElement;
    expect(root.querySelector('.workspace-operations')?.textContent).toContain('Okunmamış, işlem gerektiren bildirim yok.');
    expect(root.querySelector('.workspace-operations a')).toBeNull();
    expect([...root.querySelectorAll('.workspace-section')].map(el=>el.id || 'operations')).toEqual(['operations','workspace-following','workspace-pins','workspace-tools']);
    identity.set({id:'devtest'}); f.detectChanges(); await f.whenStable();
    expect(inbox).toHaveBeenCalledTimes(1);
    expect(root.querySelector('.workspace-operations')?.textContent).not.toContain('PKCE');
    allow.set(new Set());
    f.detectChanges();
    expect(root.querySelector('.workspace-operations')).toBeNull();
  });
  it('offers service status for a verified stopped entry and keeps separate available choices', () => {
    modules.set([{route:'/nextvoice',id:'nextvoice',name:'NextVoice'},
      {route:'/nextsupport',id:'nextsupport',name:'NextSupport'}]);
    const f=TestBed.createComponent(HomePageComponent);f.detectChanges();
    const root:HTMLElement=f.nativeElement;
    expect(root.querySelector('.workspace-entry-link[href="/nextvoice"]')).toBeTruthy();
    healthSnapshot.set({ids:new Set(['nextsupport']),checkedAt:'2026-12-18T20:39:00Z',docker:{nextvoice:'stopped',nextsupport:'running'}});
    f.detectChanges();
    expect(root.querySelector('.workspace-entry-link[href="/nextvoice"]')).toBeNull();
    expect(root.querySelector('.workspace-entry-link--recovery')?.textContent).toContain('Servis durumunu gör');
    expect(root.querySelector('.workspace-entry-link[href="/nextsupport"]')).toBeTruthy();
    expect(root.querySelector('.workspace-entry-grid a[href="/nextproject"]')).toBeNull();
  });
  it('updates the Home sentence from verified unread counts without exposing their content', async () => {
    healthSnapshot.set({ids:new Set(['nextlog','nextorg']),checkedAt:'2026-12-15T00:00:00Z'});
    const f=TestBed.createComponent(HomePageComponent);
    f.detectChanges(); await f.whenStable();
    unread.set(1); f.detectChanges();
    expect(f.nativeElement.querySelector('.workspace-entry-status').textContent.trim()).toBe('Yeni bir bildirimin var.');
    unread.set(3); f.detectChanges();
    expect(f.componentInstance.dailyStatus().text).toBe('Okunmamış 3 bildirimin var.');
    notifyFailed.set(true); f.detectChanges();
    expect(f.componentInstance.dailyStatus().text).not.toContain('bildirimin');
    notifyFailed.set(false); allow.set(new Set()); f.detectChanges();
    expect(f.componentInstance.dailyStatus().text).not.toContain('bildirimin');
  });
  it('shows fetched actions and filters the inbox link; failed loads are not counted as zero', async () => {
    inbox.mockResolvedValueOnce({items:[{id:'example',source:'NextVoice',target:'thread',title:'Deneme yanıtı',preview:'',category:'status',priority:'action',created_at:'2026-01-01',read_at:null,dismissed_at:null,href:null}],total:1,page:0,size:3,unread:1});
    const f=TestBed.createComponent(HomePageComponent);
    f.detectChanges(); await f.whenStable(); f.detectChanges();
    const root:HTMLElement=f.nativeElement;
    expect(root.querySelector('.workspace-op-list')?.textContent).toContain('Deneme yanıtı');
    const searchRows=[...root.querySelectorAll('.workspace-search-row input')];
    expect(searchRows.length).toBeGreaterThanOrEqual(3);
    expect(searchRows.every(input=>input.classList.contains('workspace-search') || !!input.closest('.workspace-search'))).toBe(true);
    expect(root.querySelector('.workspace-operations .workspace-search-row input')?.getAttribute('aria-label')).toContain('İşlem bekleyenler');
    expect(root.querySelector('.workspace-operations a')?.getAttribute('href')).toBe('/nextnotify?status=unread&priority=action');
    inbox.mockRejectedValueOnce(new Error('connection failed'));
    f.componentInstance.operations.reload(); f.detectChanges(); await f.whenStable(); f.detectChanges();
    expect(root.querySelector('.workspace-operations')?.textContent).toContain('İşlem bekleyen bildirimler alınamadı.');
    expect(root.querySelector('.workspace-op-list')).toBeNull();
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
    expect(root.querySelector('.health-offline-label.nd-badge--danger')?.textContent).toContain('Çevrimdışı');
    expect(root.querySelector('.health-grid')?.textContent).not.toContain('home.offline');
    expect(root.querySelector('.health-grid button')).toBeNull();
    expect(root.querySelectorAll('.health-tile--offline')).toHaveLength(1);
    healthSnapshot.set({ids:new Set(),checkedAt:'2026-12-15T00:00:10Z'});
    fixture.detectChanges();
    expect(root.querySelectorAll('.health-tile--offline')).toHaveLength(2);
    healthSnapshot.set(null);
    fixture.detectChanges();
    expect(root.querySelector('a.health-tile')).toBeNull();
    expect(root.querySelectorAll('.health-tile--offline')).toHaveLength(0);
    expect(root.querySelectorAll('.health-tile--unknown')).toHaveLength(2);
    expect(root.querySelector('.health-tile--unknown small')).toBeNull();
    expect(root.querySelector('.health-tile--unknown .workspace-visually-hidden')?.textContent?.trim()).toBe('Durum doğrulanamadı');
    expect([...root.querySelectorAll('.health-tile--unknown .health-tile__name strong')].map(el=>el.textContent?.trim())).toEqual(expect.arrayContaining(['NextLog','NextOrg']));
    fixture.componentInstance.openHealth();
    expect(refresh).toHaveBeenCalledTimes(1);
  });
  it('keeps the pin action on the catalog card body and module navigation on the separate link', () => {
    const f=TestBed.createComponent(HomePageComponent);
    f.componentInstance.filterMode.set('all'); f.detectChanges();
    const root:HTMLElement=f.nativeElement;
    const button=root.querySelector<HTMLButtonElement>('.catalog-choice-hit')!;
    expect(button.getAttribute('aria-pressed')).toBe('false');
    expect(root.querySelector('.catalog-open')?.getAttribute('href')).toBe('/nextlog');
    const card=root.querySelector('.catalog-choice')!;
    expect(card.lastElementChild?.classList.contains('workspace-card-cta')).toBe(true);
    expect(card.querySelector('.module-category')?.textContent).toContain('Analiz ve Sistem');
    expect(card.querySelector('.module-category')?.nextElementSibling?.matches('.mod-desc')).toBe(true);

    button.click(); f.detectChanges();
    expect(togglePin).toHaveBeenCalledWith('nextlog');
    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(root.querySelector('.catalog-star')?.textContent).toContain('★');
    f.componentInstance.activeTab.set('health');
    allow.set(new Set(['nextlog.view'])); f.detectChanges();
    expect(root.querySelector('.health-grid')?.textContent).not.toContain('NextOrg');
    expect(root.querySelector('.health-grid a')?.getAttribute('href')).toBe('/nextlog');
  });
  it('follows personal feedback with a direct detail link, without reusing action notices', async () => {
    const recordId='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
    voiceList.mockReturnValueOnce(of({items:[{id:recordId,title:'Deneme geri bildirimi',trackingNumber:'NV-01',status:'ASSIGNED'}]}));
    const f=TestBed.createComponent(HomePageComponent);
    f.detectChanges(); await f.whenStable(); f.detectChanges();
    const root:HTMLElement=f.nativeElement;
    expect(root.querySelector('.follow-list a')?.getAttribute('href')).toBe('/nextvoice?view=mine&feedback='+recordId);
    expect(root.querySelector('.workspace-operations')?.textContent).not.toContain('Deneme geri bildirimi');
    modules.set([]); f.detectChanges();
    expect(root.querySelector('.follow-list a')).toBeNull();
  });
  it('shares directory search across tabs and respects health permissions', () => {
    const f=TestBed.createComponent(HomePageComponent);
    const page=f.componentInstance;
    page.filterMode.set('active'); page.setSearch('directory','Analiz ve Sistem'); f.detectChanges();
    const root:HTMLElement=f.nativeElement;
    expect(root.querySelector('.catalog-choice')?.textContent).toContain('NextLog');
    expect(root.querySelector('.module-category')?.textContent).toContain('Analiz ve Sistem');
    expect([...root.querySelectorAll('.tab-count')].map(el=>el.textContent?.trim())).toEqual(['1','0','0']);
    page.setSearch('directory','NextLog'); f.detectChanges();
    page.activeTab.set('health'); f.detectChanges();
    expect(root.querySelector<HTMLInputElement>('.workspace-tools-title .workspace-search input')?.value).toBe('NextLog');
    page.setSearch('directory','NextLog'); f.detectChanges();
    expect(root.querySelector('.health-grid')?.textContent).toContain('NextLog');
    expect(root.querySelector('.health-grid')?.textContent).not.toContain('NextOrg');
    page.activeTab.set('services'); page.setSearch('directory','NextLog'); f.detectChanges();
    expect(root.querySelector('.service-card')?.textContent).toContain('NextLog');
    expect(root.querySelectorAll('.service-card')).toHaveLength(1);
    expect(root.querySelector<HTMLInputElement>('.workspace-tools-title .workspace-search input')?.value).toBe('NextLog');
    page.setSearch('directory','no matches'); f.detectChanges();
    expect(root.querySelectorAll('.service-card')).toHaveLength(0);
    expect(root.textContent).toContain(HOME_WORKSPACE_COPY.tr[9]);
  });
  it('does not duplicate the shared toolbar messaging entry', () => {
    const f=TestBed.createComponent(HomePageComponent);
    allow.update(current=>new Set([...current,'nextmessage.view']));
    f.detectChanges();
    expect(f.nativeElement.querySelector('[aria-controls="workspace-messages"], .workspace-message-entry')).toBeNull();
  });
  it('moves between the directory tabs using the keyboard and labels the result pane', () => {
    const f=TestBed.createComponent(HomePageComponent);f.detectChanges();
    const root:HTMLElement=f.nativeElement;
    const modules=root.querySelector<HTMLButtonElement>('#workspace-tab-modules')!;
    const health=root.querySelector<HTMLButtonElement>('#workspace-tab-health')!;
    const services=root.querySelector<HTMLButtonElement>('#workspace-tab-services')!;
    expect(services.tabIndex).toBe(-1);
    modules.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true})); f.detectChanges();
    expect(health.tabIndex).toBe(0);
    expect(root.querySelector('[role=tabpanel]')?.getAttribute('aria-labelledby')).toBe('workspace-tab-health');
    expect(refresh).toHaveBeenCalledTimes(1);
    health.dispatchEvent(new KeyboardEvent('keydown',{key:'End',bubbles:true})); f.detectChanges();
    expect(services.getAttribute('aria-selected')).toBe('true');
  });
  it('prioritizes verified service issues, then actual work volume and followed responses', async () => {
    const recordId='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
    inbox.mockResolvedValueOnce({items:[],total:6,page:0,size:3,unread:6});
    voiceList.mockReturnValueOnce(of({items:[{id:recordId,title:'Danışma',trackingNumber:'NV-01',status:'RESOLVED',closureState:'REQUESTED'}]}));
    const fixture=TestBed.createComponent(HomePageComponent); fixture.detectChanges(); await fixture.whenStable(); fixture.detectChanges();
    const page=fixture.componentInstance;
    expect(page.dailyStatus()).toEqual({tone:'danger',text:'Şu anda NextOrg modüllerine erişilemiyor.'});
    const root:HTMLElement=fixture.nativeElement;
    expect(root.querySelector('.workspace-entry-status')?.textContent?.trim()).toBe('Şu anda NextOrg modüllerine erişilemiyor.');
    expect(root.querySelector('.workspace-day-check')).toBeNull();
    expect(root.querySelector('.workspace-arrival svg')).toBeNull();
    healthSnapshot.set({ids:new Set(['nextlog','nextorg']),checkedAt:'2026-12-15T00:00:00Z'});
    expect(page.dailyStatus()).toEqual({tone:'warning',text:'Yoğun bir gün: 6 bildirim işlemini bekliyor.'});
    page.operations.reload(); fixture.detectChanges(); await fixture.whenStable();
    expect(page.dailyStatus()).toEqual({tone:'warning',text:'NextVoice · Takip ettiğin 1 geri bildirim yanıtını bekliyor.'});
  });
  it('names authorized sources and distinguishes assigned feedback from a response request', async () => {
    const notice={id:'action',source:'nextvoice',target:'thread',title:'Private title',preview:'',category:'status',priority:'action' as const,created_at:'2026-01-01',read_at:null,dismissed_at:null,href:null};
    healthSnapshot.set({ids:new Set(['nextlog','nextorg']),checkedAt:'2026-12-15T00:00:00Z'});
    inbox.mockResolvedValueOnce({items:[notice,{...notice,id:'other',source:'Unknown module'}],total:2,page:0,size:3,unread:2});
    voiceList.mockReturnValueOnce(of({items:[{id:'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',title:'Private case',trackingNumber:'NV-02',status:'ASSIGNED'}]}));
    const fixture=TestBed.createComponent(HomePageComponent);
    fixture.detectChanges(); await fixture.whenStable();
    const page=fixture.componentInstance;
    expect(page.dailyStatus()).toEqual({tone:'info',text:'NextVoice · İşlem gerektiren 2 bildirimin var.'});
    page.operations.reload(); fixture.detectChanges(); await fixture.whenStable();
    expect(page.dailyStatus()).toEqual({tone:'info',text:'NextVoice · Takip ettiğin 1 geri bildirim ilgili birime yönlendirildi.'});
    modules.update(list=>list.filter(module=>module.id!=='nextvoice')); fixture.detectChanges();
    expect(page.dailyStatus().text).not.toContain('NextVoice');
  });
  it('keeps the home prompts localized in all eight languages', () => {
    const page = TestBed.runInInjectionContext(() => new HomePageComponent());
    expect(page.todayCopy()[0]).toBe('Bugünkü durum');
    lang.set('ar');
    expect(page.workspaceCopy()).toBe(HOME_WORKSPACE_COPY.ar);
    expect(Object.values(HOME_WORKSPACE_COPY).every(v=>v.length===10 && v.every(Boolean))).toBe(true);
  });
});
