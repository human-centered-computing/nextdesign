import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ModuleCatalogService } from '../../nextdesign/services/module-catalog.service';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { AuthSessionService } from '../../nextdesign/services/auth-session.service';
import { NextLifePortalApiService } from '../../nextdesign/services/nextlife-portal-api.service';
import { ThemeService } from '../../nextdesign/services/theme.service';
import { TranslatePipe } from '../../nextdesign/pipes/t.pipe';
import { StatusBadgeComponent } from '../../nextdesign/components/status-badge.component';

import { HOME_WORKSPACE_COPY } from './workspace.copy';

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

    <!-- Pinned Quick Access (Clean 3-Column Strip) -->
    <section class="home-section workspace-section workspace-pinned" id="workspace-pins">
      <div class="section-head">
        <h2><span class="section-index" aria-hidden="true">01</span>{{ 'home.pinnedTitle' | t }}</h2>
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
      <section class="home-section workspace-section workspace-operations">
        <div class="section-head section-head--between">
          <div class="section-head__left">
            <h2><span class="section-index" aria-hidden="true">02</span>{{ workspaceCopy()[4] }}</h2>
            <span class="nd-badge nd-badge--success">NextID SSO · PKCE S256</span>
            <a
              routerLink="/nextdesign"
              class="nd-badge nd-badge--primary"
              [title]="theme.remoteThemeEndpoint()"
            >
              {{ 'home.themeProviderBadge' | t }} · v{{ theme.remoteThemeVersion() }}
            </a>
          </div>
          <div class="section-head__right">
            <span
              class="nd-badge"
              [class.nd-badge--success]="hasLiveOperations()"
              [class.nd-badge--info]="!hasLiveOperations()"
            >
              {{ hasLiveOperations() ? ('home.source.live' | t) : workspaceCopy()[5] }}
            </span>
            <button
              type="button"
              class="nd-btn nd-btn--ghost nd-btn--sm"
              (click)="portalApi.refreshAll()"
              [disabled]="portalApi.syncing()"
              [attr.aria-label]="'home.syncPortal' | t"
              [title]="'home.syncPortal' | t"
            >
              ↻ {{ portalApi.syncing() ? '...' : ('home.syncPortal' | t) }}
            </button>
          </div>
        </div>

        <div class="ops-grid">
          @for (op of visibleOperations(); track op.id) {
            <a [routerLink]="op.route" class="nd-card nd-card--interactive ops-card" >
              <div class="card-row">
                <span class="module-avatar">{{ op.icon }}</span>
                <span
                  class="nd-badge"
                  [class.nd-badge--success]="op.source === 'live-api'"
                  [class.nd-badge--info]="op.source !== 'live-api'"
                >
                  <span class="nd-dot" aria-hidden="true"></span>
                  {{ op.source === 'live-api' ? ('home.source.live' | t) : workspaceCopy()[5] }}
                </span>
              </div>
              <div class="ops-card__copy">
                <h3>{{ op.name }}</h3>
                @if (op.source === 'live-api' && op.liveMetric !== undefined) {
                  <strong class="ops-metric">{{ op.liveMetric }}</strong>
                  <span class="ops-sub">{{ op.liveSub || (op.subKey | t) }}</span>
                }
                <span class="nd-btn nd-btn--ghost nd-btn--sm">{{ 'home.openModule' | t }} <span aria-hidden="true">↗</span></span>
              </div>
            </a>
          } @empty {
            <p class="nd-muted">{{ workspaceCopy()[6] }}</p>
          }
        </div>
      </section>
    }

    <!-- Structured Workspace Panel: Modules · Service Health · Institutional Services -->
    <section class="nd-card workspace-panel workspace-section" id="workspace-tools">
      <header class="workspace-tools-title">
        <h2><span class="section-index" aria-hidden="true">03</span>{{ 'home.tab.modules' | t }}</h2>
        @if (activeTab() === 'modules') {
          <label class="workspace-search">
            <span aria-hidden="true">⌕</span>
            <input type="search" [attr.aria-label]="workspaceCopy()[7]" [placeholder]="workspaceCopy()[7]"
              [value]="moduleQuery()" (input)="moduleQuery.set($any($event.target).value)">
          </label>
        }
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
            <span class="tab-count">{{ catalog.navModules().length }}/{{ catalog.configuredHealthModules().length }}</span>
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
                [ngModel]="catalog.autoPoll()"
                (ngModelChange)="catalog.setAutoPoll($event)"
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
            <span class="nd-mono nd-muted" style="font-size:11.5px">{{ catalog.lastCheckedAt() }}</span>
          </div>
        }
      </div>

      @if (activeTab() === 'modules') {
        <div class="card-grid">
          @for (mod of filteredModules(); track mod.id) {
            <article class="nd-card nd-card--interactive mod-card workspace-module-card">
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
                <button
                  type="button"
                  class="pin-btn"
                  [class.pin-btn--active]="catalog.isPinned(mod.id)"
                  (click)="catalog.togglePin(mod.id)"
                  [attr.aria-label]="((catalog.isPinned(mod.id) ? 'home.unpin' : 'home.pin') | t) + ' ' + mod.name"
                  [disabled]="!authorizedRoutes().has(mod.route)"
                >
                  {{ catalog.isPinned(mod.id) ? '★' : '☆' }}
                </button>
              </div>
              <p class="mod-desc">{{ mod.descKey | t }}</p>
              <div class="card-row">
                <nd-status-badge [maturity]="mod.maturity" />
                @if (authorizedRoutes().has(mod.route)) {
                  <a [routerLink]="mod.route" class="nd-btn nd-btn--ghost nd-btn--sm workspace-module-link" [attr.aria-label]="('home.openModule' | t) + ' ' + mod.name">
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
          @for (mod of catalog.configuredHealthModules(); track mod.id) {
            @let online = portalApi.registrySource() === 'live-api' && catalog.isModuleHealthy(mod.id);
            <ng-template #healthContents>
              <span class="health-tile__name">
                <span class="health-dot" aria-hidden="true"></span>
                <strong>{{ mod.name }}</strong>
              </span>
              @if (online) {
                <small class="nd-badge nd-badge--success health-online-label">{{ 'home.online' | t }}</small>
              } @else {
                <span class="workspace-visually-hidden">{{ workspaceCopy()[5] }}</span>
              }
            </ng-template>
            @if (online && authorizedRoutes().has(mod.route)) {
              <a class="health-tile health-tile--link" [routerLink]="mod.route">
                <ng-container *ngTemplateOutlet="healthContents" />
              </a>
            } @else {
              <article class="health-tile" [class.health-tile--offline]="!online">
                <ng-container *ngTemplateOutlet="healthContents" />
              </article>
            }
          }
        </div>
      } @else {
        <p class="nd-muted panel-note">{{ 'home.serviceLinksDesc' | t }}</p>
        <div class="card-grid">
          @for (svc of catalog.serviceLinks(); track svc.id) {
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
  readonly theme = inject(ThemeService);

  readonly workspaceCopy = computed(() => HOME_WORKSPACE_COPY[this.i18n.lang()]);
  readonly authorizedRoutes = computed(() => new Set(this.catalog.navModules().map(module => module.route)));
  readonly visibleOperations = computed(() => this.portalApi.operationalCards()
    .filter(card => card.id !== 'nextorg' && this.authorizedRoutes().has(card.route) && this.auth.hasPermission(`${card.id}.view`)));
  readonly hasLiveOperations = computed(() => this.visibleOperations().some(card => card.source === 'live-api'));

  readonly activeTab = signal<HomeWorkspaceTab>('modules');
  readonly moduleQuery = signal('');
  readonly filterMode = signal<CatalogFilter>('active');

  readonly filteredModules = computed(() => {
    const mode = this.filterMode();
    const query = this.moduleQuery().trim().toLocaleLowerCase(this.i18n.lang());
    return this.catalog.modules().filter((m) => {
      if (mode === 'active' && m.maturity === 'planned') return false;
      if (mode === 'planned' && m.maturity !== 'planned') return false;
      return !query || [m.name, m.id, this.i18n.t(m.descKey)]
        .some(value => value.toLocaleLowerCase(this.i18n.lang()).includes(query));
    });
  });

  openHealth(): void {
    this.activeTab.set('health');
    void this.portalApi.refreshLiveModuleRegistry();
  }

  refreshHealth(): void {
    this.catalog.refreshRegistry();
    void this.portalApi.refreshAll();
  }
}


