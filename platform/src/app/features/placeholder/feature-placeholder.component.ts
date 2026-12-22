import { Component, computed, inject, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { I18nService } from '../../core/i18n/i18n.service';
import { moduleDesignCopy } from '../../../../../src/app/nextdesign/layout/module-design-copy';
import { EmptyStateComponent } from '../../shared/ui/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../shared/ui/page-header/page-header.component';
import { StatusBadgeComponent } from '../../shared/ui/status-badge/status-badge.component';

@Component({
  selector: 'nl-feature-placeholder',
  standalone: true,
  imports: [PageHeaderComponent, EmptyStateComponent, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <section class="feature-page">
      <nl-page-header
        [eyebrow]="isTurkish() ? 'NextLife modülü' : 'NextLife module'"
        [title]="title"
        [description]="guide()?.[1] ?? (isTurkish() ? 'Bu modül geliştirme aşamasında.' : 'This module is in development.')"
      >
        <nl-status-badge [label]="isTurkish() ? 'Hazırlanıyor' : 'In development'" tone="info" />
      </nl-page-header>

      @if (guide(); as design) {
        <section class="placeholder-guide" [attr.lang]="isTurkish() ? 'tr' : 'en'" dir="ltr">
          <h2>{{ isTurkish() ? 'Kapsam ve başarı ölçütü' : 'Scope and success criteria' }}</h2>
          <p>{{ design[2] }}</p>
          <p><strong>{{ isTurkish() ? 'Tasarımda doğrulanacak:' : 'What to verify:' }}</strong> {{ design[3] }}</p>
        </section>
      }
      <nl-empty-state
        icon="NX"
        [title]="isTurkish() ? 'Henüz işlem yapılamıyor' : 'Actions are not available yet'"
        [description]="isTurkish() ? 'Bu ekran yalnızca modülün amaçlanan kapsamını gösterir; kayıt oluşturmaz.' : 'This screen describes the planned scope only; it does not create records.'"
      />
    </section>
  `,
  styles: [`.placeholder-guide { border-inline-start:4px solid var(--nd-primary); border-radius:var(--nd-radius-lg); padding:1rem; margin-block:.8rem; background:var(--nd-surface); color:var(--nd-text); overflow-wrap:anywhere; } .placeholder-guide h2 {font-size:1.05rem;margin:0 0 .45rem;} .placeholder-guide p {margin:.4rem 0;}`],
})
export class FeaturePlaceholderComponent {
  private readonly route = inject(ActivatedRoute);
  readonly language = inject(I18nService).language;
  readonly isTurkish = computed(() => this.language() === 'tr');
  readonly guide = computed(() => moduleDesignCopy(this.route.snapshot.routeConfig?.path ?? '', this.language()));
  readonly title = this.route.snapshot.data['title'] ?? 'NextLife Modülü';
}

