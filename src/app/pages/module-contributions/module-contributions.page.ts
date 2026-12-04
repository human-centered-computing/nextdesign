import { HttpClient, HttpContext } from '@angular/common/http';
import { Component, computed, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, combineLatest, distinctUntilChanged, map, of, startWith, switchMap } from 'rxjs';
import { SKIP_GLOBAL_ERROR_TOAST } from '@platform/core/http/api-error.interceptor';
import { TranslatePipe } from '../../nextdesign/pipes/t.pipe';
import { ModuleCatalogService } from '../../nextdesign/services/module-catalog.service';

type Item = { id: string; title: string; contributor?: string; reportId?: string };
type State = { kind: 'loading' | 'unknown' | 'ready' | 'unavailable'; items: Item[] };
const state = (kind: State['kind'], items: Item[] = []): State => ({ kind, items });
const isId = (v: unknown): v is string => typeof v === 'string' && /^[a-z0-9][a-z0-9_-]{0,79}$/i.test(v);

export function readVisibleItems(payload: unknown, moduleId: string, reports: boolean): State {
  if (!payload || typeof payload !== 'object') return state('unavailable');
  const view = payload as { moduleId?: unknown; items?: unknown };
  if (view.moduleId !== moduleId || !Array.isArray(view.items)) return state('unavailable');
  const safe: Item[] = [];
  const ids = new Set<string>();
  for (const v of view.items) {
    if (!v || typeof v !== 'object') continue;
    const item = v as Record<string, unknown>;
    if (!isId(item['id']) || ids.has(item['id']) || typeof item['title'] !== 'string' || !item['title'].trim()) continue;
    if (reports && !isId(item['reportId'])) continue;
    ids.add(item['id']);
    safe.push({ id: item['id'], title: item['title'], contributor: !reports && typeof item['displayContributor'] === 'string' ? item['displayContributor'] : undefined, reportId: reports ? item['reportId'] as string : undefined });
  }
  return state('ready', safe);
}

@Component({
  standalone: true,
  imports: [RouterLink, TranslatePipe],
  template: `
    <h1>{{ 'contrib.title' | t }} · {{ moduleName() }}</h1>
    @if (view().contributions.kind === 'unknown') {
      <p>{{ 'contrib.unknown' | t }}</p>
    } @else {
      <section aria-labelledby="visible-contributions">
        <h2 id="visible-contributions">{{ 'footer.contributions' | t }}</h2>
        @switch (view().contributions.kind) {
          @case ('loading') { <p role="status">{{ 'contrib.loading' | t }}</p> }
          @case ('unavailable') { <p role="status">{{ 'contrib.unavailable' | t }}</p> }
          @case ('ready') {
            <ul>
              @for (item of view().contributions.items; track item.id) {
                <li>{{ item.title }} @if (item.contributor) { <span>· {{ item.contributor }}</span> }</li>
              } @empty { <li>{{ 'contrib.empty' | t }}</li> }
            </ul>
          }
        }
      </section>
      <section aria-labelledby="visible-reports">
        <h2 id="visible-reports">{{ 'contrib.reports' | t }} · Next Report</h2>
        @switch (view().reports.kind) {
          @case ('loading') { <p role="status">{{ 'contrib.loading' | t }}</p> }
          @case ('unavailable') { <p role="status">{{ 'contrib.reportsUnavailable' | t }}</p> }
          @case ('ready') {
            <ul>
              @for (report of view().reports.items; track report.id) {
                <li><a [routerLink]="['/nextreport']" [queryParams]="{report: report.reportId}">{{ report.title }}</a></li>
              } @empty { <li>{{ 'contrib.reportsEmpty' | t }}</li> }
            </ul>
          }
        }
      </section>
    }
  `
})
export class ModuleContributionsPage {
  readonly moduleId = input('');
  private readonly http = inject(HttpClient);
  private readonly catalog = inject(ModuleCatalogService);
  private readonly selected = computed(() => {
    const id = this.moduleId();
    if (!this.catalog.loaded()) return '';
    return isId(id) && (id === 'nextdesign' || this.catalog.findById(id)) ? id : null;
  });
  readonly moduleName = computed(() => {
    const id = this.selected();
    return id ? (this.catalog.findById(id)?.name ?? 'Next Design') : '';
  });
  readonly view = toSignal(toObservable(this.selected).pipe(
    distinctUntilChanged(),
    switchMap(id => {
      if (!id) {
        const kind = id === '' ? 'loading' : 'unknown';
        return of({ contributions: state(kind), reports: state(kind) });
      }
      return combineLatest({
        contributions: this.load('/api/nextcontribution/visible/module/', id, false),
        reports: this.load('/api/nextreport/visible/contribution/module/', id, true)
      });
    })
  ), { initialValue: { contributions: state('loading'), reports: state('loading') } });

  private load(path: string, id: string, reports: boolean) {
    return this.http.get<unknown>(path + encodeURIComponent(id), {
      context: new HttpContext().set(SKIP_GLOBAL_ERROR_TOAST, true)
    }).pipe(map(payload => readVisibleItems(payload, id, reports)),
      catchError(() => of(state('unavailable'))), startWith(state('loading')));
  }
}
