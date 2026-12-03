import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs/operators';
import { ModuleCatalogService } from '../../nextdesign/services/module-catalog.service';
import { TranslatePipe } from '../../nextdesign/pipes/t.pipe';
import { PageHeaderComponent } from '../../nextdesign/components/page-header.component';
import { StatusBadgeComponent } from '../../nextdesign/components/status-badge.component';

@Component({
  selector: 'nd-module-placeholder-page',
  standalone: true,
  imports: [RouterLink, TranslatePipe, PageHeaderComponent, StatusBadgeComponent],
  template: `
    @if (module(); as mod) {
      <nd-page-header
        [centered]="true"
        [category]="mod.sectionKey | t"
        [title]="mod.name"
        [subtitle]="mod.descKey | t"
        [maturity]="mod.maturity"
      />

      <div
        class="nd-banner"
        [class.nd-banner--warning]="mod.maturity === 'planned'"
        style="margin-bottom: 20px;"
      >
        <span>
          {{ (mod.maturity === 'planned' ? 'placeholder.plannedBanner' : 'placeholder.pilotBanner') | t }}
        </span>
      </div>

      @if (pendingCount() > 0) {
        <section class="nd-card pending-bar" style="margin-bottom: 20px;">
          <div class="pending-bar__copy">
            <span class="nd-badge nd-badge--primary">{{ pendingCount() }}</span>
            <strong>{{ 'nav.pendingCount' | t }}</strong>
          </div>
          <div class="ph-actions">
            <button type="button" class="nd-btn nd-btn--soft nd-btn--sm" (click)="catalog.decrementPending(mod.id)">
              {{ 'nav.markOneHandled' | t }}
            </button>
            <button type="button" class="nd-btn nd-btn--secondary nd-btn--sm" (click)="catalog.clearPending(mod.id)">
              {{ 'nav.clearPending' | t }}
            </button>
          </div>
        </section>
      }

      <section class="nd-card meta-grid">
        <div class="meta-item">
          <span class="nd-label">{{ 'placeholder.canonicalRoute' | t }}</span>
          <code class="nd-mono">{{ mod.route }}</code>
        </div>
        <div class="meta-item">
          <span class="nd-label">{{ 'placeholder.permissionScope' | t }}</span>
          <code class="nd-mono">{{ mod.permission }}</code>
        </div>
        <div class="meta-item">
          <span class="nd-label">{{ 'placeholder.configPath' | t }}</span>
          <code class="nd-mono">{{ mod.configurationPath }}</code>
        </div>
        <div class="meta-item">
          <span class="nd-label">{{ 'placeholder.maturityRecord' | t }}</span>
          <nd-status-badge [maturity]="mod.maturity" />
        </div>
        <div class="meta-item">
          <span class="nd-label">{{ 'placeholder.productRepo' | t }}</span>
          <code class="nd-mono">{{ mod.productPath }}</code>
        </div>
        <div class="meta-item">
          <span class="nd-label">{{ 'placeholder.themeInheritance' | t }}</span>
          <span class="nd-badge nd-badge--success">@hcc/nextdesign-theme</span>
        </div>
      </section>
    } @else {
      <div class="nd-card" style="text-align:center; padding: 40px;">
        <h2>{{ 'placeholder.notFound' | t }}</h2>
        <p class="nd-muted" style="margin: 8px 0 18px;">/{{ moduleId() }}</p>
        <a routerLink="/home" class="nd-btn nd-btn--primary">{{ 'placeholder.backHome' | t }}</a>
      </div>
    }
  `,
  styles: `
    .ph-actions {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }
    .pending-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .pending-bar__copy {
      display: inline-flex;
      align-items: center;
      gap: 10px;
    }
    .meta-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 18px;
    }
    .meta-item {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 6px;
    }
  `
})
export class ModulePlaceholderPageComponent {
  private readonly route = inject(ActivatedRoute);
  readonly catalog = inject(ModuleCatalogService);

  readonly moduleId = toSignal(
    this.route.paramMap.pipe(map((p) => (p.get('moduleId') || '').toLowerCase())),
    { initialValue: '' }
  );

  readonly module = computed(() => this.catalog.findById(this.moduleId()));
  readonly pendingCount = computed(() => this.catalog.pendingCount(this.moduleId()));
}

