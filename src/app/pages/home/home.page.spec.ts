import { R18_DESIGN_VIEWS, lookupR18Design } from './r18-design-atlas.data';
import { ThemeService } from '../../nextdesign/services/theme.service';
import { of } from 'rxjs';
import { NextVoiceService } from '@platform/features/nextvoice/nextvoice.service';
import { I18nService as PlatformI18nService } from '@platform/core/i18n/i18n.service';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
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
  const directoryModules = signal([{id:'nextlog',route:'/nextlog',name:'NextLog',maturity:'planned',descKey:'desc',sectionKey:'sec',sectionLabel:'Analiz ve Sistem'}]);
  const healthSnapshot=signal<{ids:Set<string>;checkedAt:string}|null>(null);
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
    directoryModules.set([{id:'nextlog',route:'/nextlog',name:'NextLog',maturity:'planned',descKey:'desc',sectionKey:'sec',sectionLabel:'Analiz ve Sistem'}]);
    identity.set({id:'devtest'}); revision.set(0); unread.set(null); notifyFailed.set(false); inbox.mockReset(); voiceList.mockReset();voiceList.mockReturnValue(of({items:[]}));
    inbox.mockResolvedValue({items:[],total:0,page:0,size:3,unread:0});
    TestBed.configureTestingModule({ imports:[HomePageComponent], providers: [provideRouter([]),
      {provide:ModuleCatalogService,useValue:{navModules:modules,pinnedModules:()=>[],modules:directoryModules,isPinned:()=>pinned(),togglePin,activeCount:()=>0,plannedCount:()=>0,authorizedHealthModules:()=>allHealth.filter(m=>allow().has(m.id+'.view')),isModuleHealthy:(id:string)=>id==='nextlog',autoPoll:()=>false,lastCheckedAt:()=>'',serviceLinks:()=>[{id:'nextdocs',label:'NextDocs',category:'Documents',url:'https://example.invalid/docs'},{id:'nextlog',label:'NextLog',category:'Audit',url:'https://example.invalid/log'}]}},
      {provide:NextLifePortalApiService,useValue:{healthSnapshot,refreshLiveModuleRegistry:refresh}},
      {provide:AuthSessionService,useValue:{hasPermission:(p:string)=>allow().has(p),authenticated:()=>true,username:()=> 'Deneme'}},
      {provide:I18nService,useValue:{lang,t:(key:string)=>key}},
      {provide:AuthService,useValue:{user:identity}},
      {provide:NextNotifyService,useValue:{inbox,revision,unread,failed:notifyFailed}},
      {provide:NextVoiceService,useValue:{list:voiceList}},{provide:PlatformI18nService,useValue:{translate:(key:string)=>key}},
    ]});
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
  it('updates the Home sentence from verified unread counts without exposing their content', async () => {
    healthSnapshot.set({ids:new Set(['nextlog','nextorg']),checkedAt:'2026-12-15T00:00:00Z'});
    const f=TestBed.createComponent(HomePageComponent);
    f.detectChanges(); await f.whenStable();
    unread.set(1); f.detectChanges();
    expect(f.nativeElement.querySelector('#workspace-entry-title').textContent.trim()).toBe('Yeni bir bildirimin var.');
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
    expect(root.querySelector('.health-tile--unknown small')?.textContent?.trim()).toBe('Durum doğrulanamadı');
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
    expect(card.querySelector('h3 + .module-purpose-caption')?.textContent).toContain(lookupR18Design('NextLog')!.tr.purpose);
    expect(card.querySelector('.module-category')?.nextElementSibling?.matches('.module-design-criterion')).toBe(true);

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
  it('keeps one atomic search status node mounted and only counts the active authorized results', () => {
    const fixture = TestBed.createComponent(HomePageComponent);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    const status = root.querySelector<HTMLElement>('#workspace-directory-status')!;
    const input = root.querySelector<HTMLInputElement>('.workspace-tools-title input[type=search]')!;
    const search = (query: string) => {
      input.value = query;
      input.dispatchEvent(new Event('input'));
      fixture.detectChanges();
    };

    expect(status.getAttribute('role')).toBe('status');
    expect(status.getAttribute('aria-atomic')).toBe('true');
    expect(status.textContent?.trim()).toBe('');

    search('Analiz ve Sistem');
    expect(status.textContent).toContain('Eşleşme sayısı 1.');
    expect(status.textContent).not.toContain('Analiz ve Sistem');
    expect(root.querySelectorAll('.catalog-choice')).toHaveLength(1);

    search('NextOrg');
    fixture.componentInstance.activeTab.set('health');
    fixture.detectChanges();
    expect(status.textContent).toContain('Eşleşme sayısı 1.');
    allow.update(previous => new Set([...previous].filter(permission => permission !== 'nextorg.view')));
    fixture.detectChanges();
    expect(status.textContent?.trim()).toBe(HOME_WORKSPACE_COPY.tr[9]);
    expect(root.querySelector('.health-grid')?.textContent).not.toContain('NextOrg');

    fixture.componentInstance.activeTab.set('services');
    lang.set('en');
    fixture.detectChanges();
    search('NextDocs');
    expect(status.textContent).toContain('matched: 1.');
    expect(root.querySelectorAll('.service-card')).toHaveLength(1);

    search('');
    expect(root.querySelectorAll('#workspace-directory-status')).toHaveLength(1);
    expect(root.querySelector('#workspace-directory-status')).toBe(status);
    expect(status.textContent?.trim()).toBe('');
  });
  it('combines purpose, discovery, status and distinct outcome prompts in one directory', () => {
    const entries = [
      ['nextvoice','NextVoice','feedback need','Report a need','faced the barrier'],
      ['nextsupport','NextSupport','problem technical','Get technical help','caused the error'],
      ['nextproject','NextProject','work proposal','Draft a proposal','Compared with the baseline'],
    ];
    lang.set('en');
    directoryModules.set(entries.map(([id,name]) => ({
      id,name,route:'/'+id,maturity:'workspace',descKey:'unrelated.description',sectionKey:'sec',sectionLabel:'Fixture',
    })));
    modules.set(entries.map(([id,name]) => ({id,name,route:'/'+id})));
    const fixture = TestBed.createComponent(HomePageComponent);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    const status = root.querySelector<HTMLElement>('#workspace-directory-status')!;
    const input = root.querySelector<HTMLInputElement>('.workspace-tools-title input[type=search]')!;
    const search = (query: string) => {
      input.value = query;
      input.dispatchEvent(new Event('input'));
      fixture.detectChanges();
    };

    input.focus();
    for (const [id,name,query,purpose,criterion] of entries) {
      search(query);
      const cards = root.querySelectorAll('.catalog-choice');
      expect(cards).toHaveLength(1);
      expect(cards[0].querySelector('h3')?.textContent?.trim()).toBe(name);
      expect(cards[0].querySelector('h3 + .module-purpose-caption')?.textContent).toContain(purpose);
      expect(cards[0].querySelector('.module-outcome-question')?.textContent).toContain(criterion);
      expect(cards[0].querySelector('.catalog-open')?.getAttribute('href')).toBe('/'+id);
      expect(root.querySelector('#workspace-directory-status')).toBe(status);
      expect(status.textContent).toContain('matched: 1.');
      expect(document.activeElement).toBe(input);
    }

    modules.set(entries.filter(([id]) => id !== 'nextproject').map(([id,name]) => ({id,name,route:'/'+id})));
    fixture.detectChanges();
    expect(root.querySelector('.catalog-choice h3')?.textContent?.trim()).toBe('NextProject');
    expect(root.querySelector('.catalog-open')).toBeNull();
    expect(root.querySelector('.module-outcome-question')).toBeNull();
    lang.set('tr');
    search('uygulama yardım');
    expect(root.querySelector('.catalog-choice h3')?.textContent?.trim()).toBe('NextSupport');
    expect(root.querySelector('.module-purpose-caption')?.textContent).toContain('teknik yardım');
    expect(status.textContent).toContain('Eşleşme sayısı 1.');
    search('no matching entry');
    expect(root.querySelectorAll('.catalog-choice')).toHaveLength(0);
    expect(status.textContent?.trim()).toBe(HOME_WORKSPACE_COPY.tr[9]);
    expect(document.activeElement).toBe(input);
  });
  it('renders all 66 static design specifications without granting an application route', () => {
    const fixture = TestBed.createComponent(HomePageComponent);
    fixture.detectChanges();
    const atlas = fixture.nativeElement.querySelector('nd-r18-design-atlas') as HTMLElement;
    const disclosure = atlas.querySelector('details')!;
    expect(atlas.querySelectorAll('.atlas-card')).toHaveLength(0);
    disclosure.open = true;
    disclosure.dispatchEvent(new Event('toggle'));
    fixture.detectChanges();

    const cards = [...atlas.querySelectorAll<HTMLElement>('.atlas-card')];
    expect(cards).toHaveLength(66);
    expect(new Set(cards.map(card => card.querySelector('strong')?.textContent)).size).toBe(66);
    expect(atlas.querySelectorAll('a,button,[routerlink]')).toHaveLength(0);
    expect(atlas.querySelector('.atlas-intro')?.textContent).toContain('göstermez');
    expect(atlas.querySelectorAll('.atlas-detail > dl > dt')).toHaveLength(66 * 4);
    expect(atlas.querySelectorAll('.atlas-example [lang=en]')).not.toHaveLength(0);
    const expectedLayouts = {queue:9,compare:15,record:13,table:11,steps:11,timeline:7};
    for (const [layout,count] of Object.entries(expectedLayouts)) {
      expect(atlas.querySelectorAll('[data-layout='+layout+']')).toHaveLength(count);
    }
    expect(atlas.querySelector('[data-layout=table] table th[scope=col]')).not.toBeNull();
    expect(atlas.querySelector('[data-layout=steps] ol')).not.toBeNull();
    expect(atlas.querySelector('[data-layout=timeline] ol')).not.toBeNull();
    const framework = cards.find(card => card.querySelector('strong')?.textContent === 'NextLife-Framework')!;
    expect(framework.querySelector('.nd-badge')?.textContent).toContain('Tamamlayıcı');
    expect(framework.querySelector('dd:last-child')?.textContent).toContain('geri dönüş');

    const input=atlas.querySelector<HTMLInputElement>('input[type=search]')!;
    input.focus();
    input.value='sulama su';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(atlas.querySelector('.atlas-count')?.getAttribute('role')).toBe('status');
    expect(atlas.querySelector('.atlas-count')?.textContent).toContain('1');
    expect(atlas.querySelector('.atlas-card strong')?.textContent).toBe('NextWater');
    expect(document.activeElement).toBe(input);

    lang.set('ja');
    input.value='';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(disclosure.getAttribute('lang')).toBe('en');
    expect(atlas.querySelectorAll('.atlas-card')).toHaveLength(66);
  });

  it('applies the pinned design purpose to a matched runtime catalog card without disclosing an unauthorized action', () => {
    const entry={id:'nextlog',route:'/nextlog',name:'NextLog',maturity:'workspace',descKey:'unrelated.description',sectionKey:'sec',sectionLabel:'Fixture'};
    directoryModules.set([entry]);
    const fixture=TestBed.createComponent(HomePageComponent);
    fixture.detectChanges();
    const root=fixture.nativeElement as HTMLElement;
    const copy=lookupR18Design(entry.id)!.tr;
    expect(root.querySelector('.module-purpose-caption')?.textContent).toContain(copy.purpose);
    expect(root.querySelector('.module-design-criterion')?.textContent).toContain(copy.acceptance);
    modules.set([]);
    fixture.detectChanges();
    expect(root.querySelector('.module-design-criterion')).toBeNull();
    expect(root.querySelector('.catalog-open')).toBeNull();
    expect(root.querySelector('.module-purpose-caption')?.textContent).toContain(copy.purpose);
  });

  it('retains 60 catalogue and 6 supplemental IDs with complete bilingual design boundaries', () => {
    expect(R18_DESIGN_VIEWS.filter(view=>view.kind==='catalog')).toHaveLength(60);
    expect(R18_DESIGN_VIEWS.filter(view=>view.kind==='additional')).toHaveLength(6);
    expect(lookupR18Design('NextCall')).toBeUndefined();
    expect(lookupR18Design('NextVoiceCenter')).not.toBe(lookupR18Design('NextVoice'));
    for (const view of R18_DESIGN_VIEWS) {
      expect(Object.keys(view).sort()).toEqual(['en','example','family','kind','layout','name','tr']);
      expect(view.example.title && view.example.action && view.example.sample.length).toBeTruthy();
      expect(view.example.sample.every(item => item.label && item.value)).toBe(true);
      for (const d of [view.en,view.tr]) {
        expect(d.purpose && d.role && d.boundary && d.handoff && d.acceptance).toBeTruthy();
        expect(d.functions.length).toBeGreaterThan(0);
      }
    }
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
    expect(root.querySelector('#workspace-entry-title')?.textContent?.trim()).toBe('Şu anda NextOrg modüllerine erişilemiyor.');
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
