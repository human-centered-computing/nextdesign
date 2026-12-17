import { HttpClient, HttpContext } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { firstValueFrom, timeout } from 'rxjs';
import { SKIP_GLOBAL_ERROR_TOAST } from '@platform/core/http/api-error.interceptor';
import { I18nService } from '../../nextdesign/services/i18n.service';

export interface RoadmapAnalysisReference {
  readonly taskId:string;
  readonly referenceId:string;
  readonly stage:'ANALYSIS';
  readonly status:'APPROVED';
  readonly module:string;
  readonly decidedAt:string;
}

export const ROADMAP_ANALYSIS_URL='/api/nextdeveloper/roadmap/analysis-references';
export function roadmapAnalysisFailure(error:unknown):'auth'|'unavailable' {
  const status=typeof error==='object'&&error!==null&&'status' in error?error.status:undefined;
  return status===401||status===403?'auth':'unavailable';
}
export function verifiedRoadmapReferences(value:unknown):RoadmapAnalysisReference[] | null {
  if(!Array.isArray(value)||value.length>50)return null;
  const refs=new Map<string,RoadmapAnalysisReference>();
  for (const item of value) {
    if(!item||item.stage!=='ANALYSIS'||item.status!=='APPROVED'
      ||typeof item.referenceId!=='string'||!/^nd-analysis-[a-f0-9]{64}$/.test(item.referenceId)
      ||typeof item.taskId!=='string'||!/^[a-zA-Z0-9._-]{1,100}$/.test(item.taskId)
      ||typeof item.module!=='string'||!/^Next[A-Za-z0-9]{1,72}$/.test(item.module)
      ||typeof item.decidedAt!=='string'||item.decidedAt.length>35||!Number.isFinite(Date.parse(item.decidedAt)))continue;
    const {taskId,referenceId,module,decidedAt}=item;
    refs.set(referenceId,{taskId,referenceId,module,decidedAt,status:'APPROVED',stage:'ANALYSIS'});
  }
  return [...refs.values()];
}

@Component({
 selector:'app-roadmap-analysis-references',standalone:true,imports:[RouterLink],changeDetection:ChangeDetectionStrategy.OnPush,
 styles:[`
 :host{display:block}.head,.reference{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.65rem}
 .reference{padding:.65rem 0;border-top:1px solid var(--nd-border,#a8b1bb)}.reference p{margin:.2rem 0}
 .approved{display:inline-block;border-radius:999px;background:#dcfce7;color:#14532d;padding:.2rem .65rem;font-weight:650}
 `],
 template:`
 <section class="nd-card" aria-labelledby="roadmap-approved-heading">
  <div class="head"><h2 id="roadmap-approved-heading">{{tr()?'Onaylı analizler':'Approved analyses'}}</h2>
   <button type="button" class="nd-btn nd-btn--soft" [disabled]="state()==='loading'" (click)="load()">{{tr()?'Yenile':'Refresh'}}</button></div>
  @if(state()==='loading'){ <p role="status">{{tr()?'Analizler kontrol ediliyor…':'Checking analyses…'}}</p> }
  @else if(state()==='auth'){ <p role="status">{{tr()?'Bu görünüm için yetkili NextDeveloper oturumu gerekir.':'This view requires an authorized NextDeveloper session.'}}</p> }
  @else if(state()==='unavailable'){ <p role="status">{{tr()?'Onaylı analiz bağlantısı şu anda doğrulanamadı.':'The approved-analysis connection could not be verified.'}}</p> }
  @else {
    @for(item of rows();track item.referenceId){
      <div class="reference">
        <div><strong>{{item.module}}</strong> <span class="approved">{{tr()?'İnsan onaylı':'Human-approved'}}</span>
        <p><time [attr.datetime]="item.decidedAt">{{item.decidedAt.slice(0,10)}}</time></p></div>
        <a class="nd-btn nd-btn--soft" routerLink="/nextdeveloper" [queryParams]="{analysisRef:item.referenceId}">{{tr()?'NextDeveloper kaydını aç':'Open the NextDeveloper reference'}}</a>
      </div>
    } @empty { <p>{{tr()?'Bu oturumda görüntülenebilen onaylı analiz yok.':'No approved analyses are visible to this session.'}}</p> }
  }
  <small>{{tr()?'Geçerli insan kararı kaydedilince görünür. GitHub’a veri gönderilmez.':'Appears after a valid human decision is recorded. Nothing is sent to GitHub.'}}</small>
 </section>`
})
export class RoadmapAnalysisReferencesComponent {
 private readonly http=inject(HttpClient);
 private readonly locale=inject(I18nService);
 readonly tr=computed(()=>this.locale.lang()==='tr');
 readonly state=signal<'loading'|'ready'|'auth'|'unavailable'>('loading');
 readonly rows=signal<RoadmapAnalysisReference[]>([]);
 constructor(){void this.load();}
 async load(){
  if(window.location.hostname!=='nextlife.localhost'){this.state.set('unavailable');return;}
  this.state.set('loading');this.rows.set([]);
  try{
    const raw=await firstValueFrom(this.http.get<unknown>(ROADMAP_ANALYSIS_URL,{context:new HttpContext().set(SKIP_GLOBAL_ERROR_TOAST,true)}).pipe(timeout(6000)));
    const data=verifiedRoadmapReferences(raw);
    if(!data){this.state.set('unavailable');return;}
    this.rows.set(data);this.state.set('ready');
  }catch(error){this.state.set(roadmapAnalysisFailure(error));}
 }
}
