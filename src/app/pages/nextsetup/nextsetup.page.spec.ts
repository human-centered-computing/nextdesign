import { signal } from '@angular/core';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { AuthSessionService } from '../../nextdesign/services/auth-session.service';
import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { NextLifePortalApiService } from '../../nextdesign/services/nextlife-portal-api.service';
import { hasPersonalPilotImage, visibleSetupActions, localSetupHandoff, nextCatalog, NextSetupPageComponent } from './nextsetup.page';

afterEach(() => { vi.unstubAllGlobals(); TestBed.resetTestingModule(); });

describe('NextSetup inside the portal', () => {
  it('does not treat a discovered repository as a verified pilot image', () => {
    expect(hasPersonalPilotImage('NextID')).toBe(true);
    expect(hasPersonalPilotImage('NextAI')).toBe(false);
  });

  it('only exposes actions justified by installation and version evidence', () => {
    const base = {module:'nextdesign', imageVerified:true, protectedCore:true, updateAvailable:false};
    expect(visibleSetupActions({...base,presence:'UNKNOWN'})).toEqual([]);
    expect(visibleSetupActions({...base,presence:'ABSENT'})).toEqual(['install']);
    expect(visibleSetupActions({...base,presence:'ABSENT',imageVerified:false})).toEqual([]);
    expect(visibleSetupActions({...base,presence:'INSTALLED'})).toEqual([]);
    expect(visibleSetupActions({...base,presence:'INSTALLED',updateAvailable:true})).toEqual(['update']);
    expect(visibleSetupActions({...base,presence:'INSTALLED',protectedCore:false})).toEqual(['remove']);
    expect(visibleSetupActions({...base,presence:'INSTALLED',protectedCore:false,updateAvailable:true})).toEqual(['update','remove']);
  });

  it('reads the canonical JSON only from NextCatalog and rejects duplicate IDs', async () => {
    const module = {name:'NextLog',id:'nextlog',installationRole:'shell'};
    const categories = [{id:'domain-applications',tr:'Alan uygulamaları',en:'Domain applications'}];
    const response = (modules: unknown[]) => ({ok:true,json:async()=>({schemaVersion:1,scope:'module-directory',installationRolesVersion:2,modules,categories})});
    const mock = vi.fn().mockResolvedValueOnce(response([module])).mockResolvedValueOnce(response([module,module]));
    expect(await nextCatalog(mock)).toEqual({modules:[module],categories});
    expect(mock.mock.calls[0][0]).toContain('/NextCatalog/main/module-catalog.json');
    await expect(nextCatalog(mock)).rejects.toThrow('Invalid catalog entry');
  });

  it('uses the verified NextCatalog release if main still serves a directory without role metadata', async () => {
    const module = {name:'NextLog',id:'nextlog',category:'identity-and-control',installationRole:'shell'};
    const c = [{id:'identity-and-control',tr:'Kimlik ve yetki',en:'Identity and access'}];
    const fetcher=vi.fn().mockResolvedValueOnce({ok:true,json:async()=>({schemaVersion:1,scope:'module-directory',modules:[{...module,installationRole:undefined}],categories:c})})
      .mockResolvedValueOnce({ok:true,json:async()=>({schemaVersion:1,scope:'module-directory',installationRolesVersion:2,modules:[module],categories:c})});
    expect(await nextCatalog(fetcher)).toEqual({modules:[module],categories:c});
    expect(fetcher.mock.calls[1][0]).toContain('/NextCatalog/8fd04008');
  });

  it.each([false, true])('uses only the pinned NextCatalog on main transport failure (throws=%s)', async throws => {
    const module = {name:'NextVoice',id:'nextvoice',category:'participation-and-support',installationRole:'shell'};
    const categories = [{id:'participation-and-support',tr:'Katılım ve destek',en:'Participation and support'}];
    const fetcher = vi.fn();
    if (throws) fetcher.mockRejectedValueOnce(new TypeError('Network unavailable'));
    else fetcher.mockResolvedValueOnce({ok:false,status:503});
    fetcher.mockResolvedValueOnce({ok:true,json:async()=>({
      schemaVersion:1, scope:'module-directory', installationRolesVersion:2, modules:[module], categories,
    })});
    expect(await nextCatalog(fetcher)).toEqual({modules:[module],categories});
    expect(fetcher.mock.calls.map(([url])=>new URL(url).pathname)).toEqual([
      '/human-centered-computing/NextCatalog/main/module-catalog.json',
      '/human-centered-computing/NextCatalog/8fd040083a17bc373dd6404ae3a56c3e143a83da/module-catalog.json',
    ]);
  });

  it('only accepts the private, exact loopback pairing URL', () => {
    const key = 'a'.repeat(43);
    expect(localSetupHandoff('http://127.0.0.1:59498/#'+key)?.hostname).toBe('127.0.0.1');
    expect(localSetupHandoff('http://127.0.0.1:59498/#'+key, {id:'nextvoice', action:'start'})?.hash).toBe('#'+key+'&service=nextvoice&action=start');
    expect(localSetupHandoff('http://127.0.0.1:59498/#'+key, {id:'nextvoice&auto=true', action:'start'})).toBeNull();

    for (const value of ['https://example.invalid/#'+key, 'http://127.0.0.1:70000/#'+key,
                         'http://127.0.0.1:59498/other#'+key, 'http://127.0.0.1:59498/?q=x#'+key]) {
      expect(localSetupHandoff(value)).toBeNull();
    }
  });

  it('offers only verified eligible local actions and does not perform them in the portal', () => {
    const snapshot = signal({
      ids: new Set(['nextid','nextsupport']), checkedAt:'2026-12-22T02:20:00Z',
      verifiedDocker:{nextid:'running',nextsupport:'running',nextvoice:'stopped',nextdesign:'stopped'},
    });
    const fixture = TestBed.configureTestingModule({
      imports:[NextSetupPageComponent],
      providers:[
        provideRouter([]),
        {provide: ActivatedRoute, useValue:{snapshot:{data:{setupSection:'inventory'}, queryParamMap:convertToParamMap({})}}},
        {provide: AuthSessionService,useValue:{hasPermission:(p:string)=>p==='nextlife.admin'}},
        {provide: I18nService, useValue:{lang:signal('tr')}},
        {provide: NextLifePortalApiService, useValue:{healthSnapshot:snapshot}},
      ],
    }).createComponent(NextSetupPageComponent);
    Object.defineProperty(fixture.componentInstance,'isLocal',{value:true});
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('button[aria-label="nextid · Durdur"]')).toBeNull();
    expect(page.querySelector('button[aria-label="nextdesign · Çalıştır"]')).toBeNull();
    expect(page.querySelector('button[aria-label="nextsupport · Durdur"]')).not.toBeNull();
    const open = vi.spyOn(window, 'open');
    page.querySelector<HTMLButtonElement>('button[aria-label="nextvoice · Çalıştır"]')?.click();
    fixture.detectChanges();
    expect(page.querySelector('#setup-docker-runner')).not.toBeNull();
    expect(open).not.toHaveBeenCalled();
    open.mockRestore();
  });

  it('distinguishes unavailable status from an empty registry and refreshes using the same registry', async () => {
    const managesShield = signal(false);
    const healthSnapshot = signal<{ ids: ReadonlySet<string>; checkedAt: string } | null>(null);
    const refresh = vi.fn(async () => {
      healthSnapshot.set({ids: new Set(['nextsupport', 'nextid']), checkedAt: '2026-12-15T19:30:00Z'});
    });
    const fixture = TestBed.configureTestingModule({
      imports: [NextSetupPageComponent],
      providers: [
        provideRouter([]),
        { provide: ActivatedRoute, useValue: { snapshot: {data:{setupSection:'inventory'}, queryParamMap:convertToParamMap({})} } },
        { provide: AuthSessionService, useValue: { hasPermission: (permission: string) => permission === 'nextlife.admin' && managesShield() } },
        { provide: I18nService, useValue: { lang: signal('tr') } },
        { provide: NextLifePortalApiService, useValue: { healthSnapshot, refreshLiveModuleRegistry: refresh } }
      ]
    }).createComponent(NextSetupPageComponent);
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    expect(page.querySelector('[role=status]')?.textContent).toContain('Servis durumu doğrulanamadı');
    healthSnapshot.set({ids: new Set(), checkedAt: '2026-12-15T19:30:00Z'});
    fixture.detectChanges();
    expect(page.querySelector('[role=status]')?.textContent).toContain('Çalışan servis bildirilmedi');
    Array.from(page.querySelectorAll('button')).find(button => button.textContent?.includes('Durumu yenile'))?.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(refresh).toHaveBeenCalledOnce();
    expect([...page.querySelectorAll('.setup-health-list strong')].map(x => x.textContent)).toEqual(['nextid', 'nextsupport']);
    expect([...page.querySelectorAll('.setup-health-list .setup-health-dot')].map(x => x.getAttribute('aria-label'))).toEqual(['Sağlıklı', 'Sağlıklı']);
    expect(page.querySelector('.setup-health-list')?.textContent).not.toContain('Sağlıklı');
    expect(page.querySelector('[aria-labelledby=nextsetup-core-title]')?.textContent).toContain('PostgreSQL');
    expect(page.querySelector('textarea')).toBeNull();
    expect(page.querySelector('h1')?.textContent).toBe('Kurulum envanteri');
    expect(page.textContent).not.toContain('nextcloud');
    expect(page.querySelector('a[href="/nextshield/manage"]')).toBeNull();
  });

  it.each([
    ['directory', 'NextSetup'], ['plan', 'Kurulum planı'], ['rollback', 'Geri alma']
  ])('opens only the requested %s screen', async (section, heading) => {
    const publicRepo = {name:'nextid', id:'nextid', repository:'nextid'};
    const mocked = vi.fn(async (path: string) => ({
      ok: path.startsWith('https://raw.githubusercontent.com/human-centered-computing/NextCatalog/'),
      json: async () => ({schemaVersion:1,scope:'module-directory',installationRolesVersion:2,categories:[{id:'workspace',tr:'Çalışma alanı',en:'Workspace'}],modules:[{...publicRepo,category:'workspace',latestRelease:'v1.2.3',installationRole:'core'}, {name:'NextSupport',id:'nextsupport',category:'workspace',installationRole:'recommended'}, {name:'NextView',id:'nextview',category:'workspace',installationRole:'bogus'}, {name:'NextAI',id:'nextai',category:'workspace',installationRole:'shell'}]})
    }));
    vi.stubGlobal('fetch', mocked);
    const f = TestBed.configureTestingModule({
      imports:[NextSetupPageComponent],
      providers:[
        provideRouter([]),
        {provide:ActivatedRoute, useValue:{snapshot:{data:{setupSection:section},queryParamMap:convertToParamMap({})}}},
        {provide:AuthSessionService,useValue:{hasPermission:()=>true}},
        {provide:I18nService,useValue:{lang:signal('tr')}},
        {provide:NextLifePortalApiService,useValue:{healthSnapshot:signal(null)}},
      ]
    }).createComponent(NextSetupPageComponent);
    f.detectChanges();
    await f.whenStable();
    if (section === 'directory') await vi.waitFor(() => expect(f.componentInstance.repositories()).toEqual(['nextid','NextSupport','NextView','NextAI']));
    f.detectChanges();
    const page = f.nativeElement as HTMLElement;
    expect(page.querySelector('h1')?.textContent).toBe(heading);
    expect(!!page.querySelector('.setup-copy-guide')).toBe(section === 'plan');
    expect(!!page.querySelector('tbody')).toBe(section === 'directory');
    if (section === 'directory') {
      expect(page.querySelector('h1.setup-screen-reader-only')).not.toBeNull();
      expect([...page.querySelectorAll('h2')].map(e=>e.textContent)).toEqual(['Servislerin Durumu','Modül Dizini']);
      expect(page.querySelector('.setup-category')?.textContent).toContain('Çalışma alanı');
      expect(page.querySelector('tbody')?.textContent).toContain('v1.2.3');
      const view = f.componentInstance.detail;
      view.setMode('simple');
      f.detectChanges();
      const search = page.querySelector<HTMLInputElement>('.setup-search input')!;
      search.value = 'nextid';
      search.dispatchEvent(new Event('input'));
      f.detectChanges();
      const version = page.querySelector<HTMLTableCellElement>('thead th:nth-child(4)')!;
      expect(version.hidden).toBe(true);
      view.setMode('detailed');
      f.detectChanges();
      expect(version.hidden).toBe(false);
      expect(page.querySelector('.setup-search input')).toBe(search);
      expect(search.value).toBe('nextid');
      f.componentInstance.query.set('');
      view.setMode('simple');
      f.detectChanges();
      expect(page.querySelector('.setup-repo .role-core')?.textContent).toBe('Çekirdek');
      expect(page.querySelector('.setup-repo .role-recommended')?.textContent).toBe('Tavsiye Edilen');
      const recommended = page.querySelector('.role-recommended')?.closest('tr');
      expect(recommended?.textContent).toContain('NextSupport');
      expect(recommended?.querySelector('td:nth-child(2)')?.textContent).toContain('Geliştiriliyor');
      expect(page.querySelector('.setup-repo .role-shell')?.closest('tr')?.textContent).toContain('NextAI');
      expect(page.querySelector('.setup-repo .role-shell')?.textContent).toBe('Kabuk');
      expect([...page.querySelectorAll('.setup-repo .role')]).toHaveLength(3);
    }
    expect(mocked.mock.calls.some(([url])=>url.startsWith('https://raw.githubusercontent.com/human-centered-computing/NextCatalog/'))).toBe(section === 'directory');
    expect(page.querySelector('#nextsetup-core-title')).toBeNull();
  });
});
