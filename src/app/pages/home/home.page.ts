import { R18DesignAtlasComponent } from './r18-design-atlas.component';
import { lookupR18Design } from './r18-design-atlas.data';
import { ThemeService } from '../../nextdesign/services/theme.service';
import { MESSAGE_PREVIEW, messagePreview } from '../../nextdesign/services/message-preview';
import { toSignal } from '@angular/core/rxjs-interop';
import { firstValueFrom } from 'rxjs';
import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, effect, inject, resource, signal, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ModuleCatalogService } from '../../nextdesign/services/module-catalog.service';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { AuthSessionService } from '../../nextdesign/services/auth-session.service';
import { NextLifePortalApiService } from '../../nextdesign/services/nextlife-portal-api.service';
import { AuthService } from '@platform/core/auth/auth.service';
import { NextNotifyService } from '@platform/features/nextnotify/nextnotify.service';
import { NextVoiceService, type FeedbackSummary } from '@platform/features/nextvoice/nextvoice.service';
import { I18nService as PlatformI18nService } from '@platform/core/i18n/i18n.service';
import { TranslatePipe } from '../../nextdesign/pipes/t.pipe';

import { HOME_WORKSPACE_COPY, WORKSPACE_FOLLOW_COPY, WORKSPACE_HEALTH_OFFLINE, WORKSPACE_HEALTH_UNKNOWN, WORKSPACE_OPERATION_COPY, WORKSPACE_TODAY_COPY, WORKSPACE_DAILY_LINES, WORKSPACE_CONSOLE_COPY, WORKSPACE_LIVE_LINES, WORKSPACE_DIRECTORY_MATCHES, WORKSPACE_ENTRY_GUIDE } from './workspace.copy';

type CatalogFilter = 'active' | 'planned' | 'all';
type SearchScope = 'operations' | 'following' | 'pinned' | 'directory';
type HomeWorkspaceTab = 'modules' | 'health' | 'services';

