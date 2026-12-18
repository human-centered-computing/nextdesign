import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import type { ModuleGuide } from './r18-module-guide';

const LABELS = {
  en: { guide: 'How to use this module', purpose: 'Purpose', role: 'Role', scope: 'Scope and responsibility',
        handoff: 'What happens next', success: 'What would show that it worked?',
        note: 'Design guidance. It does not report service availability, grant access, or confirm an outcome.' },
  tr: { guide: 'Bu modül nasıl kullanılır?', purpose: 'Amaç', role: 'Rol', scope: 'Kapsam ve sorumluluk',
        handoff: 'Sonraki adım', success: 'İşe yaradığını nasıl anlarsınız?',
        note: 'Tasarım rehberidir. Hizmet durumunu bildirmez, yetki vermez veya sonucu doğrulamaz.' },
} as const;

@Component({
  selector: 'nd-r18-module-guide',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display:block; min-inline-size:0; }
    .guide { border:1px solid var(--nd-border); border-inline-start:3px solid var(--nd-primary);
      border-radius:.65rem; padding:.75rem 1rem; margin-block:.35rem 1rem; color:var(--nd-text);
      background:var(--nd-surface); overflow-wrap:anywhere; }
    h2 { font-size:1rem; margin:0 0 .375rem; }
    p { margin:.3rem 0; }
    details { margin-block:.6rem .35rem; }
    summary { cursor:pointer; inline-size:fit-content; max-inline-size:100%; }
    summary:focus-visible { outline:2px solid currentColor; outline-offset:3px; }
    dl { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr));
      gap:.7rem 1rem; margin-block:.75rem .25rem; }
    dt { font-weight:650; }
    dd { margin:.2rem 0 0; }
    .notice { font-size:.875rem; }
  `],
  template: `
    <section class="guide" aria-labelledby="nd-module-guide-title" [attr.lang]="guide().language" dir="ltr">
      <h2 id="nd-module-guide-title"><bdi>{{ guide().module }}</bdi>: {{ labels().purpose }}</h2>
      <p>{{ guide().text.purpose }}</p>
      <details>
        <summary>{{ labels().guide }}</summary>
        <dl>
          <div><dt>{{ labels().role }}</dt><dd>{{ guide().text.role }}</dd></div>
          <div><dt>{{ labels().scope }}</dt><dd>{{ guide().text.boundary }}</dd></div>
          <div><dt>{{ labels().handoff }}</dt><dd>{{ guide().text.handoff }}</dd></div>
          <div><dt>{{ labels().success }}</dt><dd>{{ guide().text.acceptance }}</dd></div>
        </dl>
      </details>
      <p class="notice">{{ labels().note }}</p>
    </section>
  `,
})
export class R18ModuleGuideComponent {
  readonly guide = input.required<ModuleGuide>();
  protected readonly labels = computed(() => LABELS[this.guide().language]);
}
