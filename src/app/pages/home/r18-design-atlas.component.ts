import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { R18_DESIGN_VIEWS } from './r18-design-atlas.data';

const copy = {
  en: {
    title:'Module design atlas', intro:'66 design views (60 catalogue and 6 supporting surfaces). These specifications do not show which services are installed or running.',
    search:'Find a design by name or purpose', empty:'No matching designs.', count:'Matching designs:', core:'Catalogue design', extra:'Supporting design',
    functions:'What it does', boundary:'Responsibility boundary', handoff:'Next step or handoff', acceptance:'Design acceptance criterion', sample:'Synthetic design example', action:'Planned action', field:'Field', value:'Example value', layout:'Design layout',
  },
  tr: {
    title:'Modül tasarım atlası', intro:'66 tasarım görünümü (60 katalog, 6 tamamlayıcı). Bu tasarımlar hangi servislerin kurulu veya çalışır olduğunu göstermez.',
    search:'Ada veya amaca göre tasarım ara', empty:'Eşleşen tasarım yok.', count:'Eşleşen tasarım sayısı:', core:'Katalog tasarımı', extra:'Tamamlayıcı tasarım',
    functions:'İşlevler', boundary:'Sorumluluk sınırı', handoff:'Sonraki adım ve devir', acceptance:'Tasarım kabul ölçütü', sample:'Kurgusal tasarım örneği', action:'Tasarlanan eylem', field:'Alan', value:'Örnek değer', layout:'Tasarım yerleşimi',
  },
};
const layouts = {
  en:{queue:'Queue',compare:'Comparison',record:'Record',table:'Table',steps:'Steps',timeline:'Timeline'},
  tr:{queue:'İş sırası',compare:'Karşılaştırma',record:'Kayıt',table:'Tablo',steps:'Adımlar',timeline:'Zaman çizelgesi'},
};

