import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { WorkspaceDetailService } from '../services/workspace-detail.service';

const labels: Record<string, readonly [string, string, string]> = {
  tr: ['Çalışma alanı görünümü', 'Sade', 'Ayrıntılı'],
  en: ['Workspace view', 'Simple', 'Detailed'],
  de: ['Arbeitsbereichsansicht', 'Einfach', 'Detailliert'],
  ar: ['عرض مساحة العمل', 'مبسّط', 'مفصّل'],
  ku: ['Dîtina qada kar', 'Sade', 'Bi hûrgulî'],
  es: ['Vista del espacio de trabajo', 'Simple', 'Detallada'],
  ja: ['ワークスペース表示', 'シンプル', '詳細'],
  'zh-CN': ['工作区视图', '简洁', '详细'],
  fr: ['Vue de l’espace de travail', 'Simple', 'Détaillée'],
  ru: ['Вид рабочего пространства', 'Простой', 'Подробный'],
};

@Component({
  selector: 'nd-workspace-detail-toggle',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="workspace-detail-toggle" role="group" [attr.aria-label]="copy()[0]">
      <button type="button" data-detail-mode="simple" [attr.aria-controls]="controls()"
        [attr.aria-pressed]="!detail.detailed()" (click)="detail.setMode('simple')">
        <span class="mode-indicator" aria-hidden="true">{{ !detail.detailed() ? '✓' : '' }}</span>{{ copy()[1] }}
      </button>
      <button type="button" data-detail-mode="detailed" [attr.aria-controls]="controls()"
        [attr.aria-pressed]="detail.detailed()" (click)="detail.setMode('detailed')">
        <span class="mode-indicator" aria-hidden="true">{{ detail.detailed() ? '✓' : '' }}</span>{{ copy()[2] }}
      </button>
    </div>`,
  styles: [`
    :host{display:inline-block;max-inline-size:100%}
    .workspace-detail-toggle{display:inline-flex;flex-wrap:wrap;gap:.2rem;padding:.18rem;border:1px solid var(--nd-module-trim,var(--nd-border,currentColor));border-radius:.75rem;background:var(--nd-module-paper,Canvas)}
    button{display:inline-flex;gap:.3rem;align-items:center;justify-content:center;min-block-size:44px;padding:.2rem .65rem;border:0;border-radius:.5rem;background:transparent;color:inherit;font:inherit;cursor:pointer}
    button[aria-pressed='true']{background:var(--nd-module-tint,var(--nd-primary-soft,Canvas));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--nd-module-accent,var(--nd-primary,currentColor)) 60%,transparent);font-weight:750}
    .mode-indicator{inline-size:.75rem;flex:none}
    button:focus-visible{outline:2px solid var(--nd-primary,currentColor);outline-offset:2px}
    @media(forced-colors:active){button[aria-pressed='true']{border:1px solid ButtonText}}
  `],
})
export class WorkspaceDetailToggle {
  readonly lang = input('en');
  readonly controls = input<string | null>(null);
  readonly detail = inject(WorkspaceDetailService);
  readonly copy = computed(() => labels[this.lang()] ?? labels['en']);
}
