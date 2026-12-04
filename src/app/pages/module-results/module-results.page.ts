import { HttpClient, HttpContext, HttpParams } from '@angular/common/http';
import { Component, computed, inject, input, signal, effect, ChangeDetectionStrategy } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { SKIP_GLOBAL_ERROR_TOAST } from '@platform/core/http/api-error.interceptor';
import { ModuleCatalogService } from '../../nextdesign/services/module-catalog.service';
import { TranslatePipe } from '../../nextdesign/pipes/t.pipe';

type Assessment = { id: string; rating_status: string; score: number | null; answered_at: string | null; invited_at: string | null };
type Result = { moduleId: string; availability: 'AVAILABLE' | 'NOT_CONNECTED'; independentlyVerified: false; evidenceLevel: 'SELF_REPORTED_USEFULNESS' | 'NOT_ASSESSED'; baseline: string | null; expectedBenefit: string | null; observedChange: string | null; items: Assessment[] };
type State = { kind: 'loading' | 'unknown' | 'unavailable' | 'ready'; data?: Result };
export function readModuleResults(value: unknown, moduleId: string): Result | null {
  if (!value || typeof value !== 'object') return null;
  const r = value as Result;
  if (r.moduleId !== moduleId || !['AVAILABLE','NOT_CONNECTED'].includes(r.availability) || r.independentlyVerified !== false || !['SELF_REPORTED_USEFULNESS','NOT_ASSESSED'].includes(r.evidenceLevel) || !Array.isArray(r.items) || r.items.length > 50) return null;
  for (const text of [r.baseline,r.expectedBenefit,r.observedChange]) if (text !== null && (typeof text !== 'string' || text.length > 10000)) return null;
  if (r.availability === 'NOT_CONNECTED' && r.items.length) return null;
  if (r.items.some(item => !item || typeof item.id !== 'string' || !/^[a-zA-Z0-9_-]{1,80}$/.test(item.id) || !['INVITED','RESPONDED','DECLINED','NOT_APPLICABLE','WITHDRAWN'].includes(item.rating_status) || (item.score !== null && (!Number.isInteger(item.score) || item.score < 1 || item.score > 10)) || [item.answered_at,item.invited_at].some(date => date !== null && (typeof date !== 'string' || !Number.isFinite(Date.parse(date)))))) return null;
  return r;
}
@Component({standalone:true, imports:[RouterLink,TranslatePipe], changeDetection:ChangeDetectionStrategy.Eager,
  template:`
    <section class="nd-card">
      <h1>NextResult · {{ 'development.title' | t }} · {{ moduleName() }}</h1>
      <p>{{ 'moduleResults.intro' | t }}</p>
      <nav class="roadmap-links" [attr.aria-label]="moduleName()">
        <a class="nd-btn nd-btn--soft" [routerLink]="['/module-contributions', moduleId()]" [title]="'topbar.contributeHint' | t">{{ 'footer.contributions' | t }}</a>
      </nav>
    </section>
    @switch (state().kind) {
      @case ('unknown') { <p role="status">{{ 'contrib.unknown' | t }}</p> }
      @case ('loading') { <p role="status">{{ 'contrib.loading' | t }}</p> }
      @case ('unavailable') { <p role="status">{{ 'moduleResults.unavailable' | t }}</p><button type="button" class="nd-btn nd-btn--soft" (click)="retry.update(increment)">{{ 'roadmap.runtime.refresh' | t }}</button> }
      @case ('ready') {
        @if (state().data; as result) {
          @if (result.availability === 'NOT_CONNECTED') { <p role="status">{{ 'moduleResults.notConnected' | t }}</p> }
          <section class="card-grid" [attr.aria-label]="'development.title' | t">
            <article class="nd-card"><h2>{{ 'moduleResults.baseline' | t }}</h2><p>{{ result.baseline || ('moduleResults.notRecorded' | t) }}</p></article>
            <article class="nd-card"><h2>{{ 'moduleResults.expected' | t }}</h2><p>{{ result.expectedBenefit || ('moduleResults.notRecorded' | t) }}</p></article>
            <article class="nd-card"><h2>{{ 'moduleResults.observed' | t }}</h2><p>{{ result.observedChange || ('moduleResults.notRecorded' | t) }}</p></article>
          </section>
          <section class="nd-card">
            <h2>{{ 'moduleResults.evidence' | t }}</h2>
            <p>{{ 'moduleResults.caution' | t }}</p>
            @if (result.availability === 'AVAILABLE') {
              <ul>@for (item of result.items; track item.id) {
                <li><bdi>{{ item.id }}</bdi> · {{ ('vc.rating.' + item.rating_status) | t }} · {{ item.score === null ? '—' : item.score + ' / 10' }}
                  @if (item.answered_at || item.invited_at; as date) { <time [attr.datetime]="date">{{ date }}</time> }
                </li>
              } @empty { <li>{{ 'moduleResults.empty' | t }}</li> }</ul>
              <button type="button" class="nd-btn nd-btn--soft" (click)="page.set(page()-1)" [disabled]="page()===0">{{ 'moduleResults.previous' | t }}</button>
              <button type="button" class="nd-btn nd-btn--soft" (click)="page.set(page()+1)" [disabled]="result.items.length<50">{{ 'moduleResults.next' | t }}</button>
            }
          </section>
        }
      }
    }
  `})
export class ModuleResultsPage {
  readonly moduleId=input('');readonly page=signal(0);readonly retry=signal(0);readonly increment=(value:number)=>value+1;
  private readonly http=inject(HttpClient);private readonly catalog=inject(ModuleCatalogService);
  private readonly selected=computed(()=>!this.catalog.loaded()?'':(/^[a-z0-9]{1,64}$/.test(this.moduleId()) && (['nextdesign','nextlife'].includes(this.moduleId())||this.catalog.findById(this.moduleId()))?this.moduleId():null));
  readonly moduleName=computed(()=>this.catalog.findById(this.moduleId())?.name??(this.moduleId()==='nextlife'?'NextLife':this.moduleId()==='nextdesign'?'NextDesign':''));
  private readonly scope=computed(()=>({id:this.selected(),page:this.page(),retry:this.retry()}));
  readonly state=toSignal(toObservable(this.scope).pipe(switchMap(({id,page})=>{
    if(!id)return of<State>({kind:id===''?'loading':'unknown'});
    return this.http.get<unknown>('/api/nextresult/modules/'+encodeURIComponent(id)+'/results',{params:new HttpParams().set('page',page),context:new HttpContext().set(SKIP_GLOBAL_ERROR_TOAST,true)}).pipe(map(value=>{const data=readModuleResults(value,id);return data?{kind:'ready',data} as State:{kind:'unavailable'} as State;}),catchError(()=>of<State>({kind:'unavailable'})),startWith<State>({kind:'loading'}));
  })),{initialValue:{kind:'loading'} as State});
  constructor(){effect(()=>{this.moduleId();this.page.set(0);});}
}