@Component({
  selector: 'nd-r18-design-atlas',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <details class="atlas" [attr.lang]="language()" (toggle)="atlasOpen.set(details.open)" #details>
      <summary>{{ labels().title }} <span class="nd-badge">{{ total }}</span></summary>
      @if (atlasOpen()) {
        <p class="atlas-intro">{{ labels().intro }}</p>
        <label class="atlas-search">
          {{ labels().search }}
          <input type="search" [value]="query()" (input)="query.set($any($event.target).value)">
        </label>
        <p class="atlas-count" role="status" aria-atomic="true">{{ labels().count }} {{ filtered().length }}</p>
        <div class="atlas-grid">
          @for (view of filtered(); track view.name) {
            @let design = view[language()];
            <details class="atlas-card">
              <summary class="atlas-card-summary">
                <strong>{{ view.name }}</strong> · {{ design.role }}
                <span class="atlas-purpose">{{ design.purpose }}</span>
              </summary>
              <div class="atlas-detail">
                <span class="nd-badge">{{ view.kind === 'catalog' ? labels().core : labels().extra }}</span>
                <dl>
                  <dt>{{ labels().functions }}</dt>
                  <dd><ul>@for (item of design.functions; track $index) {<li>{{ item }}</li>}</ul></dd>
                  <dt>{{ labels().boundary }}</dt><dd>{{ design.boundary }}</dd>
                  <dt>{{ labels().handoff }}</dt><dd>{{ design.handoff }}</dd>
                  <dt>{{ labels().acceptance }}</dt><dd>{{ design.acceptance }}</dd>
                </dl>
                <div class="atlas-example" [attr.data-layout]="view.layout">
                  <p class="atlas-example-type">{{ labels().sample }} · {{ layoutLabels()[view.layout] }}</p>
                  <p class="atlas-example-title" lang="en"><strong>{{ view.example.title }}</strong></p>
                  @switch (view.layout) {
                    @case ('table') {
                      <table>
                        <thead><tr><th scope="col">{{ labels().field }}</th><th scope="col">{{ labels().value }}</th></tr></thead>
                        <tbody lang="en">@for (item of view.example.sample; track $index) {
                          <tr><th scope="row">{{ item.label }}</th><td>{{ item.value }}</td></tr>
                        }</tbody>
                      </table>
                    }
                    @case ('record') {
                      <dl class="example-record" lang="en">@for (item of view.example.sample; track $index) {
                        <dt>{{ item.label }}</dt><dd>{{ item.value }}</dd>
                      }</dl>
                    }
                    @case ('compare') {
                      <ul class="example-compare" lang="en">@for (item of view.example.sample; track $index) {
                        <li><strong>{{ item.label }}</strong><span>{{ item.value }}</span></li>
                      }</ul>
                    }
                    @case ('queue') {
                      <ul class="example-queue" lang="en">@for (item of view.example.sample; track $index) {
                        <li><strong>{{ item.label }}</strong><span>{{ item.value }}</span></li>
                      }</ul>
                    }
                    @case ('steps') {
                      <ol class="example-steps" lang="en">@for (item of view.example.sample; track $index) {
                        <li><strong>{{ item.label }}</strong><span>{{ item.value }}</span></li>
                      }</ol>
                    }
                    @case ('timeline') {
                      <ol class="example-timeline" lang="en">@for (item of view.example.sample; track $index) {
                        <li><strong>{{ item.label }}</strong><span>{{ item.value }}</span></li>
                      }</ol>
                    }
                  }
                  <p>{{ labels().action }}: <span lang="en">{{ view.example.action }}</span></p>
                </div>
              </div>
            </details>
          } @empty {
            <p class="atlas-empty">{{ labels().empty }}</p>
          }
        </div>
      }
    </details>
  `,
  styles: `
    .atlas { margin-block-start:1rem; border:1px solid var(--nd-border); padding:.85rem 1rem; border-radius:12px; color:var(--nd-text) }
    summary { cursor:pointer; line-height:1.5; overflow-wrap:anywhere }
    summary:focus-visible,.atlas-search input:focus-visible { outline:2px solid currentColor; outline-offset:2px }
    .atlas-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,21rem),1fr)); align-items:start; gap:.65rem }
    .atlas-card { border:1px solid var(--nd-border); background:var(--nd-bg-subtle); min-width:0; border-radius:10px }
    .atlas-card-summary,.atlas-detail { padding:.6rem .75rem }
    .atlas-card-summary strong,.atlas-detail dt { font-weight:700 }
    .atlas-purpose { display:block; color:var(--nd-text-secondary); margin-block-start:.25rem }
    .atlas-detail { border-block-start:1px solid var(--nd-border); overflow-wrap:anywhere }
    .atlas-detail dd { margin:0 0 .65rem }
    .atlas-detail ul { margin:0; padding-inline-start:1.1rem }
    .atlas-search { display:grid; gap:.35rem; max-width:29rem }
    .atlas-search input { width:100%; min-width:0; color:inherit; background:var(--nd-bg-subtle); border:1px solid var(--nd-border); border-radius:8px; padding:.45rem .6rem }
    .atlas-intro,.atlas-count { margin-block:.6rem; color:var(--nd-text-secondary) }
    .atlas-example { border-block-start:1px solid var(--nd-border); margin-block-start:.75rem; padding-block-start:.6rem }
    .atlas-example p { margin-block:.3rem }
    .atlas-example-type { color:var(--nd-text-secondary); font-size:.875rem }
    .atlas-example table { width:100%; table-layout:fixed; text-align:start; border-collapse:collapse }
    .atlas-example th,.atlas-example td { text-align:start; vertical-align:top; padding:.3rem; border-block-end:1px solid var(--nd-border) }
    .atlas-example li strong + span { display:block; font-weight:400 }
    .atlas-detail .example-compare { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,8rem),1fr)); gap:.35rem }
    .atlas-detail :is(.example-compare,.example-queue) { list-style:none; padding:0 }
    .example-compare li { padding:.35rem; border:1px solid var(--nd-border); border-radius:6px; min-width:0 }
    .example-queue li { padding-block:.25rem; border-block-end:1px solid var(--nd-border) }
    .atlas-detail .example-timeline { list-style:none; padding-inline-start:.65rem; border-inline-start:2px solid var(--nd-border) }
    .atlas-detail .example-steps { padding-inline-start:1.35rem }
    .example-timeline li,.example-steps li { margin-block:.35rem }
  `,
})
export class R18DesignAtlasComponent {
  readonly locale = input<string>('en');
  readonly language = computed(() => this.locale() === 'tr' ? 'tr' : 'en');
  readonly labels = computed(() => copy[this.language()]);
  readonly layoutLabels = computed(() => layouts[this.language()]);
  readonly atlasOpen = signal(false);
  readonly query = signal('');
  readonly total = R18_DESIGN_VIEWS.length;
  readonly filtered = computed(() => {
    const language = this.language();
    const fold = (value:string) => value.toLocaleLowerCase(language).normalize('NFKD').replace(/\p{M}/gu,'');
    const words = fold(this.query()).trim().split(/\s+/).filter(Boolean);
    if (!words.length) return R18_DESIGN_VIEWS;
    return R18_DESIGN_VIEWS.filter(view => {
      const design = view[language];
      const haystack = fold([view.name,design.role,design.purpose].join(' '));
      return words.every(word => haystack.includes(word));
    });
  });
}