@Component({
  selector: 'nd-home-page',
  standalone: true,
  imports: [RouterLink, FormsModule, TranslatePipe, NgTemplateOutlet, R18DesignAtlasComponent],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div class="workspace-home" [attr.data-home-layout]="design.workspaceLayout()">
    <section class="nd-card home-hero workspace-arrival" [attr.data-entry-tone]="dailyStatus().tone" aria-labelledby="workspace-entry-title">
      <div class="home-hero__body">
        <h1 class="home-hero__title workspace-day-line" id="workspace-entry-title"
          aria-live="polite" aria-atomic="true" [attr.data-tone]="dailyStatus().tone">{{ dailyStatus().text }}
          @if (sampleMessageMode()) {
            <span class="nd-unwired-module" [attr.aria-label]="sampleMessageCopy()[2]" [title]="sampleMessageCopy()[2]">NextMessage</span>
          }
        </h1>
        <div class="home-hero__actions">
          <a class="nd-btn nd-btn--primary" href="/home#workspace-tools" (click)="activeTab.set('modules')">
            {{ workspaceCopy()[2] }}
          </a>
          @if (authorizedRoutes().has('/nextnotify')) {
            <a routerLink="/nextnotify" class="nd-btn nd-btn--soft">{{ workspaceCopy()[3] }}</a>
          }
          @if (catalog.pinnedModules().length) {
            <a href="/home#workspace-pins" class="nd-btn nd-btn--soft">{{ 'home.pinnedTitle' | t }}</a>
          }
        </div>
      </div>
    </section>

    <div class="workspace-console">
    <section class="workspace-side workspace-personal nd-home-layout-work" [attr.aria-label]="consoleCopy()[5]">
    <!-- Personal work, in task order -->
    @if (!auth.authenticated()) {
      <section class="nd-card auth-gate-card" role="status">
        <div>
          <h2>{{ 'auth.signedOutTitle' | t }}</h2>
          <p class="nd-muted" style="margin-top:6px">{{ 'auth.signedOutBody' | t }}</p>
        </div>
        <a routerLink="/nextid" class="nd-btn nd-btn--primary">
          {{ 'auth.signIn' | t }} →
        </a>
      </section>
    } @else {
      @if (canReadOperations()) {
        <section class="home-section workspace-section workspace-operations" aria-labelledby="workspace-operations-title">
          <div class="section-head section-head--between">
            <h2 id="workspace-operations-title"><span class="section-index" aria-hidden="true">01</span>{{ operationCopy()[0] }}</h2>
            @if (operations.hasValue() && operations.value().total > 0) {
              <ng-container *ngTemplateOutlet="workspaceSearch; context:{scope:'operations', label:operationCopy()[0]}" />
              <a class="nd-btn nd-btn--soft nd-btn--sm" routerLink="/nextnotify" [queryParams]="operationFilters">{{ operationCopy()[5] }}</a>
            }
          </div>
          @if (operations.error()) {
            <div class="workspace-op-empty" role="status">{{ operationCopy()[3] }}
              <button type="button" class="nd-btn nd-btn--ghost nd-btn--sm" (click)="operations.reload()">{{ operationCopy()[4] }}</button>
            </div>
          } @else if (operations.isLoading() || !operations.hasValue()) {
            <p class="workspace-op-empty" role="status">{{ operationCopy()[2] }}</p>
          } @else if (operations.value().total === 0) {
            <p class="workspace-op-empty" role="status">{{ operationCopy()[1] }}</p>
          } @else {
            <ul class="workspace-op-list">
              @for (notice of filteredOperations(); track notice.id) {
                <li><span class="workspace-op-dot" aria-hidden="true"></span><strong>{{ notice.title }}</strong><small>{{ notice.source }}</small></li>
              } @empty { <li>{{ workspaceCopy()[9] }}</li> }
            </ul>
          }
        </section>
      }
    }

    <section class="home-section workspace-section workspace-following" id="workspace-following" aria-labelledby="workspace-following-title">
      <header class="section-head section-head--between">
        <h2 id="workspace-following-title"><span class="section-index" aria-hidden="true">02</span>{{ followCopy()[0] }}</h2>
        @if (canReadFollowing()) {
          <ng-container *ngTemplateOutlet="workspaceSearch; context:{scope:'following', label:followCopy()[0]}" />
          <a class="nd-btn nd-btn--soft nd-btn--sm" routerLink="/nextvoice" [queryParams]="{view:'mine'}">{{ followCopy()[1] }}</a>
        }
      </header>
      @if (!canReadFollowing()) {
        <p class="workspace-op-empty">{{ followCopy()[2] }}</p>
      } @else if (following.error()) {
        <div class="workspace-op-empty" role="status">{{ followCopy()[3] }}
          <button type="button" class="nd-btn nd-btn--ghost nd-btn--sm" (click)="following.reload()">{{ operationCopy()[4] }}</button>
        </div>
      } @else if (following.isLoading() || !following.hasValue()) {
        <p class="workspace-op-empty" role="status">{{ followCopy()[4] }}</p>
      } @else if (!following.value().length) {
        <p class="workspace-op-empty" role="status">{{ followCopy()[5] }}</p>
      } @else {
        <ul class="workspace-op-list follow-list">
          @for (record of filteredFollowing(); track record.id) {
            <li><a routerLink="/nextvoice" [queryParams]="{view:'mine', feedback:record.id}">
              <span><strong>{{ record.title }}</strong><small>{{ record.trackingNumber }}</small></span>
              <span class="nd-badge nd-badge--info">{{ followStatus(record) }}</span>
            </a></li>
          } @empty { <li>{{ workspaceCopy()[9] }}</li> }
        </ul>
      }
    </section>

    <!-- Pinned Quick Access (Clean 3-Column Strip) -->
    <section class="home-section workspace-section workspace-pinned nd-home-layout-pins" id="workspace-pins">
      <div class="section-head">
        <h2><span class="section-index" aria-hidden="true">03</span>{{ 'home.pinnedTitle' | t }}</h2>
        <span class="nd-badge nd-badge--primary">{{ catalog.pinnedModules().length }}</span>
        @if (catalog.pinnedModules().length) {
          <ng-container *ngTemplateOutlet="workspaceSearch; context:{scope:'pinned', label:('home.pinnedTitle' | t)}" />
        }
      </div>

      @if (catalog.pinnedModules().length === 0) {
        <div class="nd-card nd-muted">{{ 'home.pinnedEmpty' | t }}</div>
      } @else {
        <div class="pinned-grid">
          @for (mod of filteredPinned(); track mod.id) {
            <article class="nd-card nd-card--interactive mod-card workspace-module-card">
              <div class="card-row workspace-tile-head">
                <div class="mod-identity">
                  <span class="module-avatar module-avatar--pinned" aria-hidden="true">{{ mod.icon }}</span>
                  <div class="mod-meta">
                    <h3>{{ mod.name }}</h3>

                  </div>
                </div>
                <button
                  type="button"
                  class="pin-btn pin-btn--active"
                  (click)="catalog.togglePin(mod.id)"
                  [attr.aria-label]="('home.unpin' | t) + ' ' + mod.name"
                >
                  ★
                </button>
              </div>
              <span class="module-category">{{ category(mod) }}</span>
              <p class="mod-desc">{{ mod.descKey | t }}</p>
              <a [routerLink]="mod.route" class="nd-btn nd-btn--soft workspace-card-cta workspace-module-link" [attr.aria-label]="('home.openModule' | t) + ' ' + mod.name">
                <span>{{ 'home.openModule' | t }}</span><span aria-hidden="true">→</span>
              </a>
            </article>
          } @empty { <p class="nd-muted">{{ workspaceCopy()[9] }}</p> }
        </div>
      }
    </section>

    </section>
    <!-- Structured Workspace Panel: Modules · Service Health · Institutional Services -->
    <section class="nd-card workspace-panel workspace-section" id="workspace-tools">
      <header class="workspace-tools-title">
        <h2>{{ 'home.tab.modules' | t }}</h2>
        <ng-container *ngTemplateOutlet="workspaceSearch; context:{scope:'directory', label:consoleCopy()[0]}" />
      </header>
      <div class="workspace-head">
        <div class="nd-tabs" role="tablist" [attr.aria-label]="consoleCopy()[0]" (keydown)="moveWorkspaceTab($event)">
          <button
            type="button"
            class="nd-tab"
            role="tab" id="workspace-tab-modules" aria-controls="workspace-directory-results"
            [attr.tabindex]="activeTab() === 'modules' ? 0 : -1"
            [attr.aria-selected]="activeTab() === 'modules'"
            [class.nd-tab--active]="activeTab() === 'modules'"
            (click)="activeTab.set('modules')"
          >
            {{ 'home.tab.modules' | t }}
            <span class="tab-count">{{ directorySearching() ? filteredModules().length : catalog.modules().length }}</span>
          </button>
          <button
            type="button"
            class="nd-tab"
            role="tab" id="workspace-tab-health" aria-controls="workspace-directory-results"
            [attr.tabindex]="activeTab() === 'health' ? 0 : -1"
            [attr.aria-selected]="activeTab() === 'health'"
            [class.nd-tab--active]="activeTab() === 'health'"
            (click)="openHealth()"
          >
            {{ 'home.tab.health' | t }}
            <span class="tab-count">{{ directorySearching() ? filteredHealth().length : authorizedOnlineCount() + '/' + catalog.authorizedHealthModules().length }}</span>
          </button>
          <button
            type="button"
            class="nd-tab"
            role="tab" id="workspace-tab-services" aria-controls="workspace-directory-results"
            [attr.tabindex]="activeTab() === 'services' ? 0 : -1"
            [attr.aria-selected]="activeTab() === 'services'"
            [class.nd-tab--active]="activeTab() === 'services'"
            (click)="activeTab.set('services')"
          >
            {{ 'home.tab.services' | t }}
            <span class="tab-count">{{ directorySearching() ? filteredServices().length : catalog.serviceLinks().length }}</span>
          </button>
        </div>

        @if (activeTab() === 'modules' && !directorySearching()) {
          <div class="filter-pills" role="group" [attr.aria-label]="consoleCopy()[0]">
            <button
              type="button"
              class="filter-pill"
              [class.filter-pill--active]="filterMode() === 'active'"
              (click)="filterMode.set('active')"
            >
              {{ 'home.filter.active' | t }} ({{ catalog.activeCount() }})
            </button>
            <button
              type="button"
              class="filter-pill"
              [class.filter-pill--active]="filterMode() === 'planned'"
              (click)="filterMode.set('planned')"
            >
              {{ 'home.filter.planned' | t }} ({{ catalog.plannedCount() }})
            </button>
            <button
              type="button"
              class="filter-pill"
              [class.filter-pill--active]="filterMode() === 'all'"
              (click)="filterMode.set('all')"
            >
              {{ 'home.filter.all' | t }} ({{ catalog.modules().length }})
            </button>
          </div>
        } @else if (activeTab() === 'health') {
          <div class="health-controls">
            <label class="poll-toggle">
              <input
                type="checkbox"
                [ngModel]="healthAuto()"
                (ngModelChange)="healthAuto.set($event)"
              />
              <span>{{ 'home.autoPoll' | t }}</span>
            </label>
            <button
              type="button"
              class="nd-btn nd-btn--secondary nd-btn--sm"
              (click)="refreshHealth()"
            >
              ↻ {{ 'home.registryRefresh' | t }}
            </button>
            <span class="nd-mono nd-muted" style="font-size:11.5px">{{ checkedAt() }}</span>
          </div>
        }
      </div>

      <p class="workspace-visually-hidden" role="status" aria-atomic="true" id="workspace-directory-status">{{ directoryMatchStatus() }}</p>
      <div id="workspace-directory-results" role="tabpanel" [attr.aria-labelledby]="'workspace-tab-' + activeTab()">
      @if (activeTab() === 'modules') {
        <div class="card-grid nd-home-layout-cards">
          @for (mod of filteredModules(); track mod.id) {
            <article class="nd-card nd-card--interactive mod-card catalog-choice">
              <div class="card-row workspace-tile-head">
                <div class="mod-identity">
                  <span
                    class="module-avatar" aria-hidden="true"
                    [class.module-avatar--pinned]="catalog.isPinned(mod.id)"
                    [class.module-avatar--muted]="mod.maturity === 'planned' && !catalog.isPinned(mod.id)"
                  >
                    {{ mod.icon }}
                  </span>
                  <div class="mod-meta">
                    <h3>{{ mod.name }}</h3>
                    @if (modulePurpose(mod.id,mod.route); as purpose) {
                      <p class="mod-desc module-purpose-caption">{{ purpose }}</p>
                    }
                  </div>
                </div>
                <span class="pin-btn catalog-star" [class.pin-btn--active]="catalog.isPinned(mod.id)" aria-hidden="true">
                  {{ catalog.isPinned(mod.id) ? '★' : '☆' }}
                </span>
              </div>
              @if (authorizedRoutes().has(mod.route)) {
                <button type="button" class="catalog-choice-hit" (click)="catalog.togglePin(mod.id)"
                  [attr.aria-pressed]="catalog.isPinned(mod.id)"
                  [attr.aria-label]="('home.pin' | t) + ' ' + mod.name"></button>
              }
              <span class="module-category">{{ category(mod) }}</span>
              @if (!modulePurpose(mod.id,mod.route)) {
                <p class="mod-desc">{{ mod.descKey | t }}</p>
              }
              @if (authorizedRoutes().has(mod.route)) {
                @if (moduleEntryGuide(mod.route); as guide) {
                  <p class="mod-desc module-outcome-question">{{ guide[1] }}</p>
                } @else if (catalogDesignCopy(mod.id); as design) {
                  <details class="module-design-criterion">
                    <summary>{{ i18n.lang() === 'tr' ? 'Tasarım kabul ölçütü' : 'Design acceptance criterion' }}</summary>
                    <p class="mod-desc">{{ design.acceptance }}</p>
                  </details>
                }
                <a [routerLink]="mod.route" class="nd-btn nd-btn--soft workspace-card-cta catalog-open" [attr.aria-label]="('home.openModule' | t) + ' ' + mod.name">
                  <span>{{ 'home.openModule' | t }}</span><span aria-hidden="true">→</span>
                </a>
              }
            </article>
          } @empty {
            <p class="nd-muted">{{ workspaceCopy()[9] }}</p>
          }
        </div>
      } @else if (activeTab() === 'health') {
        <p class="nd-muted panel-note">{{ workspaceCopy()[8] }}</p>
        @if (portalApi.healthSnapshot()?.docker) { <p class="nd-muted panel-note">Docker · {{ i18n.lang() === 'tr' ? 'Yerel konteyner durumu' : 'Local container status' }}</p> }
        <div class="health-grid nd-home-layout-cards">
          @for (mod of filteredHealth(); track mod.id) {
            @let status = healthStatus(mod);
            <ng-template #healthContents>
              <span class="health-tile__name">
                <span class="health-dot" aria-hidden="true"></span>
                <strong>{{ mod.name }}</strong>
              </span>
              @if (status === 'online') {
                <small class="nd-badge nd-badge--success health-online-label">{{ portalApi.healthSnapshot()?.docker ? (i18n.lang() === 'tr' ? 'Çalışıyor' : 'Running') : ('home.online' | t) }}</small>
              } @else {
                @if (status === 'offline') {
                  <small class="nd-badge nd-badge--danger health-offline-label">{{ portalApi.healthSnapshot()?.docker ? (i18n.lang() === 'tr' ? 'Durduruldu' : 'Stopped') : offlineHealth() }}</small>
                } @else if (status === 'not-installed') {
                  <small class="nd-badge">{{ i18n.lang() === 'tr' ? 'Kurulu değil' : 'Not installed' }}</small>
                } @else {
                  <small class="nd-badge">{{ unknownHealth() }}</small>
                }
              }
            </ng-template>
            @if (status === 'online' && authorizedRoutes().has(mod.route)) {
              <a class="health-tile health-tile--link" [routerLink]="mod.route">
                <ng-container *ngTemplateOutlet="healthContents" />
              </a>
            } @else {
              <article class="health-tile" [class.health-tile--offline]="status === 'offline'" [class.health-tile--unknown]="status === 'unknown' || status === 'not-installed'">
                <ng-container *ngTemplateOutlet="healthContents" />
              </article>
            }
          } @empty {
            <p class="nd-muted">{{ workspaceCopy()[9] }}</p>
          }
        </div>
      } @else {
        <p class="nd-muted panel-note">{{ 'home.serviceLinksDesc' | t }}</p>
        <div class="card-grid nd-home-layout-cards">
          @for (svc of filteredServices(); track svc.id) {
            <a
              [href]="svc.url"
              target="_blank"
              rel="noopener noreferrer"
              class="nd-card nd-card--interactive service-card"
            >
              <div class="service-card__body">
                <span class="nd-badge">{{ svc.category }}</span>
                <h3>{{ svc.label }}</h3>
                <span class="nd-mono nd-muted service-url">{{ svc.url }}</span>
              </div>
              <span class="nd-btn nd-btn--soft nd-btn--sm">{{ 'home.openExternal' | t }}</span>
            </a>
          } @empty {
            <p class="nd-muted">{{ workspaceCopy()[9] }}</p>
          }
        </div>
      }
      </div>
      <nd-r18-design-atlas [locale]="i18n.lang()" />
    </section>
    </div>
    <ng-template #workspaceSearch let-scope="scope" let-label="label">
      <div class="workspace-search-row">
        <label class="workspace-search">
          <span aria-hidden="true">⌕</span>
          <input type="search" [attr.aria-label]="todayCopy()[5] + ': ' + label" [placeholder]="todayCopy()[5]"
            [value]="searchFor(scope)" (input)="setSearch(scope, $any($event.target).value)">
        </label>
      </div>
    </ng-template>
    </div>
  `,
  styleUrl: './workspace.page.scss'
})
export class HomePageComponent {
  readonly design = inject(ThemeService);
  readonly catalog = inject(ModuleCatalogService);
  readonly i18n = inject(I18nService);
  readonly auth = inject(AuthSessionService);
  readonly portalApi = inject(NextLifePortalApiService);
  private readonly identity = inject(AuthService);
  private readonly notify = inject(NextNotifyService);
  readonly workspaceCopy = computed(() => HOME_WORKSPACE_COPY[this.i18n.lang()]);
  readonly consoleCopy = computed(() => WORKSPACE_CONSOLE_COPY[this.i18n.lang()]);
  readonly operationCopy = computed(() => WORKSPACE_OPERATION_COPY[this.i18n.lang()]);
  readonly authorizedRoutes = computed(() => new Set(this.catalog.navModules().map(module => module.route)));
  readonly canReadOperations = computed(() => Boolean(this.identity.user()?.id) &&
    this.authorizedRoutes().has('/nextnotify') && this.auth.hasPermission('nextnotify.view'));
  readonly operationFilters = { status: 'unread', priority: 'action' } as const;
  readonly operations = resource({
    params: () => this.canReadOperations() ? this.identity.user()?.id : undefined,
    loader: async () => {
      const inbox = await this.notify.inbox({ ...this.operationFilters, size: 3 });
      if (!Number.isInteger(inbox.total) || inbox.total < 0 || !Array.isArray(inbox.items) ||
          !inbox.items.every(item => item.priority === 'action' && !item.read_at && !item.dismissed_at)) {
        throw new Error('Unverified operation list');
      }
      return { total: inbox.total, items: inbox.items };
    }
  });

  private readonly voice = inject(NextVoiceService);
  private readonly platformI18n = inject(PlatformI18nService);
  readonly followCopy = computed(() => WORKSPACE_FOLLOW_COPY[this.i18n.lang()]);
  readonly canReadFollowing = computed(() => Boolean(this.identity.user()?.id) && this.authorizedRoutes().has('/nextvoice'));
  readonly following = resource({
    params: () => this.canReadFollowing() ? this.identity.user()?.id : undefined,
    loader: async () => {
      const page = await firstValueFrom(this.voice.list());
      if (!Array.isArray(page.items) || page.items.some(item => !item || typeof item.id !== 'string' ||
          !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(item.id))) {
        throw new Error('Unverified personal follow list');
      }
      return page.items.slice(0, 3);
    }
  });

  followStatus(record: FeedbackSummary): string {
    const state = record.status === 'RESOLVED' && record.closureState === 'REQUESTED' ? 'WAITING_CONFIRMATION'
      : record.status === 'RESOLVED' && record.closureState === 'CONFIRMED' ? 'CLOSED' : record.status;
    const key = 'voice.status.' + state;
    const label = this.platformI18n.translate(key);
    return label === key ? this.unknownHealth() : label;
  }

  readonly authorizedOnlineCount = computed(() => this.catalog.authorizedHealthModules().filter(module => this.healthStatus(module) === 'online').length);
  readonly offlineHealth = computed(() => WORKSPACE_HEALTH_OFFLINE[this.i18n.lang()]);
  readonly unknownHealth = computed(() => WORKSPACE_HEALTH_UNKNOWN[this.i18n.lang()]);
  readonly checkedAt = computed(() => {
    const snapshot = this.portalApi.healthSnapshot();
    return snapshot ? new Date(snapshot.checkedAt).toLocaleTimeString(this.i18n.lang()) : '';
  });
  readonly healthAuto = signal(true);
  private healthRead?: Promise<void>;

  healthStatus(module: { id: string; enabledInNav?: boolean }): 'online' | 'offline' | 'unknown' | 'not-installed' {
    const snapshot = this.portalApi.healthSnapshot();
    if (!snapshot) return 'unknown';
    const id=module.id.toLowerCase();
    if (snapshot.docker) {
      const state=snapshot.docker[id];
      return state==='running'?'online':state==='stopped'?'offline':state==='not-installed'?'not-installed':'unknown';
    }
    if (snapshot.ids.has(id)) return 'online';
    return snapshot.localDockerUnavailable || module.enabledInNav === false ? 'unknown' : 'offline';
  }

  readonly activeTab = signal<HomeWorkspaceTab>('modules');
  readonly searches = signal<Record<SearchScope, string>>({operations:'',following:'',pinned:'',directory:''});
  searchFor(scope:SearchScope):string { return this.searches()[scope]; }
  setSearch(scope:SearchScope, value:string):void { this.searches.update(current => ({...current,[scope]:value})); }
  readonly todayCopy = computed(() => WORKSPACE_TODAY_COPY[this.i18n.lang()]);
  private readonly routeParams = toSignal(inject(ActivatedRoute).queryParamMap);
  readonly sampleMessageMode = computed(() => {
    const mode = this.routeParams()?.get('messagePreview');
    return mode && this.auth.authenticated() && this.auth.hasPermission('nextmessage.view')
      ? messagePreview(new URLSearchParams({messagePreview:mode})) : null;
  });
  readonly sampleMessageCopy = computed(() => MESSAGE_PREVIEW[this.i18n.lang()] ?? MESSAGE_PREVIEW.en);
  readonly dailyStatus = computed(() => {
    const sample = this.sampleMessageMode();
    if (sample) return {tone:'info',text:this.sampleMessageCopy()[sample==='busy' ? 1 : 0]};
    const lines = WORKSPACE_DAILY_LINES[this.i18n.lang()];
    const inbox = this.canReadOperations() && this.operations.hasValue() ? this.operations.value() : undefined;
    const count = inbox?.total ?? 0;
    const follow = this.canReadFollowing() && this.following.hasValue() ? this.following.value() : [];
    const format = (n:number) => n.toLocaleString(this.i18n.lang());
    const offline = this.offlineModules();
    const awaiting = follow.filter(record=>record.status==='RESOLVED' && record.closureState==='REQUESTED').length;
    const assigned = follow.filter(record=>record.status==='ASSIGNED').length;
    const sourceNames = new Set<string>();
    for (const item of inbox?.items ?? []) {
      const source = typeof item.source === 'string' ? item.source.trim().toLowerCase() : '';
      const module = this.catalog.navModules().find(module => module.id?.toLowerCase() === source || module.name?.toLowerCase() === source);
      if (module?.name) sourceNames.add(module.name);
    }
    const sources = [...sourceNames].slice(0,2).join(', ');
    const actionLine = (index:0|2) => (sources ? sources + ' · ' : '') + lines[index].replace('{n}',format(count));
    if (offline.length) {
      const modules = new Intl.ListFormat(this.i18n.lang(), {style:'long',type:'conjunction'}).format(offline);
      return {tone:'danger',text:this.consoleCopy()[8].replace('{modules}',modules)};
    }
    const live = WORKSPACE_LIVE_LINES[this.i18n.lang()];
    const unread = this.canReadOperations() && !this.notify.failed() ? this.notify.unread() : null;
    const approval = inbox?.items.some(item => item.source?.toLowerCase() === 'nextapproval' &&
      this.authorizedRoutes().has('/nextapproval') && this.auth.hasPermission('nextapproval.view'));
    if (approval) return {tone:'warning',text:live[2]};
    if (count >= 5) return {tone:'warning',text:actionLine(0)};
    if (awaiting) return {tone:'warning',text:'NextVoice · '+lines[1].replace('{n}',format(awaiting))};
    if (count) return {tone:'info',text:actionLine(2)};
    if (unread === 1) return {tone:'info',text:live[0]};
    if (unread && unread > 1) return {tone:'info',text:live[1].replace('{n}',format(unread))};
    if (assigned) return {tone:'info',text:'NextVoice · '+lines[4].replace('{n}',format(assigned))};
    if (follow.length) return {tone:'info',text:'NextVoice · '+lines[3].replace('{n}',format(follow.length))};
    if (!this.portalApi.healthSnapshot() || !this.knownHealthCount()) return {tone:'neutral',text:this.consoleCopy()[4]};
    return {tone:'success',text:this.consoleCopy()[6]};
  });
  readonly knownHealthCount = computed(() => this.catalog.authorizedHealthModules().filter(module => this.healthStatus(module) !== 'unknown').length);
  readonly offlineModules = computed(() => this.catalog.authorizedHealthModules()
    .filter(module => this.healthStatus(module) === 'offline').map(module => module.name));
  readonly filteredOperations = computed(() => (this.operations.hasValue() ? this.operations.value().items : [])
    .filter(record => this.matchesSearch('operations',record.title,record.source)));
  readonly filteredFollowing = computed(() => (this.following.hasValue() ? this.following.value() : [])
    .filter(record => this.matchesSearch('following',record.title,record.trackingNumber,this.followStatus(record))));
  readonly filteredPinned = computed(() => this.catalog.pinnedModules()
    .filter(module => this.matchesSearch('pinned',module.name,module.id,this.i18n.t(module.descKey),this.category(module))));
  readonly filterMode = signal<CatalogFilter>('active');
  readonly directorySearching = computed(() => Boolean(this.searchFor('directory').trim()));

  moduleEntryGuide(route: string) {
    const copy = WORKSPACE_ENTRY_GUIDE[this.i18n.lang()];
    switch (route) {
      case '/nextvoice': return copy.nextvoice;
      case '/nextsupport': return copy.nextsupport;
      case '/nextproject': return copy.nextproject;
      default: return undefined;
    }
  }

  catalogDesignCopy(id:string) {
    const language = this.i18n.lang();
    if (language !== 'tr' && language !== 'en') return undefined;
    return lookupR18Design(id)?.[language];
  }

  modulePurpose(id:string, route:string):string|undefined {
    return this.moduleEntryGuide(route)?.[0] ?? this.catalogDesignCopy(id)?.purpose;
  }

  readonly filteredModules = computed(() => {
    const mode = this.directorySearching() ? 'all' : this.filterMode();
    const lang = this.i18n.lang();
    const normalize = (text: string) => text.toLocaleLowerCase(lang).normalize('NFKD').replace(/\p{M}/gu, '');
    const query = normalize(this.searchFor('directory')).trim().split(/\s+/).filter(Boolean);
    return this.catalog.modules().filter((m) => {
      if (mode === 'active' && m.maturity === 'planned') return false;
      if (mode === 'planned' && m.maturity !== 'planned') return false;
      const text = normalize([m.name,m.id,this.i18n.t(m.descKey),this.category(m),m.sectionLabel,this.modulePurpose(m.id,m.route)].join(' '));
      return query.every(word => text.includes(word));
    });
  });

  readonly filteredHealth = computed(() => this.catalog.authorizedHealthModules().filter(module =>
    this.matchesSearch('directory',module.name,module.id,this.category(module),module.sectionLabel)));
  readonly filteredServices = computed(() => this.catalog.serviceLinks().filter(service =>
    this.matchesSearch('directory',service.label,service.id,service.category,service.url)));

  readonly directoryMatchStatus = computed(() => {
    if (!this.directorySearching()) return '';
    const tab = this.activeTab();
    const count = tab === 'modules' ? this.filteredModules().length
      : tab === 'health' ? this.filteredHealth().length : this.filteredServices().length;
    if (!count) return this.workspaceCopy()[9];
    const lang = this.i18n.lang();
    const label = this.i18n.t(tab === 'modules' ? 'home.tab.modules' : tab === 'health' ? 'home.tab.health' : 'home.tab.services');
    return WORKSPACE_DIRECTORY_MATCHES[lang]
      .replace('{tab}', label).replace('{n}', new Intl.NumberFormat(lang).format(count));
  });

  category(module: {sectionKey?:string;sectionLabel?:string}):string {
    const label=module.sectionKey ? this.i18n.t(module.sectionKey) : '';
    return label && label!==module.sectionKey ? label : module.sectionLabel || this.consoleCopy()[7];
  }

  private matchesSearch(scope:SearchScope,...values: Array<string|undefined>): boolean {
    const lang = this.i18n.lang();
    const query = this.searches()[scope].trim().toLocaleLowerCase(lang);
    return !query || values.some(value => value?.toLocaleLowerCase(lang).includes(query));
  }

  constructor() {
    effect(onCleanup => {
      const tab = this.activeTab();
      if (!this.auth.authenticated() || (tab === 'health' && !this.healthAuto())) return;
      const timer = setInterval(() => this.refreshHealth(), tab === 'health' ? 10_000 : 30_000);
      onCleanup(() => clearInterval(timer));
    });
  }

  moveWorkspaceTab(event: KeyboardEvent):void {
    const keys=['Home','End','ArrowLeft','ArrowRight'];
    if (!keys.includes(event.key) || event.altKey || event.ctrlKey || event.metaKey) return;
    const group=event.currentTarget as HTMLElement;
    const order:readonly HomeWorkspaceTab[]=['modules','health','services'];
    const current=order.indexOf(this.activeTab());
    const rtl=group.closest('[dir]')?.getAttribute('dir')==='rtl';
    const step=(event.key==='ArrowRight' ? 1 : -1) * (rtl ? -1 : 1);
    const next=order[event.key==='Home' ? 0 : event.key==='End' ? order.length-1 : (current+step+order.length)%order.length];
    event.preventDefault();
    if (next==='health') this.openHealth(); else this.activeTab.set(next);
    group.querySelector<HTMLElement>('#workspace-tab-'+next)?.focus();
  }

  openHealth(): void {
    this.activeTab.set('health');
    this.refreshHealth();
  }

  refreshHealth(): void {
    if (this.healthRead || !this.auth.authenticated()) return;
    this.healthRead = this.portalApi.refreshLiveModuleRegistry().finally(() => { this.healthRead = undefined; });
  }
}


