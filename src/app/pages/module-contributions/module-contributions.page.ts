import { HttpClient, HttpContext, HttpParams } from '@angular/common/http';
import { Component, computed, inject, input, ChangeDetectionStrategy } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, combineLatest, distinctUntilChanged, map, of, startWith, switchMap } from 'rxjs';
import { SKIP_GLOBAL_ERROR_TOAST } from '@platform/core/http/api-error.interceptor';
import { TranslatePipe } from '../../nextdesign/pipes/t.pipe';
import { ModuleCatalogService } from '../../nextdesign/services/module-catalog.service';

type Item = { id: string; title: string; contributor?: string; institution?: string; reportId?: string };
type State = { kind: 'loading' | 'unknown' | 'ready' | 'unavailable'; items: Item[] };
const state = (kind: State['kind'], items: Item[] = []): State => ({ kind, items });
const isId = (v: unknown): v is string => typeof v === 'string' && /^[a-z0-9][a-z0-9_-]{0,79}$/i.test(v);

export function readVisibleItems(payload: unknown, moduleId: string, reports: boolean, projectId?: string): State {
  if (!payload || typeof payload !== 'object') return state('unavailable');
  const view = payload as { moduleId?: unknown; projectId?: unknown; items?: unknown };
  if (view.moduleId !== moduleId || (view.projectId ?? undefined) !== projectId || !Array.isArray(view.items)) return state('unavailable');
  const safe: Item[] = [];
  const ids = new Set<string>();
  for (const v of view.items) {
    if (!v || typeof v !== 'object') continue;
    const item = v as Record<string, unknown>;
    if (!isId(item['id']) || ids.has(item['id']) || typeof item['title'] !== 'string' || !item['title'].trim()) continue;
    if (reports && !isId(item['reportId'])) continue;
    ids.add(item['id']);
    safe.push({ id: item['id'], title: item['title'], contributor: !reports && typeof item['displayContributor'] === 'string' ? item['displayContributor'] : undefined, reportId: reports ? item['reportId'] as string : undefined, institution: typeof item['displayInstitution'] === 'string' ? item['displayInstitution'] : undefined });
  }
  return state('ready', safe);
}

@Component({
  standalone: true,
  imports: [RouterLink, TranslatePipe],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <h1>Next Contribution · {{ (project() ? 'contrib.projectTitle' : 'contrib.title') | t }} · {{ moduleName() }}</h1>
    @if (view().contributions.kind !== 'unknown') {
      <nav class="roadmap-links" [attr.aria-label]="moduleName()">
        <a class="nd-btn nd-btn--soft" [routerLink]="['/module-results', moduleId()]">{{ 'development.title' | t }} · NextResult</a>
      </nav>
    }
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
                <li>{{ item.title }} @if (item.institution) { <span>· {{ item.institution }}</span> } @if (item.contributor) { <span>· {{ item.contributor }}</span> }</li>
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
                <li><a [routerLink]="['/nextreport']" [queryParams]="{report: report.reportId}">{{ report.title }}</a> @if (report.institution) { <span>· {{ report.institution }}</span> }</li>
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
  readonly project = input<string>();
  private readonly http = inject(HttpClient);
  private readonly catalog = inject(ModuleCatalogService);
  private readonly selected = computed(() => {
    const id = this.moduleId();
    if (!this.catalog.loaded()) return '';
    return isId(id) && (['nextdesign', 'nextlife'].includes(id) || this.catalog.findById(id)) ? id : null;
  });
  readonly moduleName = computed(() => {
    const id = this.selected();
    return id ? (this.catalog.findById(id)?.name ?? (id === 'nextlife' ? 'NextLife' : 'NextDesign')) : '';
  });
  private readonly scope = computed(() => ({ id: this.selected(), project: this.project() }));
  readonly view = toSignal(toObservable(this.scope).pipe(
    distinctUntilChanged((a, b) => a.id === b.id && a.project === b.project),
    switchMap(({id, project}) => {
      if (!id || (project !== undefined && (!isId(project) || id !== 'nextproject'))) {
        const kind = id === '' ? 'loading' : 'unknown';
        return of({ contributions: state(kind), reports: state(kind) });
      }
      return combineLatest({
        contributions: this.load('/api/nextcontribution/visible/module/', id, false, project),
        reports: this.load('/api/nextreport/visible/contribution/module/', id, true, project)
      });
    })
  ), { initialValue: { contributions: state('loading'), reports: state('loading') } });

  private load(path: string, id: string, reports: boolean, project?: string) {
    return this.http.get<unknown>(path + encodeURIComponent(id), {
      params: project ? new HttpParams().set('project', project) : new HttpParams(),
      context: new HttpContext().set(SKIP_GLOBAL_ERROR_TOAST, true)
    }).pipe(map(payload => readVisibleItems(payload, id, reports, project)),
      catchError(() => of(state('unavailable'))), startWith(state('loading')));
  }
}

