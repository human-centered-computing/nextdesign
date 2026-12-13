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

type CatalogFilter = 'active' | 'planned' | 'all';
type HomeWorkspaceTab = 'modules' | 'health' | 'services';

@Component({
  selector: 'nd-home-page',
  standalone: true,
  imports: [RouterLink, FormsModule, TranslatePipe, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <!-- Clean Centered Hero + Integrated Key Metrics -->
    <section class="nd-card home-hero">
      <div class="home-hero__body">
        <h1 class="home-hero__title">NextLife</h1>
        <p class="home-hero__desc">
          <strong class="home-hero__lead">{{ 'app.tagline' | t }}:</strong>
          {{ 'home.subtitle' | t }}
        </p>
        <p class="home-hero__motto">{{ 'home.motto' | t }}</p>

        <div class="home-hero__actions">
          <a routerLink="/nextid" class="nd-btn nd-btn--primary">
            {{ 'profileMenu.session' | t }}
          </a>
          <a routerLink="/nextperson" class="nd-btn nd-btn--soft">
            {{ 'profileMenu.personal' | t }}
          </a>
          <a routerLink="/nextdesign" class="nd-btn nd-btn--soft">
            {{ 'profileMenu.theme' | t }}
          </a>
          <a routerLink="/nextvoice" class="nd-btn nd-btn--secondary">
            {{ 'profileMenu.feedback' | t }}
          </a>
        </div>
      </div>

      <div class="home-stats" aria-label="System overview metrics">
        <div class="stat-cell">
          <span class="stat-label">{{ 'home.kpi.active' | t }}</span>
          <strong class="stat-value">{{ catalog.activeCount() }}</strong>
          <span class="stat-sub">{{ 'home.kpi.activeSub' | t }}</span>
        </div>
        <div class="stat-cell">
          <span class="stat-label">{{ 'home.kpi.prepared' | t }}</span>
          <strong class="stat-value">{{ catalog.plannedCount() }}</strong>
          <span class="stat-sub">{{ 'home.kpi.preparedSub' | t }}</span>
        </div>
        <div class="stat-cell">
          <span class="stat-label">{{ 'home.kpi.languages' | t }}</span>
          <strong class="stat-value">{{ i18n.languages.length }}</strong>
          <span class="stat-sub">{{ 'home.kpi.languagesSub' | t }}</span>
        </div>
        <div class="stat-cell">
          <span class="stat-label">{{ 'home.kpi.a11y' | t }}</span>
          <strong class="stat-value">WCAG</strong>
          <span class="stat-sub">{{ 'home.kpi.a11ySub' | t }}</span>
        </div>
      </div>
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
      <section class="home-section">
        <div class="section-head section-head--between">
          <div class="section-head__left">
            <h2>{{ 'home.opsTitle' | t }}</h2>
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
              [class.nd-badge--success]="portalApi.operationalSource() === 'live-api'"
              [class.nd-badge--info]="portalApi.operationalSource() !== 'live-api'"
            >
              {{ (portalApi.operationalSource() === 'live-api' ? 'home.source.live' : 'home.source.fallback') | t }}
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
          @for (op of portalApi.operationalCards(); track op.id) {
            <a [routerLink]="op.route" class="nd-card nd-card--interactive ops-card" [title]="op.endpoint">
              <div class="card-row">
                <span class="module-avatar">{{ op.icon }}</span>
                <span
                  class="nd-badge"
                  [class.nd-badge--success]="catalog.isModuleHealthy(op.id)"
                  [class.nd-badge--danger]="!catalog.isModuleHealthy(op.id)"
                >
                  <span class="nd-dot" aria-hidden="true"></span>
                  {{ (catalog.isModuleHealthy(op.id) ? 'home.online' : 'home.offline') | t }}
                </span>
              </div>
              <div class="ops-card__copy">
                <h3>{{ op.name }}</h3>
                <strong class="ops-metric">{{ op.liveMetric ?? '—' }}</strong>
                <span class="ops-sub">{{ op.liveSub || (op.subKey | t) }}</span>
              </div>
            </a>
          }
        </div>
      </section>
    }

    <!-- Pinned Quick Access (Clean 3-Column Strip) -->
    <section class="home-section">
      <div class="section-head">
        <h2>{{ 'home.pinnedTitle' | t }}</h2>
        <span class="nd-badge nd-badge--primary">{{ catalog.pinnedModules().length }}</span>
      </div>

      @if (catalog.pinnedModules().length === 0) {
        <div class="nd-card nd-muted">{{ 'home.pinnedEmpty' | t }}</div>
      } @else {
        <div class="pinned-grid">
          @for (mod of catalog.pinnedModules(); track mod.id) {
            <article class="nd-card nd-card--interactive mod-card">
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
                <a [routerLink]="mod.route" class="nd-btn nd-btn--soft nd-btn--sm">
                  {{ 'home.openModule' | t }} →
                </a>
              </div>
            </article>
          }
        </div>
      }
    </section>

    <!-- Structured Workspace Panel: Modules · Service Health · Institutional Services -->
    <section class="nd-card workspace-panel">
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
            (click)="activeTab.set('health')"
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
            <article class="nd-card nd-card--interactive mod-card">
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
                  [attr.aria-label]="(catalog.isPinned(mod.id) ? 'home.unpin' : 'home.pin') | t"
                >
                  {{ catalog.isPinned(mod.id) ? '★' : '☆' }}
                </button>
              </div>
              <p class="mod-desc">{{ mod.descKey | t }}</p>
              <div class="card-row">
                <nd-status-badge [maturity]="mod.maturity" />
                <a [routerLink]="mod.route" class="nd-btn nd-btn--ghost nd-btn--sm">
                  {{ 'home.openModule' | t }} →
                </a>
              </div>
            </article>
          }
        </div>
      } @else if (activeTab() === 'health') {
        <p class="nd-muted panel-note">{{ 'home.healthHint' | t }}</p>
        <div class="health-grid">
          @for (mod of catalog.configuredHealthModules(); track mod.id) {
            <button
              type="button"
              class="health-tile"
              [class.health-tile--offline]="!catalog.isModuleHealthy(mod.id)"
              (click)="catalog.toggleModuleHealth(mod.id)"
            >
              <span class="health-tile__name">
                <span class="health-dot" aria-hidden="true"></span>
                <strong>{{ mod.name }}</strong>
              </span>
              <small>{{ (catalog.isModuleHealthy(mod.id) ? 'home.online' : 'home.offline') | t }}</small>
            </button>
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
  `
})
export class HomePageComponent {
  readonly catalog = inject(ModuleCatalogService);
  readonly i18n = inject(I18nService);
  readonly auth = inject(AuthSessionService);
  readonly portalApi = inject(NextLifePortalApiService);
  readonly theme = inject(ThemeService);

  readonly activeTab = signal<HomeWorkspaceTab>('modules');
  readonly filterMode = signal<CatalogFilter>('active');

  readonly filteredModules = computed(() => {
    const mode = this.filterMode();
    return this.catalog.modules().filter((m) => {
      if (mode === 'active' && m.maturity === 'planned') return false;
      if (mode === 'planned' && m.maturity !== 'planned') return false;
      return true;
    });
  });

  refreshHealth(): void {
    this.catalog.refreshRegistry();
    void this.portalApi.refreshAll();
  }
}


