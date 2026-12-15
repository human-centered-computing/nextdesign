import { firstValueFrom } from 'rxjs';
import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, effect, inject, resource, signal, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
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
import { StatusBadgeComponent } from '../../nextdesign/components/status-badge.component';

import { HOME_WORKSPACE_COPY, WORKSPACE_FOLLOW_COPY, WORKSPACE_HEALTH_OFFLINE, WORKSPACE_HEALTH_UNKNOWN, WORKSPACE_OPERATION_COPY } from './workspace.copy';

type CatalogFilter = 'active' | 'planned' | 'all';
type HomeWorkspaceTab = 'modules' | 'health' | 'services';

@Component({
  selector: 'nd-home-page',
  standalone: true,
  imports: [RouterLink, FormsModule, TranslatePipe, StatusBadgeComponent, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div class="workspace-home">
    <section class="nd-card home-hero workspace-arrival">
      <div class="home-hero__body">
        <p class="workspace-kicker">{{ 'home.tab.modules' | t }} <span aria-hidden="true">/</span> NextLife</p>
        @if (auth.username(); as name) {
          <p class="home-hero__motto">{{ name }}</p>
        }
        <h1 class="home-hero__title">{{ workspaceCopy()[0] }}</h1>
        <p class="home-hero__desc">{{ workspaceCopy()[1] }}</p>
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
      <svg class="home-horizon" aria-hidden="true" focusable="false" viewBox="0 0 520 350" preserveAspectRatio="xMidYMid slice" fill="none">
        <path class="horizon-terrain" d="M-40 310 Q108 274 159 214 T315 141 T558 59 M-40 329 Q108 293 159 233 T315 160 T558 78 M-40 348 Q108 312 159 252 T315 179 T558 97 M-40 367 Q108 331 159 271 T315 198 T558 116 M-40 386 Q108 350 159 290 T315 217 T558 135"/>
        <ellipse class="horizon-orbit" cx="338" cy="153" rx="145" ry="77" transform="rotate(-29 338 153)"/>
        <ellipse class="horizon-orbit" cx="338" cy="153" rx="113" ry="93" transform="rotate(34 338 153)"/>
        <circle class="horizon-point" cx="219" cy="158" r="7"/>
        <circle class="horizon-point" cx="445" cy="111" r="8"/>
        <circle class="horizon-human" cx="337" cy="151" r="17"/>
      </svg>
    </section>

    <!-- Operational Summaries (Balanced 5-Column Row, Gated by NextID session) -->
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
              @for (notice of operations.value().items; track notice.id) {
                <li><span class="workspace-op-dot" aria-hidden="true"></span><strong>{{ notice.title }}</strong><small>{{ notice.source }}</small></li>
              }
            </ul>
          }
        </section>
      }
    }

    <section class="home-section workspace-section workspace-following" id="workspace-following" aria-labelledby="workspace-following-title">
      <header class="section-head section-head--between">
        <h2 id="workspace-following-title"><span class="section-index" aria-hidden="true">02</span>{{ followCopy()[0] }}</h2>
        @if (canReadFollowing()) {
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
          @for (record of following.value(); track record.id) {
            <li><a routerLink="/nextvoice" [queryParams]="{view:'mine', feedback:record.id}">
              <span><strong>{{ record.title }}</strong><small>{{ record.trackingNumber }}</small></span>
              <span class="nd-badge nd-badge--info">{{ followStatus(record) }}</span>
            </a></li>
          }
        </ul>
      }
    </section>

    <!-- Pinned Quick Access (Clean 3-Column Strip) -->
    <section class="home-section workspace-section workspace-pinned" id="workspace-pins">
      <div class="section-head">
        <h2><span class="section-index" aria-hidden="true">03</span>{{ 'home.pinnedTitle' | t }}</h2>
        <span class="nd-badge nd-badge--primary">{{ catalog.pinnedModules().length }}</span>
      </div>

      @if (catalog.pinnedModules().length === 0) {
        <div class="nd-card nd-muted">{{ 'home.pinnedEmpty' | t }}</div>
      } @else {
        <div class="pinned-grid">
          @for (mod of catalog.pinnedModules(); track mod.id) {
            <article class="nd-card nd-card--interactive mod-card workspace-module-card">
              <div class="card-row">
                <div class="mod-identity">
                  <span class="module-avatar module-avatar--pinned">{{ mod.icon }}</span>
                  <div class="mod-meta">
                    <h3>{{ mod.name }}</h3>
                    <span class="mod-cat">{{ mod.sectionKey | t }}</span>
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
              <p class="mod-desc">{{ mod.descKey | t }}</p>
              <div class="card-row">
                <nd-status-badge [maturity]="mod.maturity" />
                <a [routerLink]="mod.route" class="nd-btn nd-btn--soft nd-btn--sm workspace-module-link" [attr.aria-label]="('home.openModule' | t) + ' ' + mod.name">
                  {{ 'home.openModule' | t }} →
                </a>
              </div>
            </article>
          }
        </div>
      }
    </section>

    <!-- Structured Workspace Panel: Modules · Service Health · Institutional Services -->
    <section class="nd-card workspace-panel workspace-section" id="workspace-tools">
      <header class="workspace-tools-title">
        <h2><span class="section-index" aria-hidden="true">04</span>{{ 'home.tab.modules' | t }}</h2>
        <label class="workspace-search">
          <span aria-hidden="true">⌕</span>
          <input type="search" [attr.aria-label]="workspaceCopy()[7]" [placeholder]="workspaceCopy()[7]"
            [value]="moduleQuery()" (input)="moduleQuery.set($any($event.target).value)">
        </label>
      </header>
      <div class="workspace-head">
        <div class="nd-tabs" role="tablist">
          <button
            type="button"
            class="nd-tab"
            role="tab"
            [attr.aria-selected]="activeTab() === 'modules'"
            [class.nd-tab--active]="activeTab() === 'modules'"
            (click)="activeTab.set('modules')"
          >
            {{ 'home.tab.modules' | t }}
            <span class="tab-count">{{ catalog.modules().length }}</span>
          </button>
          <button
            type="button"
            class="nd-tab"
            role="tab"
            [attr.aria-selected]="activeTab() === 'health'"
            [class.nd-tab--active]="activeTab() === 'health'"
            (click)="openHealth()"
          >
            {{ 'home.tab.health' | t }}
            <span class="tab-count">{{ authorizedOnlineCount() }}/{{ catalog.authorizedHealthModules().length }}</span>
          </button>
          <button
            type="button"
            class="nd-tab"
            role="tab"
            [attr.aria-selected]="activeTab() === 'services'"
            [class.nd-tab--active]="activeTab() === 'services'"
            (click)="activeTab.set('services')"
          >
            {{ 'home.tab.services' | t }}
            <span class="tab-count">{{ catalog.serviceLinks().length }}</span>
          </button>
        </div>

        @if (activeTab() === 'modules') {
          <div class="filter-pills" role="group" aria-label="Module maturity filter">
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

      @if (activeTab() === 'modules') {
        <div class="card-grid">
          @for (mod of filteredModules(); track mod.id) {
            <article class="nd-card nd-card--interactive mod-card catalog-choice">
              <div class="card-row">
                <div class="mod-identity">
                  <span
                    class="module-avatar"
                    [class.module-avatar--pinned]="catalog.isPinned(mod.id)"
                    [class.module-avatar--muted]="mod.maturity === 'planned' && !catalog.isPinned(mod.id)"
                  >
                    {{ mod.icon }}
                  </span>
                  <div class="mod-meta">
                    <h3>{{ mod.name }}</h3>
                    <span class="mod-cat">{{ mod.sectionKey | t }}</span>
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
              <p class="mod-desc">{{ mod.descKey | t }}</p>
              <div class="card-row">
                <nd-status-badge [maturity]="mod.maturity" />
                @if (authorizedRoutes().has(mod.route)) {
                  <a [routerLink]="mod.route" class="nd-btn nd-btn--ghost nd-btn--sm catalog-open" [attr.aria-label]="('home.openModule' | t) + ' ' + mod.name">
                    {{ 'home.openModule' | t }} →
                  </a>
                }
              </div>
            </article>
          } @empty {
            <p class="nd-muted">{{ workspaceCopy()[9] }}</p>
          }
        </div>
      } @else if (activeTab() === 'health') {
        <p class="nd-muted panel-note">{{ workspaceCopy()[8] }}</p>
        <div class="health-grid">
          @for (mod of filteredHealth(); track mod.id) {
            @let status = healthStatus(mod);
            <ng-template #healthContents>
              <span class="health-tile__name">
                <span class="health-dot" aria-hidden="true"></span>
                <strong>{{ mod.name }}</strong>
              </span>
              @if (status === 'online') {
                <small class="nd-badge nd-badge--success health-online-label">{{ 'home.online' | t }}</small>
              } @else {
                @if (status === 'offline') {
                  <small class="nd-badge nd-badge--danger health-offline-label">{{ offlineHealth() }}</small>
                } @else {
                  <span class="workspace-visually-hidden">{{ unknownHealth() }}</span>
                }
              }
            </ng-template>
            @if (status === 'online' && authorizedRoutes().has(mod.route)) {
              <a class="health-tile health-tile--link" [routerLink]="mod.route">
                <ng-container *ngTemplateOutlet="healthContents" />
              </a>
            } @else {
              <article class="health-tile" [class.health-tile--offline]="status === 'offline'" [class.health-tile--unknown]="status === 'unknown'">
                <ng-container *ngTemplateOutlet="healthContents" />
              </article>
            }
          } @empty {
            <p class="nd-muted">{{ workspaceCopy()[9] }}</p>
          }
        </div>
      } @else {
        <p class="nd-muted panel-note">{{ 'home.serviceLinksDesc' | t }}</p>
        <div class="card-grid">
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
    </section>
    </div>
  `,
  styleUrl: './workspace.page.scss'
})
export class HomePageComponent {
  readonly catalog = inject(ModuleCatalogService);
  readonly i18n = inject(I18nService);
  readonly auth = inject(AuthSessionService);
  readonly portalApi = inject(NextLifePortalApiService);
  private readonly identity = inject(AuthService);
  private readonly notify = inject(NextNotifyService);
  readonly workspaceCopy = computed(() => HOME_WORKSPACE_COPY[this.i18n.lang()]);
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

  healthStatus(module: { id: string; enabledInNav?: boolean }): 'online' | 'offline' | 'unknown' {
    const snapshot = this.portalApi.healthSnapshot();
    if (!snapshot) return 'unknown';
    if (snapshot.ids.has(module.id.toLowerCase())) return 'online';
    return module.enabledInNav === false ? 'unknown' : 'offline';
  }

  readonly activeTab = signal<HomeWorkspaceTab>('modules');
  readonly moduleQuery = signal('');
  readonly filterMode = signal<CatalogFilter>('active');

  readonly filteredModules = computed(() => {
    const mode = this.filterMode();
    return this.catalog.modules().filter((m) => {
      if (mode === 'active' && m.maturity === 'planned') return false;
      if (mode === 'planned' && m.maturity !== 'planned') return false;
      return this.matchesSearch(m.name, m.id, this.i18n.t(m.descKey));
    });
  });

  readonly filteredHealth = computed(() => this.catalog.authorizedHealthModules().filter(module =>
    this.matchesSearch(module.name, module.id)));
  readonly filteredServices = computed(() => this.catalog.serviceLinks().filter(service =>
    this.matchesSearch(service.label, service.id, service.category, service.url)));

  private matchesSearch(...values: string[]): boolean {
    const lang = this.i18n.lang();
    const query = this.moduleQuery().trim().toLocaleLowerCase(lang);
    return !query || values.some(value => value.toLocaleLowerCase(lang).includes(query));
  }

  constructor() {
    effect(onCleanup => {
      if (this.activeTab() !== 'health' || !this.healthAuto() || !this.auth.authenticated()) return;
      const timer = setInterval(() => this.refreshHealth(), 10_000);
      onCleanup(() => clearInterval(timer));
    });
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


