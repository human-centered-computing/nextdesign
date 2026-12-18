import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { MODULE_DESIGNS, MODULE_DESIGN_BY_ID } from './module-design.registry';
import { ModuleDesignAccess, MODULE_DESIGN_ROUTE } from './module-design-access';

const copy = {
  tr: { title: 'Modül tasarımları', subtitle: '60 katalog tasarımı ve 6 tamamlayıcı görünüm. Bunlar deneyebileceğin tasarım önizlemeleri; çalışan servis listesi değil.', search: 'Ada, amaca veya işleve göre ara', count: 'Eşleşen tasarım:', empty: 'Eşleşen tasarım yok.', back: 'Tüm modül tasarımları', purpose: 'Amaç', functions: 'İşlevler', boundary: 'Sorumluluk sınırı', handoff: 'Sonraki adım', acceptance: 'Kabul ölçütü', example: 'Örnek ekran · test verisi', action: 'Tasarlanan eylem', notFound: 'Bu modül tasarımı bulunamadı.', support: 'Tamamlayıcı görünüm' },
  en: { title: 'Module designs', subtitle: '60 catalog designs and 6 supporting views. These are design previews, not a list of running services.', search: 'Search by name, purpose or function', count: 'Matching designs:', empty: 'No matching designs.', back: 'All module designs', purpose: 'Purpose', functions: 'Functions', boundary: 'Responsibility boundary', handoff: 'Next step', acceptance: 'Acceptance criterion', example: 'Sample screen · test data', action: 'Proposed action', notFound: 'This module design was not found.', support: 'Supporting view' },
};
const layouts = {
  tr: {queue:'İş sırası',compare:'Karşılaştırma',record:'Kayıt',table:'Tablo',steps:'Adımlar',timeline:'Zaman çizelgesi'},
  en: {queue:'Queue',compare:'Comparison',record:'Record',table:'Table',steps:'Steps',timeline:'Timeline'},
};

