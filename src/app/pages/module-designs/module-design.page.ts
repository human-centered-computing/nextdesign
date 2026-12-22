import { neighboringReviews, roadmapReview, reviewSource } from './module-roadmap-review';
import { WorkspaceDetailToggle } from '../../nextdesign/components/workspace-detail-toggle.component';
import { WorkspaceDetailService } from '../../nextdesign/services/workspace-detail.service';
import { LOCAL_MODULE_IDS, hasLocalModuleFolder } from './local-module-inventory';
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
  standalone: true, imports: [RouterLink, WorkspaceDetailToggle], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
  @if (access.allowed()) {
    <section class="designs" [class.detailed]="workspaceDetail.detailed()" [attr.lang]="lang()">
      @if (id()) {
        <a [routerLink]="base">{{ labels().back }}</a>
        @if (view(); as item) {
          @let local = item[lang()];
          @let example = lang() === 'tr' ? item.exampleTr : item.example;
          <header class="catalog-detail-head">
            <div>
              <p class="design-kicker">NextDesign <span>· {{ local.role }}</span></p><h1>{{ item.name }}</h1>
              <p class="detail-purpose">{{ local.purpose }}</p>
            </div>
            <nd-workspace-detail-toggle [lang]="lang()" controls="module-design-detail" />
          </header>
          <div class="quick-guide">
            <p><strong>{{ labels().boundary }}:</strong> {{ local.boundary }}</p>
            <a class="help-link" [routerLink]="['/nextsupport', id()]">NextSupport · {{ lang() === 'tr' ? 'Modül rehberi' : 'Module guide (Turkish)' }} →</a>
          </div>
          @if (review(); as reference) {
            <nav class="design-review-nav" [attr.aria-label]="reviewCopy().navigation">
              @if (previous(); as previousDesign) {
                <a [routerLink]="[base, previousDesign.name.toLowerCase()]" rel="prev">← {{ reviewCopy().previous }}: {{ previousDesign.name }}</a>
              }
              <a [href]="sourceUrl()" target="_blank" rel="noopener noreferrer">{{ reviewCopy().source }} ↗</a>
              @if (next(); as nextDesign) {
                <a [routerLink]="[base, nextDesign.name.toLowerCase()]" rel="next">{{ reviewCopy().next }}: {{ nextDesign.name }} →</a>
              }
            </nav>
          }
          <div class="workspace">
            <article class="panel design-sandbox" [attr.data-layout]="item.layout">
              <p class="design-kicker">{{ labels().example }} <span>· {{ layoutLabels()[item.layout] }}</span></p>
              <h2>{{ example.title }}</h2>
              @switch (item.layout) {
                @case ('table') { <table><tbody>@for (row of example.sample; track $index) { <tr><th scope="row">{{ row.label }}</th><td>{{ row.value }}</td></tr> }</tbody></table> }
                @case ('steps') { <ol class="rows steps">@for (row of example.sample; track $index) { <li><strong>{{ row.label }}</strong><span>{{ row.value }}</span></li> }</ol> }
                @case ('timeline') { <ol class="rows timeline">@for (row of example.sample; track $index) { <li><strong>{{ row.label }}</strong><span>{{ row.value }}</span></li> }</ol> }
                @case ('queue') { <ul class="rows queue">@for (row of example.sample; track $index) { <li><strong>{{ row.label }}</strong><span>{{ row.value }}</span></li> }</ul> }
                @case ('compare') { <ul class="rows compare">@for (row of example.sample; track $index) { <li><strong>{{ row.label }}</strong><span>{{ row.value }}</span></li> }</ul> }
                @default { <dl class="record">@for (row of example.sample; track $index) { <dt>{{ row.label }}</dt><dd>{{ row.value }}</dd> }</dl> }
              }
              <div class="simulation-actions">
                <button type="button" class="sample-action" aria-controls="design-simulation" [attr.aria-expanded]="sampleOpen()" (click)="toggleSample()">{{ sampleOpen() ? (lang() === 'tr' ? 'Kontrol ölçütünü gizle' : 'Hide the check criterion') : (lang() === 'tr' ? 'Kontrol ölçütünü göster' : 'Show the check criterion') }}</button>
                <span class="minor">{{ lang() === 'tr' ? 'Önizleme · Gerçek işlem değil' : 'Preview · No live action' }}</span>
              </div>
              <section id="design-simulation" class="simulation-result" [hidden]="!sampleOpen()" aria-live="polite">
                @if (sampleOpen()) {
                  <h3>{{ lang() === 'tr' ? 'Örnekte kontrol edilecekler' : 'What to check in this example' }}</h3>
                  <p>{{ local.acceptance }}</p>
                  <p class="minor">{{ lang() === 'tr' ? 'Bu bir önizleme. Gerçek işlem yapılmadı, veri gönderilmedi.' : 'This is a preview. No live action was performed and no data was sent.' }}</p>
                }
              </section>
            </article>
            <aside class="panel" id="module-design-detail" [hidden]="!workspaceDetail.detailed()" aria-labelledby="design-detail-heading">
                <h2 id="design-detail-heading">{{ lang() === 'tr' ? 'Bu tasarım nasıl değerlendirilir?' : 'How to review this design' }}</h2>
                @if (review(); as reference) {
                  <p class="review-position">{{ reviewCopy().position }} {{ reference.order }} / {{ total }}</p>
                }
                <h3>{{ labels().functions }}</h3><ul>@for (line of local.functions; track $index) { <li>{{ line }}</li> }</ul>
                <dl class="catalog-analysis">
                  <div><dt>{{ labels().action }}</dt><dd>{{ example.action }}</dd></div>
                  <div><dt>{{ labels().handoff }}</dt><dd>{{ local.handoff }}</dd></div>
                  <div><dt>{{ labels().acceptance }}</dt><dd>{{ local.acceptance }}</dd></div>
                </dl>
                @if (review(); as reference) {
                  <div class="roadmap-review">
                    <h3>{{ reviewCopy().roadmap }}</h3>
                    <p class="minor">{{ reviewCopy().disclaimer }}</p>
                    <dl class="catalog-analysis" lang="tr">
                      <div><dt>İş akışı</dt><dd>{{ reference.purpose }}</dd></div>
                      @if (reference.handoff) { <div><dt>Devir koşulu</dt><dd>{{ reference.handoff }}</dd></div> }
                      <div><dt>Sonraki doğrulama</dt><dd>{{ reference.criterion }}</dd></div>
                    </dl>
                    @if (related().length) {
                      <h4>{{ reviewCopy().contacts }}</h4><ul class="roadmap-contacts">
                        @for (contact of related(); track contact.name) { <li><a [routerLink]="[base, contact.name.toLowerCase()]">{{ contact.name }}</a></li> }
                      </ul>
                    }
                  </div>
                }
            </aside>
          </div>
        } @else { <h1>{{ labels().notFound }}</h1> }
      } @else {
        <header class="catalog-hero">
          <div class="catalog-heading">
            <div><p>NextDesign · Superadmin</p><h1>{{ labels().title }}</h1></div>
            <nd-workspace-detail-toggle [lang]="lang()" controls="module-design-catalog-detail" />
          </div>
          <p>{{ lang() === 'tr' ? 'Bu liste tasarım önizlemelerini gösterir, çalışan servisleri değil.' : 'This list shows design previews, not running services.' }}</p>
          <div id="module-design-catalog-detail" [hidden]="!workspaceDetail.detailed()">
            <p>{{ lang() === 'tr' ? 'Bir tasarımın Ayrıntılı görünümünde işlevleri, sonraki adımı ve kabul ölçütünü karşılaştırabilirsin.' : 'Open a design in Detailed view to compare functions, the next step and its acceptance criterion.' }}</p>
            <div class="catalog-coverage">
            <span><strong>{{ localCount }}</strong> {{ lang() === 'tr' ? 'yerel modül' : 'local modules' }}</span>
            <span><strong>{{ total - localCount }}</strong> {{ lang() === 'tr' ? 'ek görünüm' : 'additional views' }}</span>
            </div>
          </div>
        </header>
        <div class="catalog-scopes" role="group" [attr.aria-label]="lang() === 'tr' ? 'Tasarım kapsamı' : 'Design scope'">
          <button type="button" data-scope="all" [attr.aria-pressed]="scope() === 'all'" (click)="scope.set('all')">{{ lang() === 'tr' ? 'Tümü' : 'All' }}</button>
          <button type="button" data-scope="local" [attr.aria-pressed]="scope() === 'local'" (click)="scope.set('local')">{{ lang() === 'tr' ? 'Yerel modüller' : 'Local modules' }}</button>
          <button type="button" data-scope="extra" [attr.aria-pressed]="scope() === 'extra'" (click)="scope.set('extra')">{{ lang() === 'tr' ? 'Ek görünümler' : 'Additional views' }}</button>
        </div>
        <label class="search">{{ labels().search }}<input type="search" [value]="query()" (input)="query.set($any($event.target).value)"></label>
        <p role="status" aria-atomic="true">{{ labels().count }} {{ filtered().length }} / {{ total }}</p>
        <ul class="catalog">
          @for (item of filtered(); track item.name) {
            <li><a [routerLink]="[base, item.name.toLowerCase()]"><strong>{{ item.name }}</strong>
              <span>{{ item[lang()].purpose }}</span>
              <small [hidden]="!workspaceDetail.detailed()">{{ localModule(item.name) ? (lang() === 'tr' ? 'Yerel modül' : 'Local module') : labels().support }} · {{ layoutLabels()[item.layout] }}</small>
            </a></li>
          } @empty { <li>{{ labels().empty }}</li> }
        </ul>
      }
    </section>
  }
  `,
  styles: [`
    :host{display:block}
    :host-context(.nd-shell) nd-workspace-detail-toggle{display:none}
    [hidden]{display:none!important}
    .designs{max-width:82rem;margin:auto;padding:clamp(1rem,2.5vw,2rem);overflow-wrap:anywhere}
    header{margin-block:1rem 1.5rem}h1{margin:.25rem 0;font-size:clamp(1.65rem,3.5vw,2.6rem)}h2{font-size:1.2rem;margin-block-start:0}
    .catalog-detail-head{padding:clamp(1rem,3vw,2rem);border:1px solid var(--nd-border,currentColor);border-radius:var(--nd-radius-lg,.8rem);background:var(--nd-surface,Canvas);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:.6rem}
    .design-kicker{font-size:.82rem;font-weight:750;letter-spacing:.025em;margin:.1rem 0 .65rem}
    .design-kicker span,.detail-purpose{opacity:.84}.detail-purpose{max-width:62ch;margin:.45rem 0}
    .workspace{grid-template-columns:minmax(0,1fr);align-items:start}
    .detailed .workspace{grid-template-columns:minmax(0,1.65fr) minmax(0,1fr)}
    .catalog-heading,.quick-guide{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.35rem 1rem}
    .quick-guide{margin-block:.6rem}
    .quick-guide p{max-inline-size:65ch;margin-block:.35rem}
    .design-sandbox{border-block-start:3px solid var(--nd-primary,currentColor)}
    .simulation-actions{display:flex;align-items:center;flex-wrap:wrap;gap:.65rem;margin-block-start:1rem}
    .sample-action{font:inherit;font-weight:650;background:var(--nd-surface,Canvas);color:inherit;min-height:44px;padding:.55rem .8rem;border:1px solid currentColor;border-radius:.55rem;cursor:pointer}
    .sample-action:focus-visible{outline:2px solid currentColor;outline-offset:3px}
    .simulation-result{border-inline-start:3px solid var(--nd-primary,currentColor);margin-block-start:1rem;padding:.55rem .8rem;background:color-mix(in srgb,currentColor 6%,transparent)}
    .simulation-result h3,.simulation-result p{margin:.35rem 0}
    .help-link{display:inline-flex;min-block-size:44px;align-items:center;color:inherit}
    @media(max-width:800px){.detailed .workspace{grid-template-columns:minmax(0,1fr)}}
    .catalog-analysis{display:grid;gap:.65rem}
    .catalog-analysis dt{font-weight:700}
    .catalog-analysis dd{margin:0}
    .catalog-hero{padding:clamp(1rem,3vw,2rem);border-radius:var(--nd-radius-lg,.8rem);border:1px solid var(--nd-border,currentColor);background:var(--nd-surface,Canvas)}
    .design-review-nav,.roadmap-contacts{display:flex;align-items:center;gap:.4rem .8rem;flex-wrap:wrap;margin-block:.5rem 1rem}
    .design-review-nav a,.roadmap-contacts a{color:inherit;min-block-size:44px;display:inline-flex;align-items:center}
    .design-review-nav a[rel='next']{margin-inline-start:auto}
    .roadmap-review{border-block-start:1px solid var(--nd-border,currentColor);margin-block-start:1rem;padding-block-start:.5rem}
    .roadmap-contacts{padding:0;list-style:none}
    .catalog-coverage,.catalog-scopes{display:flex;flex-wrap:wrap;gap:.45rem;margin-block:.75rem}
    .catalog-coverage span,.catalog-scopes button{border:1px solid var(--nd-border,currentColor);border-radius:.55rem;padding:.4rem .65rem}
    .catalog-scopes button{min-height:44px;font:inherit;background:var(--nd-surface,Canvas);color:inherit;cursor:pointer}
    .catalog-scopes button[aria-pressed='true']{outline:2px solid var(--nd-primary,currentColor);outline-offset:-2px}
    .catalog-scopes button:focus-visible{outline:2px solid currentColor;outline-offset:2px}
    .minor,header>p,small{opacity:.82}.search{display:grid;gap:.45rem;max-width:37rem;font-weight:650}
    input{font:inherit;color:inherit;background:transparent;border:1px solid currentColor;border-radius:.55rem;padding:.65rem}
    .workspace{display:grid;gap:1rem}.catalog{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,19rem),1fr))}
    .catalog{list-style:none;padding:0}.designs:not(.detailed) .catalog{gap:.6rem}
    .designs:not(.detailed) .catalog a{padding:.75rem .9rem;gap:.25rem}.catalog a,.panel{border:1px solid color-mix(in srgb,currentColor 28%,transparent);border-radius:.8rem;padding:1.15rem;background:color-mix(in srgb,currentColor 4%,transparent)}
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
  readonly workspaceDetail = inject(WorkspaceDetailService);
  private readonly i18n = inject(I18nService);
  private readonly route = inject(ActivatedRoute);
  private readonly params = toSignal(this.route.paramMap);
  readonly id = computed(() => this.params()?.get('moduleDesignId'));
  readonly view = computed(() => MODULE_DESIGN_BY_ID.get(this.id() ?? ''));
  private readonly openSampleId = signal<string | null>(null);
  readonly sampleOpen = computed(() => !!this.id() && this.openSampleId() === this.id());
  toggleSample(): void { this.openSampleId.set(this.sampleOpen() ? null : this.id() ?? null); }

  readonly review = computed(() => roadmapReview(this.id() ?? ''));
  readonly sourceUrl = computed(() => { const value = this.review(); return value ? reviewSource(value) : null; });
  private readonly neighbors = computed(() => neighboringReviews(this.id() ?? ''));
  readonly previous = computed(() => MODULE_DESIGN_BY_ID.get(this.neighbors().previous ?? ''));
  readonly next = computed(() => MODULE_DESIGN_BY_ID.get(this.neighbors().next ?? ''));
  readonly related = computed(() => (this.review()?.contacts ?? []).flatMap(id => {
    const design = MODULE_DESIGN_BY_ID.get(id);
    return design ? [design] : [];
  }));
  readonly reviewCopy = computed(() => this.lang() === 'tr' ? {
    position: 'İnceleme sırası', navigation: 'Modülleri sırayla incele', previous: 'Önceki', next: 'Sonraki',
    source: 'NextRoadmap kaynağı', roadmap: 'NextRoadmap incelemesi', contacts: 'İlişkili tasarımlar',
    disclaimer: 'Bu maddeler tasarımın kabul koşullarıdır; çalışan servis veya tamamlanmış kullanıcı testi değildir.',
  } : {
    position: 'Review position', navigation: 'Review modules in order', previous: 'Previous', next: 'Next',
    source: 'NextRoadmap source', roadmap: 'NextRoadmap review', contacts: 'Related designs',
    disclaimer: 'These are design acceptance criteria, not proof of a running service or completed user testing.',
  });
  readonly lang = computed(() => this.i18n.lang() === 'tr' ? 'tr' : 'en');
  readonly labels = computed(() => copy[this.lang()]);
  readonly layoutLabels = computed(() => layouts[this.lang()]);
  readonly base = MODULE_DESIGN_ROUTE;
  readonly total = MODULE_DESIGNS.length;
  readonly query = signal('');
  readonly scope = signal<'all' | 'local' | 'extra'>('all');
  readonly localCount = LOCAL_MODULE_IDS.length;
  localModule(name: string): boolean { return hasLocalModuleFolder(name.toLowerCase()); }
  private searchKey(value: string): string {
    return value.toLocaleLowerCase(this.lang()).normalize('NFD').replace(/\p{Diacritic}/gu, '').replaceAll('ı', 'i');
  }
  readonly filtered = computed(() => {
    const q = this.searchKey(this.query().trim());
    const scope = this.scope();
    return MODULE_DESIGNS.filter(view => {
      if (scope !== 'all' && (scope === 'local') !== this.localModule(view.name)) return false;
      return !q || [view.name, view[this.lang()].purpose, ...view[this.lang()].functions].some(s => this.searchKey(s).includes(q));
    });
  });
}
