import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { I18nService, type AppLanguage } from '../../core/i18n/i18n.service';

export type StatusPanelKind = 'error' | 'warning' | 'success' | 'loading' | 'empty';
const labels: Record<AppLanguage, readonly string[]> = {
  tr: ['Hata', 'Uyarı', 'Başarılı', 'Yükleniyor', 'Sonuç yok'],
  en: ['Error', 'Warning', 'Success', 'Loading', 'No results'],
  de: ['Fehler', 'Warnung', 'Erfolgreich', 'Wird geladen', 'Keine Ergebnisse'],
  ar: ['خطأ', 'تحذير', 'تم بنجاح', 'جارٍ التحميل', 'لا توجد نتائج'],
  ku: ['Çewtî', 'Hişyarî', 'Serkeftî', 'Tê barkirin', 'Encam tune'],
  es: ['Error', 'Advertencia', 'Completado', 'Cargando', 'Sin resultados'],
  'zh-CN': ['错误', '警告', '成功', '加载中', '无结果'],
  ja: ['エラー', '警告', '成功', '読み込み中', '結果なし'],
};
const kinds: readonly StatusPanelKind[] = ['error', 'warning', 'success', 'loading', 'empty'];

@Component({
  selector: 'nd-status-panel',
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-kind]': 'kind()' },
  template: `
    <ng-template #heading>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
            @switch (kind()) {
              @case ('error') { <circle cx="12" cy="12" r="9"/><path d="m9 9 6 6m0-6-6 6"/> }
              @case ('warning') { <path d="m12 3 10 17H2L12 3Zm0 6v4m0 3h.01"/> }
              @case ('success') { <circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/> }
              @case ('loading') { <path d="M12 3a9 9 0 1 1-9 9m9-5v5l3 2"/> }
              @case ('empty') { <path d="M4 6h16v12H4zm4 6h8"/> }
            }
          </svg>
          <span>{{ label() }}</span>
    </ng-template>
    <ng-template #body>
      <div class="panel-content"><ng-content /></div>
    </ng-template>
    <ng-template #actions><ng-content select="[panel-actions]" /></ng-template>
    <div class="panel-frame">
      @if (kind() === 'warning' && summary()) {
        <details>
          <summary>
            <span class="panel-heading">
              <ng-container *ngTemplateOutlet="heading" />
              <svg class="chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" focusable="false"><path d="m4 6 4 4 4-4" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
            <span class="panel-content visible-summary" [attr.role]="live() ? 'status' : null">{{ summary() }}</span>
          </summary>
          <ng-container *ngTemplateOutlet="body" />
        </details>
      } @else {
        <div [attr.role]="live() ? (kind() === 'error' ? 'alert' : 'status') : null">
          <div class="panel-heading"><ng-container *ngTemplateOutlet="heading" /></div>
          <ng-container *ngTemplateOutlet="body" />
        </div>
        <div class="panel-actions"><ng-container *ngTemplateOutlet="actions" /></div>
      }
    </div>
  `,
  styleUrl: './panel-frame.css',
  styles: [`
    :host{--panel-tone:#52606d}
    :host([data-kind="error"]){--panel-tone:#b51e2e}
    :host([data-kind="warning"]){--panel-tone:#a96108}
    :host([data-kind="success"]){--panel-tone:#137249}
    :host([data-kind="loading"]){--panel-tone:#26679e}
    .panel-heading{font-size:.85rem;font-weight:700;border-block-end:1px solid var(--nd-border,#b8c9c5)}
    svg{inline-size:1.15rem;block-size:1.15rem;flex:none}
    summary{cursor:pointer;list-style:none}
    summary::-webkit-details-marker{display:none}
    summary:focus-visible{outline:2px solid var(--panel-tone);outline-offset:-3px}
    .chevron{position:absolute;inset-inline-end:.7rem}
    details[open] .chevron{transform:rotate(180deg)}
    .visible-summary{display:block}
    details[open] .panel-content:not(.visible-summary){border-block-start:1px solid var(--nd-border,#b8c9c5)}
    .panel-actions:empty{display:none}
    .panel-actions{padding:0 clamp(.75rem,2vw,1.05rem) .85rem}
  `],
})
export class StatusPanelComponent {
  readonly kind = input.required<StatusPanelKind>();
  readonly live = input(true);
  readonly summary = input('');
  private readonly i18n = inject(I18nService);
  protected readonly label = computed(() => labels[this.i18n.language()][kinds.indexOf(this.kind())]);
}
