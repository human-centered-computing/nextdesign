import { allowDocumentDrop, readDocumentDrop, StoredDocumentRef } from '../documents/document-reference-drag';
import { NextApprovalPage } from '../../pages/nextapproval/nextapproval.page';
import { DocumentViewerInline } from '../../pages/nextstorage/document-viewer-inline.component';
import { ApprovalToolsInline } from '../../pages/nextapproval/approval-tools-inline.component';
import { ApprovalDraftService } from '../../pages/nextapproval/approval-draft.service';
import { isModuleMenuPinned, saveModuleMenuPin } from '../services/workspace-menu-pin';
import { workspaceSloganTitle } from './workspace-slogans';
import { workspaceUsageGuide } from './workspace-usage-guide';
import { workspacePartContext, workspacePartModule, workspacePartOverview, workspacePartPath } from '../../pages/workspace-parts/workspace-parts';
import { ADMIN_MODULE_IDS, superadminModuleMenu } from './superadmin-module-menu';
import { WorkspaceDetailToggle } from '../components/workspace-detail-toggle.component';
import { WorkspaceDetailService } from '../services/workspace-detail.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { WorkspacePanelLauncher } from '../services/workspace-panel-launcher.service';
import { loadWorkspaceInboxExamples, WorkspaceInboxExample } from '../services/workspace-inbox-examples';
import { MODULE_DESIGN_ROUTE, ModuleDesignAccess } from '../../pages/module-designs/module-design-access';
import { matchR18Workspace, r18WorkspaceDesign, R18_WORKSPACE_PATTERN_COPY } from './r18-module-workspace';
import { DecisionDeskComponent } from '@platform/features/nexthumanai/decision-desk.component';
import { OnlineSupportComponent } from '@platform/features/nextsupport/online-support.component';
import { AiChatComponent } from '@platform/features/nextai/ai-chat.component';
import { ModuleIconComponent } from './module-icon.component';
import { moduleDesignCopy } from './module-design-copy';
import { NgTemplateOutlet } from '@angular/common';
import { WorkspaceFocusService } from '../services/workspace-focus.service';
import { APP_CONFIG, nextIdAccountUrl } from '@platform/core/config/app-config';
import { MESSAGE_PREVIEW, messagePreview } from '../services/message-preview';
import { WORKSPACE_CONSOLE_COPY, WORKSPACE_NAMES } from '../../pages/home/workspace.copy';
import { BrandWordmarkComponent } from '@platform/shared/ui/brand/brand-wordmark.component';
import { InfoNotePanelComponent } from '@platform/shared/ui/info-note-panel.component';
import { NextNotifyService } from '@platform/features/nextnotify/nextnotify.service';
import { NotificationDrawerComponent } from '@platform/features/nextnotify/notification-drawer.component';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Component, DestroyRef, ElementRef, HostListener, computed, effect, inject, Injector, signal, untracked, viewChild, ChangeDetectionStrategy } from '@angular/core';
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
 en:['Focus on workspace','Exit focus view','Press Esc to exit full screen'],
 tr:['Çalışma alanına odaklan','Odak görünümünden çık','Tam ekrandan çıkmak için Esc’ye bas'],
 de:['Auf den Arbeitsbereich fokussieren','Fokusansicht verlassen','Esc zum Verlassen des Vollbilds'],
 ar:['التركيز على مساحة العمل','الخروج من وضع التركيز','اضغط Esc للخروج من ملء الشاشة'],
 ku:['Li qada xebatê bisekine','Ji moda fokusê derkeve','Ji bo derketina ji dîmendera tijî Esc bitikîne'],
 es:['Centrarse en el área de trabajo','Salir del modo de concentración','Sal de pantalla completa con Esc'],
 ja:['作業領域に集中する','集中表示を終了','Esc で全画面を終了'],
 'zh-CN':['专注于工作区','退出专注视图','按 Esc 退出全屏'],
 fr:['Se concentrer sur l’espace de travail','Quitter le mode concentration','Échap pour quitter le plein écran'],
 ru:['Сосредоточиться на рабочей области','Выйти из режима фокуса','Нажмите Esc, чтобы выйти из полноэкранного режима']
};
type WorkspaceSection = { path: string; fragment?: string; permission?: string; tr: string; en: string };
const NEXTVOICE_SUBMENU: readonly WorkspaceSection[] = [
  { path:'nextvoicecenter', permission:'nextvoice.center.view', tr:'NextVoiceCenter', en:'NextVoiceCenter' },
  { path:'nextvoiceresponse', tr:'NextVoiceResponse', en:'NextVoiceResponse' },
];
const NEXTVOICE_CENTER_MENU: readonly WorkspaceSection[] = [
  {path:'nextvoicecenter/temsilci-atama', permission:'nextvoice.center.representatives', tr:'Temsilci Atama', en:'Representative Assignment'},
  {path:'nextvoicecenter/otomatik-geri-bildirim', permission:'nextvoice.center.view', tr:'Karekod Tasarımı', en:'QR Code Design'},
  {path:'nextvoicecenter/hazir-karekodlar', permission:'nextvoice.center.view', tr:'Hazır Karekodlar', en:'Ready QR Codes'},
  {path:'nextvoicecenter/bagimsiz-inceleme', permission:'nextvoice.center.independent-review', tr:'Bağımsız İnceleme', en:'Independent Review'},
  {path:'nextvoicecenter/ayarlar', permission:'nextvoice.center.view', tr:'Ayarlar', en:'Settings'},
];
const isNextVoiceSubmenu = (id?: string) => NEXTVOICE_SUBMENU.some(item => item.path === id);
const WORKSPACE_SECTIONS: Readonly<Record<string, readonly WorkspaceSection[]>> = {
  nextvoice: [...NEXTVOICE_SUBMENU,{path:'nextvoice/islevler',tr:'İşlevler',en:'Functions'}],
  nextvote: [
    { path: 'nextvote/sonuclar', permission:'nextvote.view', tr:'Anket Sonuçları', en:'Survey Results' },
    { path: 'nextvote/ek-kaynaklar', permission:'nextvote.view', tr:'Ek Kaynaklar', en:'Attachments' },
  ],
  nextproject: [
    { path: 'nextproject/uygulama', permission: 'nextproject.view', tr: 'Uygulama ve iş planı', en: 'Execution and work plan' },
    { path: 'nextproject/kanit-ve-etki', permission: 'nextproject.view', tr: 'Kanıt ve etki', en: 'Evidence and impact' },
    { path: 'nextproject/mali-yonetim', permission: 'nextproject.view', tr: 'Mali yönetim', en: 'Financial management' },
    { path: 'nextproject/fon-destegi', permission: 'nextproject.view', tr: 'Fon desteği', en: 'Funding support' },
  ],
  nextsetup: [
    { path: 'nextsetup/bilesen1', permission: 'nextlife.admin', tr: 'Kurulum envanteri', en: 'Installation inventory' },
    { path: 'nextsetup/bilesen2', permission: 'nextlife.admin', tr: 'Kurulum planı', en: 'Installation plan' },
    { path: 'nextsetup/bilesen3', permission: 'nextlife.admin', tr: 'Geri alma', en: 'Rollbacks' },
    { path: 'nextsetup/github', permission: 'nextlife.admin', tr: 'GitHub Ayarları', en: 'GitHub Settings' },
  ],
  nextapproval: [
    {path:'nextapproval',fragment:'approval-create',permission:'nextapproval.view',tr:'Yeni onay isteği',en:'New approval request'},
    {path:'nextapproval',fragment:'approval-records',permission:'nextapproval.view',tr:'Onay kayıtları',en:'Approval records'},
    {path:'nextapproval',fragment:'approval-signing-setup',permission:'nextapproval.view',tr:'Kart tanımlama',en:'Card setup'},
    {path:'nextapproval',fragment:'approval-institution-seal',permission:'nextorg.update',tr:'Kurum mührü',en:'Institution seal'},
  ],
  nextdesign: [
    { path: 'nextdesign', fragment: 'preview-title', permission: 'nextdesign.view', tr: 'Yerleşim ve önizleme', en: 'Layout and preview' },
    { path: 'nextdesign', fragment: 'design-assistant-title', permission: 'nextdesign.view', tr: 'Tasarım asistanı', en: 'Design assistant' },
    { path: 'nextdesign', fragment: 'personal-settings-title', permission: 'nextdesign.view', tr: 'Kişisel ayarlar', en: 'Personal settings' },
  ],
  nextai: [
    { path: 'nextai', fragment: 'nextai-connection-settings', permission: 'nextai.view', tr: 'Bağlantı ayarları', en: 'Connection settings' },
  ],
  nextsupport: [
    { path: 'nextsupport/github', permission: 'nextsupport.view', tr: 'GitHub yardımı', en: 'GitHub help' },
  ],
  nextagora: [
    { path: 'nextagora/contribute', permission: 'nextagora.view', tr: 'Tartışmaya katıl', en: 'Join the discussion' },
    { path: 'nextagora/discussions/human-centered-transformation-ai-software-development', permission: 'nextagora.view', tr: 'Araştırma tartışması', en: 'Research discussion' },
  ],
  nextethics: [
    { path: 'nextethics', fragment: 'ethics-decision-heading', tr: 'Karar Masası', en: 'Decision Desk' },
    { path: 'nextethics', fragment: 'ethics-rules-heading', tr: 'Kural Dizini', en: 'Rule Directory' },
    { path: 'nextethics', fragment: 'ethics-versions-heading', tr: 'Sürümler', en: 'Versions' },
    { path: 'nextethics', fragment: 'ethics-proposal-heading', tr: 'Kural Önerileri', en: 'Rule Proposals' },
    { path: 'nextethics', fragment: 'analysis-policy-heading', tr: 'Analiz Onayı', en: 'Analysis Approval' },
    { path: 'nextethics', fragment: 'ethics-controls-heading', permission: 'nextethics.view', tr: 'Teknik Kontroller', en: 'Technical Controls' },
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
    AiChatComponent, OnlineSupportComponent, DecisionDeskComponent,
    WorkspaceDetailToggle,
    InfoNotePanelComponent,
    ApprovalToolsInline,
    DocumentViewerInline,
    NextApprovalPage
  ],
  templateUrl: './shell.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './shell.component.scss'
})
export class ShellComponent {
  readonly approvalDraft=inject(ApprovalDraftService);
  readonly canRequestSignature=computed(()=>this.auth.hasPermission('nextapproval.view')&&this.auth.hasPermission('nextapproval.create'));
  readonly canOpenSigningQueue=computed(()=>this.auth.hasPermission('nextapproval.view')&&this.auth.hasPermission('nextapproval.update'));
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
  readonly workspaceMenuMatch = { paths: 'exact', queryParams: 'ignored', matrixParams: 'ignored', fragment: 'exact' } as const;
  readonly workspaceHomeRoute = window.location.hostname === 'nextlife.localhost' ? '/nextlife' : '/home';
  readonly showWorkspaceToolsButton = computed(() =>
    ['/home', '/nextlife'].includes(this.currentPath().split(/[?#]/, 1)[0].replace(/\/+$/, '')));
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
      id !== 'tools' && !this.fullWorkspace() && (id === 'humanAi' ? this.canOpenHumanAi() && this.humanAiOpen()
      : id === 'notifications' ? !this.fullWorkspace() && this.activityDrawerOpen()
      : this.canReadMessages() && this.messageDrawerOpen()));
    return this.compactPanels() && available.length
      ? [available.find(id => id === this.preferredPanel()) ?? available[0]] : available;
  });

  panelVisible(id: NdWorkspacePanelId): boolean {
    if (id === 'tools') return this.auth.authenticated() && this.toolsOpen();
    if (this.fullWorkspace()) {
      if (id === 'notifications') return this.auth.authenticated() && this.activityDrawerOpen();
      if (id === 'messages') return this.canReadMessages() && this.messageDrawerOpen();
      if (id === 'humanAi') return this.canOpenHumanAi() && this.humanAiOpen();
    }
    return this.shownPanels().includes(id);
  }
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

  readonly humanAiOpen = signal(false);
  readonly humanAiActivated = signal(false);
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
  readonly localModuleDesignAvailable = () => window.location.hostname === 'nextlife.localhost';
  readonly workspaceToolsLabel = computed(() => ({
    tr: 'Araçlar', en: 'Tools', de: 'Werkzeuge', ar: 'الأدوات', ku: 'Amûr', es: 'Herramientas',
    ja: 'ツール', 'zh-CN': '工具', fr: 'Outils', ru: 'Инструменты'
  })[this.i18n.lang()] ?? 'Tools');
  readonly toolsOpen = signal(false);
  readonly supportToolsOpen = signal(false);
  readonly supportToolsModule = signal<string | null>(null);
  openSupportTools(dialog: HTMLDialogElement, moduleId?: string): void {
    if (!this.auth.hasPermission('nextsupport.view') || dialog.open) return;
    this.supportToolsModule.set(moduleId ?? this.documentationModuleId() ?? 'nextlife');
    this.supportToolsOpen.set(true);
    dialog.showModal();
  }
  readonly documentViewerOpen=signal(false);
  readonly signingQueueOpen=signal(false);

  readonly documentViewerDrop=signal<StoredDocumentRef|null>(null);
  readonly allowDocumentDrop=allowDocumentDrop;
  openDocumentViewer(ref:StoredDocumentRef|null=null):void{
    this.supportToolsOpen.set(false);
    this.documentViewerDrop.set(ref);
    this.signingQueueOpen.set(false);this.documentViewerOpen.set(true);
  }
  dropDocumentToViewer(event:DragEvent):void{
    if(!this.auth.hasPermission('nextstorage.view'))return;
    const ref=readDocumentDrop(event);
    if(ref)this.openDocumentViewer(ref);
  }
  openSigningQueue():void{this.supportToolsOpen.set(false);this.documentViewerOpen.set(false);this.signingQueueOpen.set(true);}
  showApprovalDetails():void{this.signingQueueOpen.set(false);this.toolsOpen.set(false);}
  closeDocumentViewer():void{
    this.documentViewerOpen.set(false);
    this.documentViewerDrop.set(null);
    (this.hostRef.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('#tools-document-viewer')?.focus();
  }
  private toolsTrigger: HTMLElement | null = null;

  toggleTools(event?: Event): void {
    if (!this.auth.authenticated()) return;
    if (this.panelVisible('tools')) {
      this.closeTools();
      return;
    }
    this.toolsTrigger = event?.currentTarget instanceof HTMLElement ? event.currentTarget : null;
    this.theme.setMobileSidebarOpen(false);
    this.toolsOpen.set(true);
    requestAnimationFrame(() => (this.hostRef.nativeElement as HTMLElement).querySelector<HTMLElement>('#workspace-tools-heading')?.focus());
  }

  closeTools(): void {
    this.toolsOpen.set(false);
    this.supportToolsOpen.set(false);
    this.documentViewerOpen.set(false);
    this.signingQueueOpen.set(false);
    requestAnimationFrame(() => {
      const trigger = this.toolsTrigger;
      if (trigger?.isConnected && trigger.getClientRects().length) trigger.focus();
      else this.focusWorkspacePanelToggle('#workspace-tools-top-toggle');
    });
  }

  readonly humanAiContextLabel = computed(() => this.i18n.lang() === 'tr' ? 'Bağlam' : 'Context');
  readonly localDecisionDesk = typeof location !== 'undefined' && location.hostname === 'nextlife.localhost';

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
  readonly warmWorkSurface = computed(() => (this.sharedWorkSurface() || !!this.workspaceSlogan())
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
  private browserFullscreenRequested = false;
  @HostListener('document:fullscreenchange')
  onWorkspaceFullscreenChange(): void {
    if (!this.browserFullscreenRequested) return;
    if (document.fullscreenElement === document.documentElement) {
      this.setFullWorkspace(true);
    } else if (!document.fullscreenElement) {
      this.browserFullscreenRequested = false;
      this.setFullWorkspace(false);
      requestAnimationFrame(() => this.focusModeControl());
    }
  }
  toggleFullWorkspace(): void {
    this.theme.setMobileSidebarOpen(false);
    this.profileMenuOpen.set(false);
    if (this.browserFullscreenRequested && document.fullscreenElement === document.documentElement) {
      void document.exitFullscreen().catch(() => undefined);
      return;
    }
    if (document.fullscreenEnabled && typeof document.documentElement.requestFullscreen === 'function'
        && !document.fullscreenElement) {
      this.browserFullscreenRequested = true;
      this.setFullWorkspace(true);
      void document.documentElement.requestFullscreen().then(() => {
        requestAnimationFrame(() => this.focusModeControl());
      }).catch(() => {
        this.browserFullscreenRequested = false; // Browser declined; keep a page-only focus fallback.
        requestAnimationFrame(() => this.focusModeControl());
      });
      return;
    }
    this.setFullWorkspace(!this.fullWorkspace());
    requestAnimationFrame(() => this.focusModeControl());
  }

  private focusModeControl():void {
    const controls=(this.hostRef.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>('.nd-workspace-size__action');
    Array.from(controls).find(button=>button.getClientRects().length>0)?.focus();
  }
  readonly canReadMessages = computed(() => this.auth.authenticated() && this.auth.hasPermission('nextmessage.view'));
  readonly messageCopy = computed(() => WORKSPACE_CONSOLE_COPY[this.i18n.lang()] ?? WORKSPACE_CONSOLE_COPY.en);
  readonly inboxExampleMode = computed(() => {
    if (typeof location === 'undefined' || location.hostname !== 'nextlife.localhost' || !this.auth.authenticated()) return false;
    return new URLSearchParams(this.currentPath().split('?', 2)[1]?.split('#', 1)[0] ?? '').get('ornek-kutu') === '1';
  });
  readonly inboxExamples = signal<WorkspaceInboxExample[]>([]);
  readonly inboxExampleError = signal(false);
  readonly exampleNotification = computed(() => this.inboxExampleMode() ? this.inboxExamples().find(x => x.id === 'notification') : undefined);
  readonly exampleMessage = computed(() => this.inboxExampleMode() ? this.inboxExamples().find(x => x.id === 'message') : undefined);
  readonly notificationBadgeCount = computed(() => this.inboxExampleMode() ? (this.exampleNotification() ? 1 : null) : this.notify.unread());
  readonly sampleMessageMode = computed(() => {
    const [path, query] = this.currentPath().split(/[?#]/, 2);
    return path === '/home' && this.canReadMessages() ? messagePreview(new URLSearchParams(query)) : null;
  });
  readonly sampleMessageCopy = computed(() => MESSAGE_PREVIEW[this.i18n.lang()] ?? MESSAGE_PREVIEW.en);
  readonly messageDrawerOpen = signal(false);

  private readonly infoPanelTriggers: Partial<Record<'notifications' | 'messages', HTMLElement>> = {};

  openMessages(event?: Event): void {
    if (!this.canReadMessages()) return;
    this.toggleInfoPanel('messages', event);
  }

  openNotifications(event?: Event): void {
    if (!this.auth.authenticated()) return;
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
    const parts = workspacePartContext(this.currentPath());
    if (parts && !this.catalog.findById(parts.id)) return { id: parts.id, name: parts.name, route: '/' + parts.id, icon: 'NM', sectionKey: 'app.tagline' };
    if (!seg || seg === 'home' || seg === 'nextlife') return { id: 'nextlife', name: 'NextLife', route: window.location.hostname === 'nextlife.localhost' ? '/nextlife' : '/home', icon: 'NL', sectionKey: 'app.tagline' };
    return this.catalog.findById(seg) ?? (seg === 'nextdesign'
      ? { id: 'nextdesign', name: 'NextDesign', route: '/nextdesign', icon: 'ND', sectionKey: 'nav.section.analysis' }
      : (() => {
          const preview = this.canOpenModuleDesigns() && workspacePartModule(seg);
          return preview ? { id: preview.id, name: preview.name, route: '/' + preview.id, icon: 'NM', sectionKey: 'app.tagline' } : null;
        })());
  });

  readonly r18Layout = computed(() => {
    if (this.fullWorkspace() || window.location.hostname !== 'nextlife.localhost') return undefined;
    const pathname = this.currentPath();
    if (pathname.split(/[?#]/, 1)[0].startsWith(MODULE_DESIGN_ROUTE)) return undefined;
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
      preview: '/assets/nextdesign/r18-workspaces/index.html#' + encodeURIComponent(design.name),
    };
  });

  readonly workspacePartContext = computed(() => workspacePartContext(this.currentPath()));
  readonly workspacePartAppRoute = computed(() => {
    const id = this.workspacePartContext()?.id;
    return id ? this.superadminGroups().flatMap(group => group.items)
      .find(item => item.id === id && !item.preview && !item.pilot)?.route : undefined;
  });
  readonly workspaceDesignModule = computed(() => {
    const designPath = this.currentPath().split(/[?#]/, 1)[0];
    const id = designPath.startsWith(MODULE_DESIGN_ROUTE + '/') && this.canOpenModuleDesigns()
      ? designPath.slice(MODULE_DESIGN_ROUTE.length + 1).split('/')[0] : undefined;
    return workspacePartModule(id);
  });

  readonly nextVoiceMenuActive = computed(() => {
    const segment=this.currentPath().split(/[?#]/,1)[0].split('/')[1]?.split(';',1)[0];
    return segment==='nextvoice'||isNextVoiceSubmenu(segment);
  });

  readonly nextProjectMenuActive = computed(() => /^\/nextproject(?:[/?#;]|$)/.test(this.currentPath()));
  readonly nextProjectMenuQuery = computed(() => {
    if (!this.nextProjectMenuActive()) return undefined;
    const query = this.currentPath().split('#', 1)[0].split('?', 2)[1];
    const project = new URLSearchParams(query).get('project');
    return project && /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(project) ? { project } : undefined;
  });

  readonly workspaceOverview = computed(() => {
    if (this.currentPath().split(/[?#]/, 1)[0] === '/nextethics') {
      return { route:'/nextethics', native:false, href:'/nextethics' };
    }
    const part = this.workspacePartContext();
    const module = this.activeModule();
    const designModule = this.workspaceDesignModule();
    if (this.nextVoiceMenuActive()) {
      return { route:'/nextvoice', native:false, href:'/nextvoice' };
    }
    if (this.nextProjectMenuActive()) {
      const project = this.nextProjectMenuQuery()?.project;
      const href = project ? '/nextproject?project=' + encodeURIComponent(project) : '/nextproject';
      return { route: href, native: false, href };
    }
    const id = part?.id ?? designModule?.id ?? module?.id;
    const designAppRoute = designModule ? this.superadminGroups().flatMap(group => group.items)
      .find(item => item.id === designModule.id && !item.preview && !item.pilot)?.route : undefined;
    const route = part ? this.workspacePartAppRoute() ?? '/' + part.id
      : designModule ? designAppRoute ?? '/' + designModule.id : module?.route;
    if (!id || !route) return null;
    const native = this.nativeMenuModules.has(id) && route !== workspacePartOverview(id);
    return { route, native, href: native ? this.moduleMenuHref(id, route) : route };
  });

  readonly workspaceOverviewActive = computed(() => {
    const overview = this.workspaceOverview();
    return !!overview && this.currentPath().split(/[?#]/, 1)[0].replace(/\/+$/, '') === overview.href.split(/[?#]/, 1)[0].replace(/\/+$/, '')
      && !this.currentPath().includes('#');
  });

  openWorkspaceOverview(event: MouseEvent, route: string, native: boolean): void {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    // Keep native applications as ordinary links, but don't treat a design-only path as a native app.
    if (native) return;
    event.preventDefault();
    if (this.currentPath() === route) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return;
    }
    void this.router.navigateByUrl(route);
  }

  readonly moduleUsageGuide = computed(() => {
    if (!this.auth.authenticated()) return undefined;
    const lang = this.i18n.lang() === 'tr' ? 'tr' : 'en';
    const path = this.currentPath().split(/[?#]/, 1)[0].replace(/\/+$/, '');
    if (path.startsWith(MODULE_DESIGN_ROUTE) || ['/home/403', '/home/500'].includes(path)) return undefined;
    const part = this.workspacePartContext();
    if (part) return this.canOpenModuleDesigns() ? workspaceUsageGuide(part.id, lang, true) : undefined;
    const shell = this.router.routerState?.snapshot.root.children.find(route => route.component === ShellComponent);
    const route = shell?.firstChild;
    const configured = route?.routeConfig?.path;
    if (!configured || configured.includes('*')) return undefined;
    const permission: unknown = route?.data['permission'];
    if (permission != null && (typeof permission !== 'string' || !this.auth.hasPermission(permission))) return undefined;
    const id = configured === 'home' ? 'nextlife' : configured.split('/')[0];
    return workspaceUsageGuide(id, lang, false);
  });
  readonly workspaceSlogan = computed(() => {
    const language = this.i18n.lang() === 'tr' ? 'tr' : 'en';
    const path = this.currentPath().split(/[?#]/, 1)[0];
    const inDesignLibrary = path === MODULE_DESIGN_ROUTE || path.startsWith(MODULE_DESIGN_ROUTE + '/');
    const id = this.moduleUsageGuide()?.id ?? (
      inDesignLibrary && this.auth.authenticated() && this.canOpenModuleDesigns() ? 'nextdesign' : undefined
    );
    const title = id && workspaceSloganTitle(id, language);
    if (title) return { title, language };
    return undefined;
  });
  private readonly workspaceHeader = viewChild<ElementRef<HTMLElement>>('workspaceHeader');
  private readonly menuPinOverrides = signal<Record<string, boolean>>({});
  readonly pinnedMenuBlockSize = signal(0);
  readonly workspaceMenuModule = computed(() => {
    if (this.showWorkspaceToolsButton()) return 'nextlife';
    if (this.nextVoiceMenuActive()) return 'nextvoice';
    return this.workspacePartContext()?.id ?? this.workspaceDesignModule()?.id ?? this.activeModule()?.id ??
      (this.currentPath().split(/[/?#]/).filter(Boolean)[0] || 'nextlife');
  });
  private get menuPinStorage(): Storage | undefined {
    try { return window.sessionStorage; } catch { return undefined; }
  }
  readonly workspaceMenuPinned = computed(() => {
    const moduleId = this.workspaceMenuModule();
    return this.menuPinOverrides()[moduleId] ?? isModuleMenuPinned(this.menuPinStorage, moduleId);
  });
  readonly menuPinLabel = computed(() => this.i18n.lang() === 'tr'
    ? (this.workspaceMenuPinned() ? 'Serbest bırak' : 'Sabitle')
    : (this.workspaceMenuPinned() ? 'Unpin' : 'Pin'));
  toggleWorkspaceMenuPin(): void {
    const moduleId = this.workspaceMenuModule();
    const pinned = !this.workspaceMenuPinned();
    this.menuPinOverrides.update(old => ({...old, [moduleId]: pinned}));
    saveModuleMenuPin(this.menuPinStorage, moduleId, pinned);
  }

  readonly nextDesignWorkspace = computed(() =>
    this.currentPath().split(/[?#]/, 1)[0].replace(/\/+$/, '') === '/nextdesign');
  readonly workspaceDetail=inject(WorkspaceDetailService);
  private readonly nextVoiceIndependentReviewPilot = inject(APP_CONFIG).features?.nextVoiceIndependentReviewPilot === true;
  readonly workspaceDetailTarget = computed(() => {
    if (this.nextDesignWorkspace()) return 'nextdesign-surface';
    const path = this.currentPath().split(/[?#]/, 1)[0].replace(/\/+$/, '');
    if(path==='/nextvoice')return 'nextvoice-surface';
    if(path==='/nextvoice/islevler')return 'nextvoice-function-surface';
    if (path === '/nextsetup' || path.startsWith('/nextsetup/bilesen')) return 'nextsetup-surface';
    return path.startsWith(MODULE_DESIGN_ROUTE + '/') ? 'module-design-detail' : 'nd-main-content';
  });

  readonly workspaceHelp = computed(() => {
    if (!this.auth.authenticated()) return null;
    const module = this.workspacePartContext() ?? this.workspaceDesignModule() ?? this.activeModule();
    if (!module) return null;
    const language = this.i18n.lang() === 'tr' ? 'tr' : 'en';
    const copy = moduleDesignCopy(module.id, language);
    return { id: module.id, language, name: module.name, purpose: copy?.[1], boundary: copy?.[2] };
  });

  readonly workspaceTrainingAvailable = computed(() =>
    (this.router.config?.find(route => route.component === ShellComponent)?.children ?? [])
      .some(route => route.path === 'nextteach/:lessonModuleId'));

  scrollWorkspaceSection(event: MouseEvent, route: string, fragment?: string): void {
    if (!fragment || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    // RouterLink ignores an already-active URL; keep the section link repeatable.
    if (this.currentPath().split(/[?#]/, 1)[0].replace(/\/+$/, '') !== route) return;
    const target = (this.hostRef.nativeElement as HTMLElement).querySelector<HTMLElement>('#' + fragment);
    if (!target) return;
    requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
  }

  readonly workspaceSections = computed(() => {
    const module = this.activeModule();
    const ethics = this.currentPath().split(/[?#]/, 1)[0].replace(/\/+$/, '') === '/nextethics';
    const voice=this.nextVoiceMenuActive();
    const project = this.nextProjectMenuActive();
    if ((!module && !ethics && !voice && !project) || !this.auth.authenticated()
        || (!voice && !project && this.workspacePartContext() && !this.workspacePartAppRoute())) return [];
    const lang = this.i18n.lang() === 'tr' ? 'tr' : 'en';
    const configured = this.router.config?.find(route => route.component === ShellComponent)?.children ?? [];
    const moduleId = voice ? 'nextvoice' : ethics ? 'nextethics' : project ? 'nextproject' : (module?.id ?? '');
    const sections = WORKSPACE_SECTIONS[moduleId] ?? [];
    const centerMenu = voice && this.auth.hasPermission('nextvoice.center.view') ? NEXTVOICE_CENTER_MENU : [];
    return [...sections, ...centerMenu]
      .filter(item => item.path !== 'nextvoicecenter/bagimsiz-inceleme' || this.nextVoiceIndependentReviewPilot)
      .filter(item => configured.some(route => route.path === item.path) && (!item.permission || this.auth.hasPermission(item.permission)))
      .map(item => ({ route: '/' + item.path, fragment: item.fragment, label: item[lang], queryParams: project ? this.nextProjectMenuQuery() : undefined }));
  });
  readonly workspacePartLinks = computed(() => {
    if (!this.canOpenModuleDesigns() || this.showWorkspaceToolsButton() || this.nextVoiceMenuActive() || this.nextProjectMenuActive() || /^\/nextvote(?:[/?#;]|$)/.test(this.currentPath()) ||
      this.currentPath().split(/[?#]/, 1)[0].replace(/\/+$/, '') === '/nextethics') return [];
    const insideLibrary = this.currentPath().split(/[?#]/, 1)[0].startsWith(MODULE_DESIGN_ROUTE);
    const selected = this.workspacePartContext() ?? this.workspaceDesignModule();
    const module = selected ?? (insideLibrary ? undefined : workspacePartModule(this.activeModule()?.id));
    if (!module) return [];
    const lang = this.i18n.lang() === 'tr' ? 'tr' : 'en';
    const active = new Set(this.workspaceSections().map(item => item.label));
    return module.parts.filter(part => !active.has(part[lang])).map(part => ({
      route: workspacePartPath(module.id, part.id),
      label: part[lang],
    }));
  });

  readonly footerModuleId = computed(() => {
    const segment = this.currentPath().split(/[?#]/, 1)[0].split('/')[1]?.split(';', 1)[0];
    return this.workspacePartContext()?.id ?? this.workspaceDesignModule()?.id ?? this.activeModule()?.id ?? (segment === 'nextdesign' ? segment : null);
  });

  readonly documentationModuleId = computed(() => {
    const [path, query = ''] = this.currentPath().split('?');
    const segments = path.split('/').filter(Boolean).map(part => part.split(';', 1)[0]);
    if (segments[0] === 'nextsupport') {
      const selected = segments[1] ?? new URLSearchParams(query).get('module');
      if (selected) return selected === 'nextlife' || this.catalog.findById(selected) || workspacePartModule(selected) ? selected : null;
    }
    if (segments[0] === 'nextteach') {
      const selected = segments[1];
      if (selected && (this.catalog.findById(selected) || workspacePartModule(selected))) return selected;
    }
    return this.footerModuleId();
  });
  readonly documentationUrl = computed(() => {
    const id = this.documentationModuleId();
    const origin = window.location.hostname === 'nextlife.localhost' ? '' : 'https://nextlife.harran.edu.tr';
    return origin + '/nextsupport' + (id ? '/' + encodeURIComponent(id) : '');
  });
  readonly onlineSupportUrl = computed(() => {
    const id = this.documentationModuleId();
    const origin = window.location.hostname === 'nextlife.localhost' ? '' : 'https://nextlife.harran.edu.tr';
    return origin + '/nextsupport?help=new' + (id ? '&module=' + encodeURIComponent(id) : '');
  });

  readonly normalizedQuery = computed(() => searchKey(this.sidebarQuery()));

  readonly showCoreHome = computed(() => {
    const q = this.normalizedQuery();
    if (!q) return true;
    return (
      'home'.includes(q) || 'nextlife'.includes(q) ||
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

  private readonly designDirectoryInjector = inject(Injector);
  readonly moduleDesignRoute = MODULE_DESIGN_ROUTE;
  readonly moduleDesignMenuLabel = computed(() => this.i18n.lang() === 'tr' ? 'Modül tasarımları (66)' : 'Module designs (66)');
  readonly canOpenModuleDesigns = computed(() => window.location.hostname === 'nextlife.localhost' &&
    this.auth.authenticated() && this.designDirectoryInjector.get(ModuleDesignAccess).allowed());
  readonly showModuleDesigns = computed(() => this.canOpenModuleDesigns() &&
    (!this.normalizedQuery() || this.matchesQuery(this.moduleDesignMenuLabel(), 'designs', 'ND', 'NextDesign', this.normalizedQuery())));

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

  readonly dockerModuleStates = computed(() => this.portalApi.healthSnapshot()?.verifiedDocker);

  readonly superadminGroups = computed(() => {
    if (!this.canOpenModuleDesigns()) return [];
    const turkish = this.i18n.lang() === 'tr';
    const q = this.normalizedQuery();
    const registry = this.portalApi.healthSnapshot();
    const working = new Map<string, string>();
    const dockUnavailable = (id: string) => ['stopped', 'not-installed'].includes(registry?.docker?.[id] ?? '');
    for (const item of this.catalog.navModules()) {
      if (!dockUnavailable(item.id)) working.set(item.id,
        this.nativeMenuModules.has(item.id) ? '/' + item.id + '/' : item.route);
    }
    for (const group of this.localAdminGroups()) {
      for (const item of group.items) {
        if (item.health === 'running' && item.route !== '/nextsetup' && !dockUnavailable(item.id)) {
          working.set(item.id, working.get(item.id) ?? item.route);
        }
      }
    }
    working.set('nextlife', '/nextlife');
    if (window.location.hostname === 'nextlife.localhost') {
      working.set('nextlifecoin', '/nextlifecoin');
      working.set('nextteach', '/nextteach');
    }
    if (this.showLocalAdminCatalog()) {
      working.set('nextapi', '/nextapi');
      working.set('nextsetup', '/nextsetup');
    }
    if (this.showLocalAdminCatalog() || this.auth.hasPermission('nextethics.view')) working.set('nextethics', '/nextethics');
    if (this.catalog.confirmedActiveModules().has('nextdesign') && this.auth.hasPermission('nextdesign.view') &&
      !dockUnavailable('nextdesign')) working.set('nextdesign', '/nextdesign');
    const pilots = new Set(['nexthuman','nextledger'].filter(id =>
      (registry?.pilots?.[id as 'nexthuman'|'nextledger'] ?? 0) > 0 && !working.has(id)));
    return superadminModuleMenu(turkish, (id, name, group) => this.matchesSidebarModule(q, id, name, '', group),
      id => working.get(id))
      .map(group => ({...group, items: group.items.map(item => ({...item, pilot: pilots.has(item.id)}))}));
  });

  readonly localAdminGroups = computed(() => {
    if (!this.showLocalAdminCatalog()) return [];
    const q = this.canOpenModuleDesigns() ? '' : this.normalizedQuery();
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
      const items = group.names.filter(name => this.matchesSidebarModule(q, name.toLowerCase(), name, '', label)).flatMap(name => {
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

  // Home and NextVoice subsections have dedicated entry points; keep full catalog lookups.
  private withoutSidebarSubsections<T extends { items: { id: string }[] }>(groups: T[]): T[] {
    return groups.map(group => ({...group, items:group.items.filter(item => item.id !== 'nextlife' && !isNextVoiceSubmenu(item.id))}))
      .filter(group => group.items.length > 0);
  }

  readonly superadminSidebarGroups = computed(() => this.withoutSidebarSubsections(this.superadminGroups()));
  readonly localAdminSidebarGroups = computed(() => this.withoutSidebarSubsections(this.localAdminGroups()));

  private readonly localAdminIds = new Set([
    'nextlife','nextdesign','nextsupport','nextnotify','nextid','nextrole','nextlog',
    'nextorg','nextvoice','nextvote','nextresult','nextagora','nextproject','nextdeveloper',
    'nextcontribution','nexthuman','nextai','nextshield','nextstorage','nextledger'
  ]);

  readonly filteredPinnedModules = computed(() => {
    const q = this.normalizedQuery();
    const list = this.catalog.pinnedModules().filter(mod => mod.id !== 'nextlife' && !isNextVoiceSubmenu(mod.id) && (this.canOpenModuleDesigns() ? !ADMIN_MODULE_IDS.has(mod.id) : !this.showLocalAdminCatalog() || !this.localAdminIds.has(mod.id)));
    if (!q) return list;
    return list.filter((m) =>
      this.matchesSidebarModule(q, m.id, m.name, m.icon, this.i18n.t(m.sectionKey))
    );
  });

  readonly filteredNavSections = computed(() => {
    const q = this.normalizedQuery();
    const sections = this.catalog.groupedNavSections().map(section => ({...section,
      items: section.items.filter(mod => mod.id !== 'nextlife' && !isNextVoiceSubmenu(mod.id) && (this.canOpenModuleDesigns() ? !ADMIN_MODULE_IDS.has(mod.id) : !this.showLocalAdminCatalog() || !this.localAdminIds.has(mod.id)))
    })).filter(section => section.items.length > 0);
    if (!q) return sections;
    return sections
      .map((sec) => {
        const secLabel = this.i18n.t(sec.key);
        const items = sec.items.filter((m) =>
          this.matchesSidebarModule(q, m.id, m.name, m.icon, secLabel)
        );
        return { ...sec, items };
      })
      .filter((sec) => sec.items.length > 0);
  });

  readonly inNextVoiceSubmenu = computed(() => isNextVoiceSubmenu(this.activeModule()?.id));
  matchesSidebarModule(q: string, id: string, name: string, icon: string, group: string): boolean {
    return !q || this.matchesQuery(name, id, icon, group, q) || (id === 'nextvoice' &&
      NEXTVOICE_SUBMENU.some(item => (!item.permission || this.auth.hasPermission(item.permission)) &&
        this.matchesQuery(item[this.i18n.lang() === 'tr' ? 'tr' : 'en'], item.path, '', group, q)));
  }

  readonly hasAnyNavMatch = computed(
    () =>
      this.showCoreHome() ||
      this.showCoreSupport() ||
      this.showCoreDesign() ||
      this.showModuleDesigns() ||
      this.showCoreSetup() ||
      this.showNextApi() ||
      this.showNextEthics() ||
      this.superadminSidebarGroups().length > 0 ||
      (!this.canOpenModuleDesigns() && this.localAdminSidebarGroups().length > 0) ||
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
    effect(()=>{
      if(!this.auth.authenticated()||!this.auth.hasPermission('nextstorage.view'))this.documentViewerOpen.set(false);
      if(!this.auth.authenticated()||!this.canOpenSigningQueue())this.signingQueueOpen.set(false);
      if(!this.auth.authenticated()||!this.canRequestSignature())this.approvalDraft.close();
    });
    effect(()=>{
      if(!this.approvalDraft.draft())return;
      untracked(()=>{
        if(!this.auth.authenticated()||!this.canRequestSignature())return;
        this.supportToolsOpen.set(false);
        this.documentViewerOpen.set(false);
        this.signingQueueOpen.set(false);
        this.toolsOpen.set(true);
      });
    });
    this.currentPath.set(this.router.url || '/home');
    this.refreshWorkSurface();
    effect(onCleanup => {
      const header = this.workspaceHeader()?.nativeElement;
      if (!header || !this.workspaceMenuPinned()) {
        this.pinnedMenuBlockSize.set(0);
        return;
      }
      const measure = () => this.pinnedMenuBlockSize.set(header.offsetHeight);
      measure();
      if (typeof ResizeObserver === 'undefined') return;
      const observer = new ResizeObserver(measure);
      observer.observe(header);
      onCleanup(() => observer.disconnect());
    });
    const updatePanelViewport = (event: MediaQueryListEvent) => this.compactPanels.set(event.matches);
    this.compactPanelMedia?.addEventListener('change', updatePanelViewport);
    inject(DestroyRef).onDestroy(() => {
      this.compactPanelMedia?.removeEventListener('change', updatePanelViewport);
      this.workspaceFocus.active.set(false);
    });
    effect(()=>{
      const focused=this.fullWorkspace();
      this.workspaceFocus.active.set(focused);
      if(focused){this.activityDrawerOpen.set(false);this.messageDrawerOpen.set(false);this.humanAiOpen.set(false);}
      else this.workspaceFocusNoticeDismissed.set(false);
    });
    effect((onCleanup) => {
      if (!this.inboxExampleMode()) return;
      let cancelled = false;
      onCleanup(() => { cancelled = true; });
      this.inboxExampleError.set(false);
      void loadWorkspaceInboxExamples()
        .then(rows => { if (!cancelled) this.inboxExamples.set(rows); })
        .catch(() => { if (!cancelled) this.inboxExampleError.set(true); });
    });
    inject(WorkspacePanelLauncher).opened.pipe(takeUntilDestroyed()).subscribe(({panel, event}) => {
      if (!this.auth.authenticated() || this.fullWorkspace() || this.panelVisible(panel)) return;
      if (panel === 'humanAi') this.toggleHumanAi(event);
      else if (panel === 'notifications') this.openNotifications(event);
      else this.openMessages(event);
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
      if (this.browserFullscreenRequested && document.fullscreenElement === document.documentElement) {
        void document.exitFullscreen().catch(() => undefined);
      } else {
        this.setFullWorkspace(false);
        requestAnimationFrame(()=>this.focusModeControl());
      }
    }
  }

}

