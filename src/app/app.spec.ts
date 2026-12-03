import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { App } from './app';
import { routes } from './app.routes';
import { ThemeService } from './nextdesign/services/theme.service';
import { I18nService } from './nextdesign/services/i18n.service';
import { ModuleCatalogService } from './nextdesign/services/module-catalog.service';
import { AuthSessionService } from './nextdesign/services/auth-session.service';
import { NextLifePortalApiService } from './nextdesign/services/nextlife-portal-api.service';
import { ShellComponent } from './nextdesign/layout/shell.component';
import { HomePageComponent } from './pages/home/home.page';

describe('NextDesign Shared Angular Shell & Theme System', () => {
  beforeEach(async () => {
    localStorage.clear();
    document.getElementById('nd-nextdesign-remote-theme')?.remove();
    await TestBed.configureTestingModule({
      imports: [App, ShellComponent, HomePageComponent],
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();
  });

  it('creates the root NextLife shell component', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('switches color modes, institutional brand presets, and density live', () => {
    const theme = TestBed.inject(ThemeService);
    expect(theme.mode()).toBe('light');

    theme.setMode('dark');
    expect(theme.mode()).toBe('dark');

    theme.setMode('high-contrast');
    expect(theme.mode()).toBe('high-contrast');

    theme.setBrand('civic');
    expect(theme.brand()).toBe('civic');

    theme.setDensity('compact');
    expect(theme.density()).toBe('compact');
    expect(theme.getIntegrationSnippet()).toContain('data-nd-brand="civic"');
  });

  it('switches direction to RTL automatically for Arabic and LTR for TR/EN/DE', () => {
    const i18n = TestBed.inject(I18nService);
    i18n.setLang('ar');
    expect(i18n.dir()).toBe('rtl');

    i18n.setLang('tr');
    expect(i18n.dir()).toBe('ltr');

    i18n.setLang('en');
    expect(i18n.dir()).toBe('ltr');

    i18n.setLang('de');
    expect(i18n.dir()).toBe('ltr');
  });

  it('pins and unpins NextLife modules in ModuleCatalogService', () => {
    const catalog = TestBed.inject(ModuleCatalogService);
    expect(catalog.isPinned('nextvoice')).toBe(true);

    catalog.togglePin('nextvoice');
    expect(catalog.isPinned('nextvoice')).toBe(false);

    catalog.togglePin('nextvoice');
    expect(catalog.isPinned('nextvoice')).toBe(true);
  });

  it('switches role scopes, computes dynamic role counts, toggles health, and exposes Harran serviceLinks', () => {
    const catalog = TestBed.inject(ModuleCatalogService);
    const auth = TestBed.inject(AuthSessionService);
    catalog.modules.set([
      { id: 'nextid', name: 'NextID', route: '/nextid', sectionKey: 'nav.section.identity', sectionLabel: 'Kimlik ve Yetki', icon: 'ID', descKey: 'mod.desc.nextid', description: '', permission: 'nextid.view', rawStatus: 'domain-prepared', maturity: 'prepared', enabledInNav: true, productPath: 'NextID', configurationPath: '', hasRichTemplate: true },
      { id: 'nextrole', name: 'NextRole', route: '/nextrole', sectionKey: 'nav.section.identity', sectionLabel: 'Kimlik ve Yetki', icon: 'RL', descKey: 'mod.desc.nextrole', description: '', permission: 'nextrole.view', rawStatus: 'domain-prepared', maturity: 'prepared', enabledInNav: true, productPath: 'NextRole', configurationPath: '', hasRichTemplate: false },
      { id: 'nextvoice', name: 'NextVoice', route: '/nextvoice', sectionKey: 'nav.section.participation', sectionLabel: 'Veri ve Katılım', icon: 'VC', descKey: 'mod.desc.nextvoice', description: '', permission: 'nextvoice.view', rawStatus: 'active-pilot', maturity: 'active-pilot', enabledInNav: true, productPath: 'NextVoice', configurationPath: '', hasRichTemplate: true },
      { id: 'nextlog', name: 'NextLog', route: '/nextlog', sectionKey: 'nav.section.analysis', sectionLabel: 'Analiz ve Sistem', icon: 'LG', descKey: 'mod.desc.nextlog', description: '', permission: 'nextlog.view', rawStatus: 'domain-prepared', maturity: 'prepared', enabledInNav: true, productPath: 'NextLog', configurationPath: '', hasRichTemplate: false },
      { id: 'nextperson', name: 'NextPerson', route: '/nextperson', sectionKey: 'nav.section.identity', sectionLabel: 'Kimlik ve Yetki', icon: 'PS', descKey: 'mod.desc.nextperson', description: '', permission: 'nextperson.view', rawStatus: 'planned', maturity: 'planned', enabledInNav: false, productPath: 'NextPerson', configurationPath: '', hasRichTemplate: false }
    ]);

    expect(catalog.roleScope()).toBe('admin');
    expect(catalog.serviceLinks().length).toBeGreaterThanOrEqual(5);
    expect(catalog.roleModuleCount('admin')).toBe(4);
    expect(catalog.roleModuleCount('member')).toBe(2);
    expect(catalog.roleModuleCount('auditor')).toBe(2);

    catalog.setRoleScope('member');
    expect(catalog.roleScope()).toBe('member');

    expect(catalog.isModuleHealthy('nextrole')).toBe(true);
    catalog.toggleModuleHealth('nextrole');
    expect(catalog.isModuleHealthy('nextrole')).toBe(false);
    expect(catalog.roleModuleCount('admin')).toBe(3);
    catalog.toggleModuleHealth('nextrole');
    expect(catalog.isModuleHealthy('nextrole')).toBe(true);

    auth.signOut();
    expect(auth.authenticated()).toBe(false);
    auth.signIn('/nextorg');
    expect(auth.authenticated()).toBe(true);
    expect(auth.consumeReturnPath()).toBe('/nextorg');
  });

  it('supports custom colors, WCAG contrast meter, layout sliders, JSON export, and resetDefaults', () => {
    const theme = TestBed.inject(ThemeService);
    theme.setCustomPrimary('#1b4f72');
    theme.setSidebarStyle('light');
    theme.setRadiusPreset('soft');
    theme.setSurfaceStyle('elevated');
    theme.setFontSizePx(16);
    theme.setSidebarWidthPx(300);

    expect(theme.brand()).toBe('custom');
    expect(theme.primaryContrastRatio()).toBeGreaterThanOrEqual(7);
    expect(theme.primaryContrastGrade()).toBe('AAA');
    expect(theme.getJsonManifest()).toContain('"sidebarStyle": "light"');
    expect(theme.getIntegrationSnippet()).toContain('--nd-sidebar-w: 300px;');

    theme.resetDefaults();
    expect(theme.brand()).toBe('nextlife');
    expect(theme.sidebarStyle()).toBe('dark');
    expect(theme.fontSizePx()).toBe(14);
  });

  it('saves, applies, and deletes personal theme profiles and UI visibility toggles', () => {
    const theme = TestBed.inject(ThemeService);
    theme.setMode('dark');
    theme.setBrand('plum');
    theme.setShowFooter(false);
    theme.saveProfile('Gece Odak');

    expect(theme.savedProfiles().length).toBe(1);
    const saved = theme.savedProfiles()[0];

    theme.resetDefaults();
    expect(theme.mode()).toBe('light');
    expect(theme.showFooter()).toBe(true);

    theme.applyProfile(saved.id);
    expect(theme.mode()).toBe('dark');
    expect(theme.brand()).toBe('plum');
    expect(theme.showFooter()).toBe(false);

    theme.deleteProfile(saved.id);
    expect(theme.savedProfiles().length).toBe(0);
  });

  it('opens and closes ShellComponent profile dropdown and signs out cleanly', () => {
    const fixture = TestBed.createComponent(ShellComponent);
    const shell = fixture.componentInstance;
    const auth = TestBed.inject(AuthSessionService);

    expect(shell.profileMenuOpen()).toBe(false);
    shell.toggleProfileMenu(new MouseEvent('click'));
    expect(shell.profileMenuOpen()).toBe(true);

    shell.onEscapeKey();
    expect(shell.profileMenuOpen()).toBe(false);

    shell.toggleProfileMenu(new MouseEvent('click'));
    shell.signOutFromMenu();
    expect(shell.profileMenuOpen()).toBe(false);
    expect(auth.authenticated()).toBe(false);
  });

  it('defaults HomePageComponent to active modules inside the tabbed workspace', () => {
    const catalog = TestBed.inject(ModuleCatalogService);
    catalog.modules.set([
      { id: 'nextvoice', name: 'NextVoice', route: '/nextvoice', sectionKey: 'nav.section.participation', sectionLabel: 'Veri ve Katılım', icon: 'VC', descKey: 'mod.desc.nextvoice', description: '', permission: 'nextvoice.view', rawStatus: 'active-pilot', maturity: 'active-pilot', enabledInNav: true, productPath: 'NextVoice', configurationPath: '', hasRichTemplate: true },
      { id: 'nextperson', name: 'NextPerson', route: '/nextperson', sectionKey: 'nav.section.identity', sectionLabel: 'Kimlik ve Yetki', icon: 'PS', descKey: 'mod.desc.nextperson', description: '', permission: 'nextperson.view', rawStatus: 'planned', maturity: 'planned', enabledInNav: false, productPath: 'NextPerson', configurationPath: '', hasRichTemplate: false }
    ]);

    const fixture = TestBed.createComponent(HomePageComponent);
    const home = fixture.componentInstance;

    expect(home.activeTab()).toBe('modules');
    expect(home.filterMode()).toBe('active');
    expect(home.filteredModules().length).toBe(1);
    expect(home.filteredModules()[0].id).toBe('nextvoice');

    home.filterMode.set('planned');
    expect(home.filteredModules().length).toBe(1);
    expect(home.filteredModules()[0].id).toBe('nextperson');

    home.filterMode.set('all');
    expect(home.filteredModules().length).toBe(2);
  });

  it('loads remote NextDesign theme manifest from /api/nextdesign/theme and falls back cleanly on error', async () => {
    const theme = TestBed.inject(ThemeService);
    const httpMock = TestBed.inject(HttpTestingController);

    const primaryPromise = theme.syncFromNextDesign(
      '/api/nextdesign/theme',
      'assets/nextdesign/theme-manifest.json'
    );

    const primaryReq = httpMock.expectOne('/api/nextdesign/theme');
    primaryReq.flush({
      version: '1.2.0',
      provider: 'nextdesign',
      cssVariables: {
        '--nd-primary': '#087f86',
        '--nd-sidebar-bg': '#111418',
        'invalid-key': 'bad;value'
      },
      defaults: {
        brand: 'cobalt',
        topbarHeightPx: 68
      }
    });

    const ok = await primaryPromise;
    expect(ok).toBe(true);
    expect(theme.remoteThemeLoaded()).toBe(true);
    expect(theme.remoteThemeSource()).toBe('nextdesign-api');
    expect(theme.remoteThemeVersion()).toBe('1.2.0');
    expect(theme.brand()).toBe('cobalt');
    expect(theme.topbarHeightPx()).toBe(68);
    const injectedCss = document.getElementById('nd-nextdesign-remote-theme')?.textContent ?? '';
    expect(injectedCss).toContain('--nd-sidebar-bg: #111418;');
    expect(injectedCss).not.toContain('invalid-key');

    const fallbackPromise = theme.syncFromNextDesign(
      '/api/nextdesign/theme',
      'assets/nextdesign/theme-manifest.json'
    );
    httpMock.expectOne('/api/nextdesign/theme').flush('unavailable', {
      status: 503,
      statusText: 'Service Unavailable'
    });
    await Promise.resolve();
    httpMock.expectOne('assets/nextdesign/theme-manifest.json').flush({
      version: '1.0.0',
      provider: 'nextdesign',
      cssVariables: { '--nd-topbar-bg': '#111418' }
    });

    const fallbackOk = await fallbackPromise;
    expect(fallbackOk).toBe(true);
    expect(theme.remoteThemeSource()).toBe('local-manifest');
    expect(theme.remoteThemeVersion()).toBe('1.0.0');
  });

  it('syncs NextLife live operational endpoints & /api/modules registry with Bearer auth and falls back honestly', async () => {
    const portalApi = TestBed.inject(NextLifePortalApiService);
    const auth = TestBed.inject(AuthSessionService);
    const catalog = TestBed.inject(ModuleCatalogService);
    const httpMock = TestBed.inject(HttpTestingController);

    auth.setAccessToken('test-jwt-token');
    catalog.modules.set([
      { id: 'nextrole', name: 'NextRole', route: '/nextrole', sectionKey: 'nav.section.identity', sectionLabel: 'Kimlik ve Yetki', icon: 'RL', descKey: 'mod.desc.nextrole', description: '', permission: 'nextrole.view', rawStatus: 'domain-prepared', maturity: 'prepared', enabledInNav: true, productPath: 'NextRole', configurationPath: '', hasRichTemplate: false },
      { id: 'nextlog', name: 'NextLog', route: '/nextlog', sectionKey: 'nav.section.analysis', sectionLabel: 'Analiz ve Sistem', icon: 'LG', descKey: 'mod.desc.nextlog', description: '', permission: 'nextlog.view', rawStatus: 'domain-prepared', maturity: 'prepared', enabledInNav: true, productPath: 'NextLog', configurationPath: '', hasRichTemplate: false }
    ]);

    const regPromise = portalApi.refreshLiveModuleRegistry();
    const regReq = httpMock.expectOne('/api/modules');
    expect(regReq.request.headers.get('Authorization')).toBe('Bearer test-jwt-token');
    regReq.flush({
      modules: [{ id: 'nextrole' }],
      checkedAt: '2026-12-02T14:30:00Z'
    });
    await regPromise;

    expect(portalApi.registrySource()).toBe('live-api');
    expect(catalog.isModuleHealthy('nextrole')).toBe(true);
    expect(catalog.isModuleHealthy('nextlog')).toBe(false);

    const opsPromise = portalApi.refreshOperationalSummaries();
    httpMock.expectOne('/api/nextrole/summary').flush({ moduleCount: 46, permissionCount: 229 });
    httpMock.expectOne('/api/nextlog/dashboard/summary').flush({ totalLogs: 2048 });
    httpMock.expectOne('/api/nextsupport/dashboard').flush({ openTickets: 12 });
    httpMock.expectOne('/api/nextorg/units').flush({ units: [{ id: 1 }, { id: 2 }, { id: 3 }] });
    httpMock.expectOne('/api/nextvoice/feedback').flush('error', { status: 503, statusText: 'Down' });
    await opsPromise;

    expect(portalApi.operationalSource()).toBe('live-api');
    const cards = portalApi.operationalCards();
    expect(cards.find((c) => c.id === 'nextrole')?.liveMetric).toBe('46 · 229');
    expect(cards.find((c) => c.id === 'nextsupport')?.liveMetric).toBe('12');
    expect(cards.find((c) => c.id === 'nextorg')?.liveMetric).toBe('3');
    expect(cards.find((c) => c.id === 'nextvoice')?.source).toBe('local-fallback');
  });

  it('builds a valid Harran NextID OIDC PKCE (S256) authorization URL', async () => {
    const auth = TestBed.inject(AuthSessionService);
    auth.configureFromRuntime({
      url: 'https://nextid.harran.edu.tr',
      realm: 'harranuniversity',
      clientId: 'nextlife-web'
    });

    const authorizeUrl = await auth.buildOidcAuthorizeUrl('https://nextlife.harran.edu.tr/home');
    const parsed = new URL(authorizeUrl);
    expect(parsed.origin).toBe('https://nextid.harran.edu.tr');
    expect(parsed.pathname).toBe('/realms/harranuniversity/protocol/openid-connect/auth');
    expect(parsed.searchParams.get('client_id')).toBe('nextlife-web');
    expect(parsed.searchParams.get('response_type')).toBe('code');
    expect(parsed.searchParams.get('code_challenge_method')).toBe('S256');
    expect(parsed.searchParams.get('code_challenge')?.length).toBeGreaterThan(20);
    expect(parsed.searchParams.get('redirect_uri')).toBe('https://nextlife.harran.edu.tr/home');
  });
});

