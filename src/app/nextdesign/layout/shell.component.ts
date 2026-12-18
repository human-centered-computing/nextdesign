import { AiChatComponent } from '@platform/features/nextai/ai-chat.component';
import { moduleDesignCopy } from './module-design-copy';
import { matchR18Workspace, r18WorkspaceDesign, R18_WORKSPACE_PATTERN_COPY } from './r18-module-workspace';
import { ModuleIconComponent } from './module-icon.component';
import { NgTemplateOutlet } from '@angular/common';
import { WorkspaceFocusService } from '../services/workspace-focus.service';
import { nextIdAccountUrl } from '@platform/core/config/app-config';
import { MESSAGE_PREVIEW, messagePreview } from '../services/message-preview';
import { WORKSPACE_CONSOLE_COPY, WORKSPACE_NAMES } from '../../pages/home/workspace.copy';
import { BrandWordmarkComponent } from '@platform/shared/ui/brand/brand-wordmark.component';
import { NextNotifyService } from '@platform/features/nextnotify/nextnotify.service';
import { NotificationDrawerComponent } from '@platform/features/nextnotify/notification-drawer.component';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Component, DestroyRef, ElementRef, HostListener, computed, effect, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { filter } from 'rxjs/operators';
import { APPEARANCE_LABEL, NdPanelSide, NdWorkspacePanelId, ThemeService, WORKSPACE_PANEL_IDS } from '../services/theme.service';
import { I18nService } from '../services/i18n.service';
import { ModuleCatalogService } from '../services/module-catalog.service';
import { AuthSessionService } from '../services/auth-session.service';
import { NextLifePortalApiService, sidebarModuleHealth } from '../services/nextlife-portal-api.service';
import { searchKey } from '../services/search-normalization';
import { TranslatePipe } from '../pipes/t.pipe';

const WORKSPACE_SIZE_COPY:Record<string,readonly [string,string,string]>={
 en:['Focus on workspace','Exit focus view','Do not disturb is on · Press Esc to exit'],
 tr:['Çalışma alanına odaklan','Odak görünümünden çık','Rahatsız etme açık · Esc ile çık'],
 de:['Auf den Arbeitsbereich fokussieren','Fokusansicht verlassen','Nicht stören ist aktiv · Esc zum Beenden'],
 ar:['التركيز على مساحة العمل','الخروج من وضع التركيز','عدم الإزعاج مفعّل · اضغط Esc للخروج'],
 ku:['Li qada xebatê bisekine','Ji moda fokusê derkeve','Modê bêdeng çalak e · Bi Esc derkeve'],
 es:['Centrarse en el área de trabajo','Salir del modo de concentración','No molestar activado · Sal con Esc'],
 ja:['作業領域に集中する','集中表示を終了','通知を停止中 · Esc で終了'],
 'zh-CN':['专注于工作区','退出专注视图','请勿打扰已开启 · 按 Esc 退出'],
 fr:['Se concentrer sur l’espace de travail','Quitter le mode concentration','Ne pas déranger est actif · Échap pour quitter'],
 ru:['Сосредоточиться на рабочей области','Выйти из режима фокуса','Не беспокоить включено · Esc для выхода']
};
type WorkspaceSection = { path: string; fragment?: string; permission: string; tr: string; en: string };
const WORKSPACE_SECTIONS: Readonly<Record<string, readonly WorkspaceSection[]>> = {
  nextdesign: [
    { path: 'nextdesign', fragment: 'preview-title', permission: 'nextdesign.view', tr: 'Yerleşim ve önizleme', en: 'Layout and preview' },
    { path: 'nextdesign', fragment: 'design-assistant-title', permission: 'nextdesign.view', tr: 'Tasarım asistanı', en: 'Design assistant' },
  ],
  nextai: [
    { path: 'nextai', fragment: 'nextai-connection-settings', permission: 'nextai.view', tr: 'Bağlantı ayarları', en: 'Connection settings' },
  ],
  nextagora: [
    { path: 'nextagora/discussions/human-centered-transformation-ai-software-development', permission: 'nextagora.view', tr: 'Araştırma tartışması', en: 'Research discussion' },
  ],
  nextdeveloper: [
    { path: 'nextdeveloper/alt-calisma', permission: 'nextdeveloper.view', tr: 'Proje çalışma alanı', en: 'Project workspace' },
    { path: 'nextdeveloper/docs', permission: 'nextdeveloper.view', tr: 'Geliştirici belgeleri', en: 'Developer guides' },
  ],
  nextmonitor: [
    { path: 'nextmonitor/storage', permission: 'nextstorage.view', tr: 'Depolama durumu', en: 'Storage status' },
  ],
};
@Component({
  selector: 'nd-shell',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    FormsModule,
    NgTemplateOutlet,
    ModuleIconComponent,
    TranslatePipe,
    NotificationDrawerComponent,
    MatTooltipModule,
    BrandWordmarkComponent,
    AiChatComponent
  ],
  templateUrl: './shell.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './shell.component.scss'
})
export class ShellComponent {
  readonly notify=inject(NextNotifyService);
  readonly theme = inject(ThemeService);
  readonly i18n = inject(I18nService);
  readonly appearanceLabels = APPEARANCE_LABEL;
  readonly catalog = inject(ModuleCatalogService);
  readonly auth = inject(AuthSessionService);
  readonly portalApi = inject(NextLifePortalApiService);
  private readonly router = inject(Router);
  private readonly hostRef = inject(ElementRef<HTMLElement>);

