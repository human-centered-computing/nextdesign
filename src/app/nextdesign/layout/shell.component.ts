import { nextIdAccountUrl } from '@platform/core/config/app-config';
import { MESSAGE_PREVIEW, messagePreview } from '../services/message-preview';
import { WORKSPACE_CONSOLE_COPY } from '../../pages/home/workspace.copy';
import { BrandWordmarkComponent } from '@platform/shared/ui/brand/brand-wordmark.component';
import { NextNotifyService } from '@platform/features/nextnotify/nextnotify.service';
import { NotificationDrawerComponent } from '@platform/features/nextnotify/notification-drawer.component';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Component, ElementRef, HostListener, computed, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { filter } from 'rxjs/operators';
import { APPEARANCE_LABEL, ThemeService } from '../services/theme.service';
import { I18nService } from '../services/i18n.service';
import { ModuleCatalogService } from '../services/module-catalog.service';
import { AuthSessionService } from '../services/auth-session.service';
import { NextLifePortalApiService } from '../services/nextlife-portal-api.service';
import { TranslatePipe } from '../pipes/t.pipe';
import { SlideDrawerComponent } from '../components/slide-drawer.component';

@Component({
  selector: 'nd-shell',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    FormsModule,
    TranslatePipe,
    SlideDrawerComponent,
    NotificationDrawerComponent,
    MatTooltipModule,
    BrandWordmarkComponent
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


  readonly canReadMessages = computed(() => this.auth.authenticated() && this.auth.hasPermission('nextmessage.view'));
  readonly messageCopy = computed(() => WORKSPACE_CONSOLE_COPY[this.i18n.lang()] ?? WORKSPACE_CONSOLE_COPY.en);
  readonly sampleMessageMode = computed(() => {
    const [path, query] = this.currentPath().split(/[?#]/, 2);
    return path === '/home' && this.canReadMessages() ? messagePreview(new URLSearchParams(query)) : null;
  });
  readonly sampleMessageCopy = computed(() => MESSAGE_PREVIEW[this.i18n.lang()] ?? MESSAGE_PREVIEW.en);
  readonly messageDrawerOpen = signal(false);

  openMessages(): void {
    if (!this.canReadMessages()) return;
    this.activityDrawerOpen.set(false);
    this.messageDrawerOpen.set(true);
  }

  openNotifications(): void {
    this.messageDrawerOpen.set(false);
    this.activityDrawerOpen.set(true);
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

  readonly normalizedQuery = computed(() => this.sidebarQuery().trim().toLocaleLowerCase());

  readonly showCoreHome = computed(() => {
    const q = this.normalizedQuery();
    if (!q) return true;
    return (
      'home'.includes(q) ||
      this.i18n.t('nav.home').toLocaleLowerCase().includes(q)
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
    const q = this.normalizedQuery();
    if (!q) return true;
    return this.matchesQuery('NextDesign', 'nextdesign', 'ND', 'Analiz ve Sistem', q);
  });

  readonly showNextApi = computed(() => {
    const q = this.normalizedQuery();
    const moduleId = (window as Window & { nextLifeConfig?: { moduleId?: string } }).nextLifeConfig?.moduleId;
    return window.location.hostname === 'nextlife.localhost' && !moduleId &&
      this.auth.authenticated() && this.auth.hasPermission('nextlife.admin') &&
      (!q || this.matchesQuery('NextAPI', 'nextapi', 'API', 'API catalogue', q));
  });

  readonly showCoreSetup = computed(() => {
    const q = this.normalizedQuery();
    const standaloneModule = (window as Window & { nextLifeConfig?: { moduleId?: string } }).nextLifeConfig?.moduleId;
    return !standaloneModule && this.auth.authenticated() && this.auth.hasPermission('nextlife.admin') &&
      (!q || this.matchesQuery('NextSetup', 'nextsetup', 'NS', 'Setup kurulum', q));
  });

  readonly filteredPinnedModules = computed(() => {
    const q = this.normalizedQuery();
    const list = this.catalog.pinnedModules();
    if (!q) return list;
    return list.filter((m) =>
      this.matchesQuery(m.name, m.id, m.icon, this.i18n.t(m.sectionKey), q)
    );
  });

  readonly filteredNavSections = computed(() => {
    const q = this.normalizedQuery();
    const sections = this.catalog.groupedNavSections();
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
      this.showCoreSetup() || this.showNextApi() ||
      this.filteredPinnedModules().length > 0 ||
      this.filteredNavSections().length > 0
  );

  private readonly nativeMenuModules = new Set(['nextcode', 'nextdeveloper', 'nextcontribution', 'nextledger']);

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
      name.toLocaleLowerCase().includes(q) ||
      id.toLocaleLowerCase().includes(q) ||
      icon.toLocaleLowerCase().includes(q) ||
      section.toLocaleLowerCase().includes(q)
    );
  }

  readonly recentNotices: Array<{ id: string; titleKey: string; detailKey: string; timeKey: string; type: string }> = [];

  constructor() {
    this.currentPath.set(this.router.url || '/home');
    this.refreshWorkSurface();
    void this.portalApi.bootstrap();
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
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
    }
  }

}