@Component({
  standalone: true, imports: [RouterLink], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
  @if (access.allowed()) {
    <section class="designs" [attr.lang]="lang()">
      @if (id()) {
        <a [routerLink]="base">{{ labels().back }}</a>
        @if (view(); as item) {
          @let local = item[lang()];
          <header><p>NextDesign · {{ local.role }}</p><h1>{{ item.name }}</h1></header>
          <div class="workspace">
            <article class="panel">
              <h2>{{ labels().example }} · {{ layoutLabels()[item.layout] }}</h2>
              <strong lang="en">{{ item.example.title }}</strong>
              @switch (item.layout) {
                @case ('table') { <table lang="en"><tbody>@for (row of item.example.sample; track $index) { <tr><th scope="row">{{ row.label }}</th><td>{{ row.value }}</td></tr> }</tbody></table> }
                @case ('steps') { <ol class="rows steps" lang="en">@for (row of item.example.sample; track $index) { <li><strong>{{ row.label }}</strong><span>{{ row.value }}</span></li> }</ol> }
                @case ('timeline') { <ol class="rows timeline" lang="en">@for (row of item.example.sample; track $index) { <li><strong>{{ row.label }}</strong><span>{{ row.value }}</span></li> }</ol> }
                @case ('queue') { <ul class="rows queue" lang="en">@for (row of item.example.sample; track $index) { <li><strong>{{ row.label }}</strong><span>{{ row.value }}</span></li> }</ul> }
                @case ('compare') { <ul class="rows compare" lang="en">@for (row of item.example.sample; track $index) { <li><strong>{{ row.label }}</strong><span>{{ row.value }}</span></li> }</ul> }
                @default { <dl class="record" lang="en">@for (row of item.example.sample; track $index) { <dt>{{ row.label }}</dt><dd>{{ row.value }}</dd> }</dl> }
              }
              <p class="minor">{{ labels().action }}: <span lang="en">{{ item.example.action }}</span></p>
            </article>
            <aside class="panel">
              <h2>{{ labels().purpose }}</h2><p>{{ local.purpose }}</p>
              <h3>{{ labels().functions }}</h3><ul>@for (line of local.functions; track $index) { <li>{{ line }}</li> }</ul>
              <details><summary>{{ labels().boundary }}</summary><p>{{ local.boundary }}</p></details>
              <details><summary>{{ labels().handoff }}</summary><p>{{ local.handoff }}</p></details>
              <details><summary>{{ labels().acceptance }}</summary><p>{{ local.acceptance }}</p></details>
            </aside>
          </div>
        } @else { <h1>{{ labels().notFound }}</h1> }
      } @else {
        <header><p>NextDesign · Superadmin</p><h1>{{ labels().title }}</h1><p>{{ labels().subtitle }}</p></header>
        <label class="search">{{ labels().search }}<input type="search" [value]="query()" (input)="query.set($any($event.target).value)"></label>
        <p role="status" aria-atomic="true">{{ labels().count }} {{ filtered().length }} / {{ total }}</p>
        <ul class="catalog">
          @for (item of filtered(); track item.name) {
            <li><a [routerLink]="[base, item.name.toLowerCase()]"><strong>{{ item.name }}</strong>
              <span>{{ item[lang()].purpose }}</span>
              @if (item.kind === 'additional') { <small>{{ labels().support }}</small> }
            </a></li>
          } @empty { <li>{{ labels().empty }}</li> }
        </ul>
      }
    </section>
  }
  `,
  styles: [`
    :host{display:block}.designs{max-width:82rem;margin:auto;padding:clamp(1rem,2.5vw,2rem);overflow-wrap:anywhere}
    header{margin-block:1rem 1.5rem}h1{margin:.25rem 0;font-size:clamp(1.65rem,3.5vw,2.6rem)}h2{font-size:1.2rem;margin-block-start:0}
    .minor,header>p,small{opacity:.82}.search{display:grid;gap:.45rem;max-width:37rem;font-weight:650}
    input{font:inherit;color:inherit;background:transparent;border:1px solid currentColor;border-radius:.55rem;padding:.65rem}
    .catalog,.workspace{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,19rem),1fr))}
    .catalog{list-style:none;padding:0}.catalog a,.panel{border:1px solid color-mix(in srgb,currentColor 28%,transparent);border-radius:.8rem;padding:1.15rem;background:color-mix(in srgb,currentColor 4%,transparent)}
    .catalog a{display:grid;gap:.45rem;height:100%;color:inherit;text-decoration:none;box-sizing:border-box}
    .catalog a:hover{background:color-mix(in srgb,currentColor 9%,transparent)}a:focus-visible,input:focus-visible,summary:focus-visible{outline:2px solid currentColor;outline-offset:3px}
    .rows{padding-inline-start:1.4rem}.rows li, .record dd, td, th{padding:.5rem}.rows li span{display:block}
    .rows.compare{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,8rem),1fr));list-style:none;padding:0;gap:.5rem}
    .rows.compare li,.rows.queue li{border:1px solid color-mix(in srgb,currentColor 25%,transparent);border-radius:.45rem}
    .rows.timeline li{border-inline-start:2px solid currentColor;margin-block:.35rem}.record dt{font-weight:650}
    table{border-collapse:collapse;width:100%;text-align:start}tr{border-bottom:1px solid color-mix(in srgb,currentColor 25%,transparent)}
    details{margin-block:.6rem}summary{cursor:pointer}
  `],
})
export class ModuleDesignPage {
  readonly access = inject(ModuleDesignAccess);
  private readonly i18n = inject(I18nService);
  private readonly route = inject(ActivatedRoute);
  private readonly params = toSignal(this.route.paramMap);
  readonly id = computed(() => this.params()?.get('moduleDesignId'));
  readonly view = computed(() => MODULE_DESIGN_BY_ID.get(this.id() ?? ''));
  readonly lang = computed(() => this.i18n.lang() === 'tr' ? 'tr' : 'en');
  readonly labels = computed(() => copy[this.lang()]);
  readonly layoutLabels = computed(() => layouts[this.lang()]);
  readonly base = MODULE_DESIGN_ROUTE;
  readonly total = MODULE_DESIGNS.length;
  readonly query = signal('');
  readonly filtered = computed(() => {
    const q = this.query().trim().toLocaleLowerCase(this.lang());
    return !q ? MODULE_DESIGNS : MODULE_DESIGNS.filter(view =>
      [view.name, view[this.lang()].purpose, ...view[this.lang()].functions].some(s => s.toLocaleLowerCase(this.lang()).includes(q)),
    );
  });
}