  readonly identityAccountUrl = computed(() => nextIdAccountUrl(this.auth.authUrl(), this.auth.realm()));

  readonly currentPath = signal<string>('/home');
  readonly showWorkspaceToolsButton = computed(() =>
    this.currentPath().split(/[?#]/, 1)[0].replace(/\/+$/, '') === '/home');
  readonly canDesignWorkspace = computed(() => this.catalog.navModules().some(module => module.route === '/nextdesign'));
  readonly homeWorkspaceName = computed(() => WORKSPACE_NAMES[this.i18n.lang()] ?? WORKSPACE_NAMES.en);
  readonly homeDate = computed(() => new Date(this.portalApi.healthSnapshot()?.checkedAt ?? Date.now())
    .toLocaleDateString(this.i18n.lang(), { day: 'numeric', month: 'long', weekday: 'long' }));

  readonly canOpenHumanAi = computed(() => this.auth.authenticated() &&
    (this.auth.hasPermission('nextai.view') || this.auth.hasPermission('nextai.create')));
  readonly menuOnRight = computed(() => (this.theme.sidebarPosition() === 'end') !== (this.i18n.dir() === 'rtl'));
  private readonly compactPanelMedia = typeof window.matchMedia === 'function' ? window.matchMedia('(max-width: 960px)') : null;
  readonly compactPanels = signal(this.compactPanelMedia?.matches ?? false);
  readonly preferredPanel = signal<NdWorkspacePanelId>('humanAi');

  private readonly shownPanels = computed(() => {
    if (!this.auth.authenticated()) return [];
    const available = WORKSPACE_PANEL_IDS.filter((id) =>
      id === 'tools' ? this.toolsOpen()
      : id === 'humanAi' ? this.canOpenHumanAi() && this.humanAiOpen()
      : id === 'notifications' ? !this.fullWorkspace() && this.activityDrawerOpen()
      : !this.fullWorkspace() && this.canReadMessages() && this.messageDrawerOpen());
    return this.compactPanels() && available.length
      ? [available.find(id => id === this.preferredPanel()) ?? available[0]] : available;
  });

  panelVisible(id: NdWorkspacePanelId): boolean { return this.shownPanels().includes(id); }
  private panelsOn(side: NdPanelSide) { return this.shownPanels().filter(id => this.theme.panelSide(id) === side); }
  panelSideActive(side: NdPanelSide): boolean { return this.panelsOn(side).length > 0; }
  panelIndex(id: NdWorkspacePanelId): number { return Math.max(this.panelsOn(this.theme.panelSide(id)).indexOf(id), 0); }
  panelCount(id: NdWorkspacePanelId): number { return Math.max(this.panelsOn(this.theme.panelSide(id)).length, 1); }

  sharedPanelMenuInset(side = this.theme.sharedPanelSide()): 'expanded' | 'collapsed' | null {
    if (this.fullWorkspace() || (side === 'right') !== this.menuOnRight()) return null;
    return this.theme.sidebarCollapsed() ? 'collapsed' : 'expanded';
  }

  panelDescription(id: NdWorkspacePanelId): string {
    const descriptions = this.i18n.lang() === 'tr' ? {
      tools: 'Çalışırken ihtiyaç duyduğun panelleri aç.',
      humanAi: 'Soru sor, bir fikri aç veya taslağını gözden geçir.',
      notifications: 'Yeni bildirimleri ve dikkat gerektiren durumları takip et.',
      messages: 'Konuşmalarını ve mesaj durumunu buradan takip et.',
    } : {
      tools: 'Open the panels you need while you work.',
      humanAi: 'Ask a question, explore an idea or review a draft.',
      notifications: 'Follow new alerts and updates that need your attention.',
      messages: 'Find your conversations and check the status of messages.',
    };
    return descriptions[id];
  }

  readonly humanAiOpen = signal(typeof window.matchMedia === 'function' && window.matchMedia('(min-width: 1150px)').matches);
  readonly humanAiActivated = signal(this.humanAiOpen());
  readonly humanAiWorkspace = computed(() => {
    const path = this.currentPath().split(/[?#]/, 1)[0].replace(/\/+$/, '');
    const turkish = this.i18n.lang() === 'tr';
    if (path === '/nextagora/human-centered-universe/read') {
      return turkish ? { title: 'Kitap Okuma', hint: 'Bir bölüm hakkında soru sor. Okuduğun sayfa kendiliğinden paylaşılmaz.' }
        : { title: 'Book Reading', hint: 'Ask about a chapter. The page you are reading is not shared automatically.' };
    }
    if (path === '/nextagora/human-centered-universe/write') {
      return turkish ? { title: 'Kitap Yazma', hint: 'Tür, ton veya uzunluğu birkaç soruyla belirle. Özgün metnin değişmez.' }
        : { title: 'Book Writing', hint: 'Explore genre, tone or length with a few questions. Your original text stays unchanged.' };
    }
    if (path === '/nextagora' || path.startsWith('/nextagora/discussions/')) {
      return turkish ? { title: 'Tartışmalar', hint: 'Görüşünün gerekçesini netleştir veya başka bir bakıştan soru üret.' }
        : { title: 'Discussions', hint: 'Clarify the reasoning behind your view or frame a question from another perspective.' };
    }
    const module = this.activeModule();
    return turkish
      ? { title: module && module.id !== 'nextlife' ? module.name : 'Çalışma Alanım', hint: 'Bir soruyla başla veya sıradaki adımı birlikte düşün.' }
      : { title: module && module.id !== 'nextlife' ? module.name : 'My Workspace', hint: 'Start with a question or think through the next step together.' };
  });
  readonly workspaceToolsLabel = computed(() => ({
    tr: 'Araçlar', en: 'Tools', de: 'Werkzeuge', ar: 'الأدوات', ku: 'Amûr', es: 'Herramientas',
    ja: 'ツール', 'zh-CN': '工具', fr: 'Outils', ru: 'Инструменты'
  })[this.i18n.lang()] ?? 'Tools');
  readonly toolsOpen = signal(false);
  private toolsTrigger: HTMLElement | null = null;

  toggleTools(event?: Event): void {
    if (!this.auth.authenticated()) return;
    if (this.panelVisible('tools')) {
      this.closeTools();
      return;
    }
    this.toolsTrigger = event?.currentTarget instanceof HTMLElement ? event.currentTarget : null;
    this.theme.setMobileSidebarOpen(false);
    this.preferredPanel.set('tools');
    this.toolsOpen.set(true);
    requestAnimationFrame(() => (this.hostRef.nativeElement as HTMLElement).querySelector<HTMLElement>('#workspace-tools-heading')?.focus());
  }

  closeTools(): void {
    this.toolsOpen.set(false);
    requestAnimationFrame(() => {
      const trigger = this.toolsTrigger;
      if (trigger?.isConnected && trigger.getClientRects().length) trigger.focus();
      else this.focusWorkspacePanelToggle('#workspace-tools-top-toggle');
    });
  }

  readonly humanAiContextLabel = computed(() => this.i18n.lang() === 'tr' ? 'Bağlam' : 'Context');
  readonly humanAiPrivacyNote = computed(() => this.i18n.lang() === 'tr'
    ? 'Açık ekrandan veri otomatik alınmaz. Burada yazdıkların, sen gönderdiğinde işlenir.'
    : 'Nothing is taken automatically from the current screen. Text you enter here is processed when you send it.');

  readonly humanAiClose = computed(() => this.i18n.lang() === 'tr' ? 'NextHumanAI panelini kapat' : 'Close NextHumanAI panel');

  private humanAiTrigger: HTMLElement | null = null;

  toggleHumanAi(event?: Event): void {
    if (!this.canOpenHumanAi()) return;
    if (this.panelVisible('humanAi')) {
      this.closeHumanAi();
      return;
    }
    this.humanAiTrigger = event?.currentTarget instanceof HTMLElement ? event.currentTarget : null;
    this.theme.setMobileSidebarOpen(false);
    this.preferredPanel.set('humanAi');
    this.humanAiActivated.set(true);
    this.humanAiOpen.set(true);
    requestAnimationFrame(() => (this.hostRef.nativeElement as HTMLElement).querySelector<HTMLElement>('#nexthumanai-heading')?.focus());
  }

  toggleMobileMenu(): void {
    if (!this.theme.mobileSidebarOpen()) {
      this.humanAiOpen.set(false);
      this.toolsOpen.set(false);
      this.activityDrawerOpen.set(false);
      this.messageDrawerOpen.set(false);
    }
    this.theme.toggleMobileSidebar();
  }

  closeHumanAi(): void {
    this.humanAiOpen.set(false);
    requestAnimationFrame(() => {
      const trigger = this.humanAiTrigger;
      if (trigger?.isConnected && trigger.getClientRects().length) {
        trigger.focus();
      } else {
        this.focusWorkspacePanelToggle('#nexthumanai-toggle');
      }
    });
  }

  private focusWorkspacePanelToggle(topbarSelector: string): void {
    const host = this.hostRef.nativeElement as HTMLElement;
    for (const selector of ['#nd-workspace-tools-toggle', topbarSelector, '#nd-main-content']) {
      const button = host.querySelector<HTMLElement>(selector);
      if (!button?.getClientRects().length) continue;
      button.focus();
      break;
    }
  }

  showHumanAiConnectionSettings(): void {
    if (this.canOpenHumanAi()) void this.router.navigateByUrl('/nextai#nextai-connection-settings');
  }

  readonly sharedWorkSurface = signal(false);
  readonly warmWorkSurface = computed(() => this.sharedWorkSurface()
    && this.theme.mode() === 'light' && this.theme.brand() === 'nextlife'
    && this.theme.bgPattern() === 'solid' && this.theme.visualFilter() === 'none'
    && !this.theme.customBg() && !this.theme.customSurface());
  private refreshWorkSurface(): void {
    let route = this.router.routerState?.snapshot.root;
    if (!route) return;
    while (route.firstChild) route = route.firstChild;
    this.sharedWorkSurface.set(route.data['sharedWorkSurface'] === true);
  }
  private readonly workspaceExpanded = signal(false);
  private readonly developerWorkspaceExpanded = signal(false);
  private readonly developerWorkspace = computed(()=>this.isDeveloperWorkspace(this.currentPath()));
  readonly fullWorkspace = computed(()=>this.developerWorkspace()? this.developerWorkspaceExpanded() : this.workspaceExpanded());
  private isDeveloperWorkspace(url:string):boolean {
    return /^\/nextdeveloper(?:\/|$)/.test(url.split(/[?#]/,1)[0]);
  }
  private setFullWorkspace(value:boolean):void {
    if(this.developerWorkspace())this.developerWorkspaceExpanded.set(value);
    else this.workspaceExpanded.set(value);
  }
  private readonly workspaceFocus=inject(WorkspaceFocusService);
  readonly workspaceCopy=computed(()=>WORKSPACE_SIZE_COPY[this.i18n.lang()]??WORKSPACE_SIZE_COPY['en']);
  readonly workspaceSizeLabel=computed(()=>this.workspaceCopy()[this.fullWorkspace()?1:0]);
  readonly workspaceFocusNotice=computed(()=>this.workspaceCopy()[2]);
  readonly workspaceFocusNoticeDismissed=signal(false);
  readonly dismissFocusCopy=computed(()=>({
    en:'Dismiss focus information',tr:'Odak bilgisini kapat',de:'Fokushinweis schließen',ar:'إغلاق معلومات التركيز',
    ku:'Agahdariya fokusê bigire',es:'Cerrar aviso de concentración',ja:'集中モードの案内を閉じる',
    'zh-CN':'关闭专注提示',fr:'Fermer l’information de concentration',ru:'Закрыть подсказку о фокусе'
  } as Record<string,string>)[this.i18n.lang()]??'Dismiss focus information');
  toggleFullWorkspace():void {
    this.theme.setMobileSidebarOpen(false);
    this.profileMenuOpen.set(false);
    this.setFullWorkspace(!this.fullWorkspace());
    requestAnimationFrame(()=>this.focusModeControl());
  }

  private focusModeControl():void {
    const controls=(this.hostRef.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>('.nd-workspace-size__action');
    Array.from(controls).find(button=>button.getClientRects().length>0)?.focus();
  }
  readonly canReadMessages = computed(() => this.auth.authenticated() && this.auth.hasPermission('nextmessage.view'));
  readonly messageCopy = computed(() => WORKSPACE_CONSOLE_COPY[this.i18n.lang()] ?? WORKSPACE_CONSOLE_COPY.en);
  readonly sampleMessageMode = computed(() => {
    const [path, query] = this.currentPath().split(/[?#]/, 2);
    return path === '/home' && this.canReadMessages() ? messagePreview(new URLSearchParams(query)) : null;
  });
  readonly sampleMessageCopy = computed(() => MESSAGE_PREVIEW[this.i18n.lang()] ?? MESSAGE_PREVIEW.en);
  readonly messageDrawerOpen = signal(false);

  private readonly infoPanelTriggers: Partial<Record<'notifications' | 'messages', HTMLElement>> = {};

  openMessages(event?: Event): void {
    if (this.fullWorkspace() || !this.canReadMessages()) return;
    this.toggleInfoPanel('messages', event);
  }

  openNotifications(event?: Event): void {
    if (this.fullWorkspace() || !this.auth.authenticated()) return;
    this.toggleInfoPanel('notifications', event);
  }

  private toggleInfoPanel(id: 'notifications' | 'messages', event?: Event): void {
    if (this.panelVisible(id)) { this.closeInfoPanel(id); return; }
    if (event?.currentTarget instanceof HTMLElement) this.infoPanelTriggers[id] = event.currentTarget;
    this.theme.setMobileSidebarOpen(false);
    this.preferredPanel.set(id);
    (id === 'messages' ? this.messageDrawerOpen : this.activityDrawerOpen).set(true);
    requestAnimationFrame(() => (this.hostRef.nativeElement as HTMLElement).querySelector<HTMLElement>('#workspace-' + id + '-heading')?.focus());
  }

  closeInfoPanel(id: 'notifications' | 'messages'): void {
    (id === 'messages' ? this.messageDrawerOpen : this.activityDrawerOpen).set(false);
    requestAnimationFrame(() => {
      const trigger = this.infoPanelTriggers[id];
      if (trigger?.isConnected && trigger.getClientRects().length) trigger.focus();
      else this.focusWorkspacePanelToggle('#workspace-' + id + '-toggle');
    });
  }

  readonly activityDrawerOpen = signal<boolean>(false);
  readonly profileMenuOpen = signal<boolean>(false);
  readonly sidebarQuery = signal<string>('');

  readonly activeModule = computed(() => {
    const segments = this.currentPath().split(/[?#]/, 1)[0].split('/').filter(Boolean).map(part => part.split(';', 1)[0]);
    const seg = ['module-contributions', 'module-results'].includes(segments[0]) ? segments[1] : segments[0];
    if (!seg || seg === 'home' || seg === 'nextlife') return { id: 'nextlife', name: 'NextLife', route: '/home', icon: 'NL', sectionKey: 'app.tagline' };
    return this.catalog.findById(seg) ?? (seg === 'nextdesign'
      ? { id: 'nextdesign', name: 'NextDesign', route: '/nextdesign', icon: 'ND', sectionKey: 'nav.section.analysis' }
      : null);
  });

  readonly r18Layout = computed(() => {
    if (this.fullWorkspace() || window.location.hostname !== 'nextlife.localhost') return undefined;
    const pathname = this.currentPath();
    const shell = this.router.routerState?.snapshot.root.children.find(route => route.component === ShellComponent);
    const matched = shell?.firstChild;
    const id = matchR18Workspace(pathname, matched?.routeConfig?.path, matched?.data['permission'],
      this.auth.authenticated(), permission => this.auth.hasPermission(permission));
    if (!id) return undefined;
    const design = r18WorkspaceDesign(id);
    if (!design) return undefined;
    const language = this.i18n.lang() === 'tr' ? 'tr' : 'en';
    return {
      id, design, language, copy: moduleDesignCopy(id, language),
      pattern: R18_WORKSPACE_PATTERN_COPY[design.layout][language],
      preview: 'https://github.com/human-centered-computing/nextagora/tree/924d1e1fd6f09742c8a359a63a6356f637ae3717/NA-00000000001/protocols/r16-r20/r18/evidence/nextdesign-workspaces',
    };
  });

  readonly workspaceSections = computed(() => {
    const module = this.activeModule();
    if (!module || !this.auth.authenticated()) return [];
    const lang = this.i18n.lang() === 'tr' ? 'tr' : 'en';
    const configured = this.router.config?.find(route => route.component === ShellComponent)?.children ?? [];
    return (WORKSPACE_SECTIONS[module.id] ?? [])
      .filter(item => configured.some(route => route.path === item.path) && this.auth.hasPermission(item.permission))
      .map(item => ({ route: '/' + item.path, fragment: item.fragment, label: item[lang] }));
  });

  readonly footerModuleId = computed(() => {
    const segment = this.currentPath().split(/[?#]/, 1)[0].split('/')[1]?.split(';', 1)[0];
    return this.activeModule()?.id ?? (segment === 'nextdesign' ? segment : null);
  });

  readonly documentationModuleId = computed(() => {
    const [path, query = ''] = this.currentPath().split('?');
    const segments = path.split('/').filter(Boolean).map(part => part.split(';', 1)[0]);
    if (segments[0] === 'nextsupport') {
      const selected = segments[1] ?? new URLSearchParams(query).get('module');
      if (selected) return selected === 'nextlife' || this.catalog.findById(selected) ? selected : null;
    }
    return this.footerModuleId();
  });
  readonly documentationUrl = computed(() => {
    const id = this.documentationModuleId();
    return 'https://nextlife.harran.edu.tr/nextsupport' + (id ? '/' + encodeURIComponent(id) : '');
  });
  readonly onlineSupportUrl = computed(() => {
    const id = this.documentationModuleId();
    return 'https://nextlife.harran.edu.tr/nextsupport?help=new' + (id ? '&module=' + encodeURIComponent(id) : '');
  });

  readonly normalizedQuery = computed(() => searchKey(this.sidebarQuery()));

  readonly showCoreHome = computed(() => {
    const q = this.normalizedQuery();
    if (!q) return true;
    return (
      'home'.includes(q) ||
      searchKey(this.i18n.t('nav.home')).includes(q)
    );
  });

  readonly showCoreSupport = computed(() => {
    const mod = this.catalog.supportModule();
    if (!mod) return false;
    const q = this.normalizedQuery();
    if (!q) return true;
    return this.matchesQuery(mod.name, mod.id, mod.icon, mod.sectionLabel, q);
  });

  readonly showCoreDesign = computed(() => {
    if (!this.catalog.confirmedActiveModules().has('nextdesign') || !this.auth.hasPermission('nextdesign.view')) return false;
    const q = this.normalizedQuery();
    if (!q) return true;
    return this.matchesQuery('NextDesign', 'nextdesign', 'ND', 'Analiz ve Sistem', q);
  });

  readonly showCoreSetup = computed(() => {
    const q = this.normalizedQuery();
    const standaloneModule = (window as Window & { nextLifeConfig?: { moduleId?: string } }).nextLifeConfig?.moduleId;
    return !standaloneModule && this.auth.authenticated() && this.auth.hasPermission('nextlife.admin') &&
      (!q || this.matchesQuery('NextSetup', 'nextsetup', 'NS', 'Setup kurulum', q));
  });

  readonly showLocalAdminCatalog = computed(() => {
    const standaloneModule = (window as Window & { nextLifeConfig?: { moduleId?: string } }).nextLifeConfig?.moduleId;
    const local = ['nextlife.localhost', 'localhost', '127.0.0.1'].includes(window.location.hostname);
    return local && !standaloneModule && this.auth.authenticated() && this.auth.hasPermission('nextlife.admin');
  });

  readonly showNextApi = computed(() => {
    const q = this.normalizedQuery();
    return window.location.hostname === 'nextlife.localhost' && this.showLocalAdminCatalog() &&
      (!q || this.matchesQuery('NextAPI', 'nextapi', 'API', 'Developer API test', q));
  });

  readonly showNextEthics = computed(() => {
    if (!this.auth.hasPermission('nextethics.view') &&
       !(window.location.hostname==='nextlife.localhost'&&this.showLocalAdminCatalog())) return false;
    const q = this.normalizedQuery();
    return !q || this.matchesQuery('NextEthics','nextethics','ET','Etik ve Yönetişim Ethics Governance',q);
  });

  readonly localAdminGroups = computed(() => {
    if (!this.showLocalAdminCatalog()) return [];
    const q = this.normalizedQuery();
    const registry = this.portalApi.healthSnapshot();
    const groups = [
      {id:'platform', tr:'Platform', en:'Platform', names:['NextLife','NextDesign','NextSupport','NextNotify']},
      {id:'identity', tr:'Kimlik ve Yetki', en:'Identity & Access', names:['NextID','NextRole','NextLog']},
      {id:'participation', tr:'Organizasyon ve Katılım', en:'Organization & Participation', names:['NextOrg','NextVoice','NextVote','NextResult','NextAgora']},
      {id:'development', tr:'Proje ve Geliştirme', en:'Projects & Development', names:['NextProject','NextDeveloper','NextContribution','NextHuman']},
      {id:'data', tr:'Veri ve Yapay Zekâ', en:'Data & AI', names:['NextAI','NextShield','NextStorage','NextLedger']}
    ];
    return groups.map(group => {
      const label = this.i18n.lang() === 'tr' ? group.tr : group.en;
      const items = group.names.filter(name => !q || this.matchesQuery(name,name.toLowerCase(),'',label,q)).flatMap(name => {
        const id=name.toLowerCase();
        const module=this.catalog.findById(id);
        const running=registry?.ids.has(id) ?? false;
        const health=sidebarModuleHealth(registry?.docker?.[id],running);
        if(!health)return [];
        const status=this.i18n.lang()==='tr'
          ?(health==='running'?'Çalışıyor':health==='stopped'?'Durdu':'Durum doğrulanmadı')
          :(health==='running'?'Running':health==='stopped'?'Stopped':'Status unverified');
        const route=id==='nextshield' ? '/nextshield' : id==='nextlife' ? '/home' :
          (running && module && this.auth.hasPermission(id+'.view')) ? module.route : '/nextsetup';
        return [{id,name,health,status,route}];
      });
      return {id:group.id,label,items};
    }).filter(group => group.items.length);
  });

  private readonly localAdminIds = new Set([
    'nextlife','nextdesign','nextsupport','nextnotify','nextid','nextrole','nextlog',
    'nextorg','nextvoice','nextvote','nextresult','nextagora','nextproject','nextdeveloper',
    'nextcontribution','nexthuman','nextai','nextshield','nextstorage','nextledger'
  ]);

  readonly filteredPinnedModules = computed(() => {
    const q = this.normalizedQuery();
    const list = this.catalog.pinnedModules().filter(mod => !this.showLocalAdminCatalog() || !this.localAdminIds.has(mod.id));
    if (!q) return list;
    return list.filter((m) =>
      this.matchesQuery(m.name, m.id, m.icon, this.i18n.t(m.sectionKey), q)
    );
  });

  readonly filteredNavSections = computed(() => {
    const q = this.normalizedQuery();
    const sections = this.catalog.groupedNavSections().map(section => ({...section,
      items: section.items.filter(mod => !this.showLocalAdminCatalog() || !this.localAdminIds.has(mod.id))
    })).filter(section => section.items.length > 0);
    if (!q) return sections;
    return sections
      .map((sec) => {
        const secLabel = this.i18n.t(sec.key);
        const items = sec.items.filter((m) =>
          this.matchesQuery(m.name, m.id, m.icon, secLabel, q)
        );
        return { ...sec, items };
      })
      .filter((sec) => sec.items.length > 0);
  });

  readonly hasAnyNavMatch = computed(
    () =>
      this.showCoreHome() ||
      this.showCoreSupport() ||
      this.showCoreDesign() ||
      this.showCoreSetup() ||
      this.showNextApi() ||
      this.showNextEthics() ||
      this.localAdminGroups().length > 0 ||
      this.filteredPinnedModules().length > 0 ||
      this.filteredNavSections().length > 0
  );

  private readonly nativeMenuModules = new Set(window.location.hostname === 'nextlife.localhost' ? ['nextcode', 'nextledger'] : ['nextcode', 'nextdeveloper', 'nextledger']);

  moduleMenuHref(id: string, route: string): string {
    return this.nativeMenuModules.has(id) ? `/${id}/` : route;
  }

  navigateModuleMenu(event: MouseEvent, id: string, route: string): void {
    if (this.nativeMenuModules.has(id) || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    void this.router.navigateByUrl(route);
  }

  private matchesQuery(
    name: string,
    id: string,
    icon: string,
    section: string,
    q: string
  ): boolean {
    return (
      searchKey(name).includes(q) ||
      searchKey(id).includes(q) ||
      searchKey(icon).includes(q) ||
      searchKey(section).includes(q)
    );
  }

  readonly recentNotices: Array<{ id: string; titleKey: string; detailKey: string; timeKey: string; type: string }> = [];

  constructor() {
    this.currentPath.set(this.router.url || '/home');
    this.refreshWorkSurface();
    const updatePanelViewport = (event: MediaQueryListEvent) => this.compactPanels.set(event.matches);
    this.compactPanelMedia?.addEventListener('change', updatePanelViewport);
    inject(DestroyRef).onDestroy(() => {
      this.compactPanelMedia?.removeEventListener('change', updatePanelViewport);
      this.workspaceFocus.active.set(false);
    });
    effect(()=>{
      const focused=this.fullWorkspace();
      this.workspaceFocus.active.set(focused);
      if(focused){this.activityDrawerOpen.set(false);this.messageDrawerOpen.set(false);}
      else this.workspaceFocusNoticeDismissed.set(false);
    });
    void this.portalApi.bootstrap();
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        if(!this.isDeveloperWorkspace(e.urlAfterRedirects))this.developerWorkspaceExpanded.set(false);
        this.currentPath.set(e.urlAfterRedirects);
        this.refreshWorkSurface();
        this.theme.setMobileSidebarOpen(false);
        this.profileMenuOpen.set(false);
      });
  }

  toggleProfileMenu(event: Event): void {
    event.stopPropagation();
    this.profileMenuOpen.update((open) => !open);
  }

  closeProfileMenu(): void {
    this.profileMenuOpen.set(false);
  }

  profileInitials(): string {
    return this.auth.username().trim().split(/\s+/).map(word => word[0]).join('').slice(0, 2).toUpperCase();
  }

  signOutFromMenu(): void {
    this.profileMenuOpen.set(false);
    this.auth.signOut();
  }

  signInFromMenu(): void {
    this.profileMenuOpen.set(false);
    this.auth.signIn(this.currentPath() || '/home');
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.profileMenuOpen()) return;
    const target = event.target as HTMLElement | null;
    if (!target?.closest('.nd-profile-wrap')) {
      this.profileMenuOpen.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.profileMenuOpen()) {
      this.profileMenuOpen.set(false);
    } else if (this.toolsOpen() && this.hostRef.nativeElement.querySelector('#workspace-tools-panel')?.contains(document.activeElement)) {
      this.closeTools();
    } else if(this.humanAiOpen() && this.hostRef.nativeElement.querySelector('#nexthumanai-panel')?.contains(document.activeElement)) {
      this.closeHumanAi();
    } else if ((this.hostRef.nativeElement as HTMLElement).querySelector('#workspace-notices')?.contains(document.activeElement)) {
      this.closeInfoPanel('notifications');
    } else if ((this.hostRef.nativeElement as HTMLElement).querySelector('#workspace-messages')?.contains(document.activeElement)) {
      this.closeInfoPanel('messages');
    } else if(this.fullWorkspace()) {
      this.setFullWorkspace(false);
      requestAnimationFrame(()=>this.focusModeControl());
    }
  }

}

