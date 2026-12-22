import { ActivatedRoute } from '@angular/router';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { NextEthicsDecisionDeskComponent } from './nextethics-decision-desk.component';
import { NextEthicsProposalComponent } from './nextethics-proposal.component';
import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NextEthicsAnalysisFlowComponent } from './nextethics-analysis-flow.component';
import { NextEthicsVersionsComponent } from './nextethics-versions.component';
import { NextEthicsRuleIndexComponent } from './nextethics-rule-index.component';
import { AuthService } from '@platform/core/auth/auth.service';
import { TranslatePipe } from '../../nextdesign/pipes/t.pipe';
import { WorkspaceDetailService } from '../../nextdesign/services/workspace-detail.service';
import { InfoNotePanelComponent } from '@platform/shared/ui/info-note-panel.component';
interface Privacy {externalMasking:string;onShieldFailure:string;confidential:string;restricted:string;restoration:string;localMaskingEnabled:boolean;}
export function privacyChecks(value:unknown):Array<{key:string;ok:boolean}>|null{
 const p=(value as {privacy?:Privacy})?.privacy;
 if(!p||!['externalMasking','onShieldFailure','confidential','restricted','restoration'].every(k=>typeof (p as unknown as Record<string,unknown>)[k]==='string')||typeof p.localMaskingEnabled!=='boolean')return null;
 return [{key:'masking',ok:p.externalMasking==='MANDATORY'},{key:'failure',ok:p.onShieldFailure==='BLOCK'},{key:'confidential',ok:p.confidential==='LOCAL_ONLY'},{key:'restricted',ok:p.restricted==='DENY'},{key:'restoration',ok:p.restoration==='INSTITUTION_LOCAL'}];
}
const ETHICS_SECTIONS: Readonly<Record<string, string>> = {
 'ethics-decision-heading':'desk', 'ethics-rules-heading':'rules', 'ethics-versions-heading':'versions',
 'ethics-proposal-heading':'proposal', 'analysis-policy-heading':'analysis', 'ethics-controls-heading':'controls',
};
export function ethicsSection(fragment: string|null, directoryOnly: boolean): string {
 const section = fragment && Object.hasOwn(ETHICS_SECTIONS, fragment) ? ETHICS_SECTIONS[fragment] : 'overview';
 return directoryOnly && section === 'controls' ? 'overview' : section;
}
@Component({standalone:true,imports:[NextEthicsDecisionDeskComponent,TranslatePipe,NextEthicsProposalComponent,NextEthicsRuleIndexComponent, NextEthicsAnalysisFlowComponent, NextEthicsVersionsComponent,InfoNotePanelComponent],changeDetection:ChangeDetectionStrategy.Eager,
styles:[`:host{display:block}.overview{padding:clamp(1.2rem,4vw,2.5rem)}.overview h1{margin:.2rem 0}.eyebrow{font-size:.75rem;letter-spacing:.1em;font-weight:700}.notice{border-inline-start:4px solid #bd852c;padding:1rem}.check-row{display:flex;justify-content:space-between;gap:1rem;padding:1rem 0;border-bottom:1px solid var(--nd-border,#dde)}.source{overflow-wrap:anywhere}`],
template:`
 @switch(section()){
  @case('overview'){
   <section class="nd-card overview"><p class="eyebrow">{{tr()?'ETİK VE YÖNETİŞİM':'ETHICS AND GOVERNANCE'}}</p>
    <h1>NextEthics</h1><p>{{tr()?'Kuralları inceleyin, önerileri takip edin ve kararların durumunu görün.':'Review rules, follow proposals, and check decision status.'}}</p>
    <p class="notice">{{'ethics.authority'|t}}</p>
    @if (detail.detailed()) {
     <nd-info-note-panel [label]="tr()?'Bilgilendirme · Kuralları nasıl okurum?':'Information · How to read the rules'">
      <p>{{tr()?'Önce Kural Dizini’nden ilgili kuralı, ardından Sürümler’den metnin tam sürümünü bulun. Öneri veya güncel taslak tek başına yürürlükte bir karar değildir.':'Find the rule in the rule directory, then identify the exact version. A proposal or current draft is not automatically in force.'}}</p>
     </nd-info-note-panel>
    }
   </section>
  }
  @case('desk'){
   <app-nextethics-decision-desk />
   @if(!directoryOnly){<section class="nd-card"><h2>{{'ethics.decisions'|t}}</h2><p role="status">{{'ethics.disconnected'|t}}</p><p>{{'ethics.noApproval'|t}}</p></section>}
  }
  @case('rules'){ <app-nextethics-rule-index /> }
  @case('versions'){ <app-nextethics-versions /> }
  @case('proposal'){ <app-nextethics-proposal /> }
  @case('analysis'){ <app-nextethics-analysis-flow /> }
  @case('controls'){
   <section class="nd-card"><h2 id="ethics-controls-heading">{{'ethics.controls'|t}} · NextAI</h2><p>{{'ethics.controlScope'|t}}</p><button class="nd-btn nd-btn--soft" type="button" (click)="refresh()" [disabled]="state()==='loading'">{{'ethics.refresh'|t}}</button>
 @if(state()==='loading'){<p role="status">{{'ethics.loading'|t}}</p>}@else if(state()==='forbidden'){<p role="status">{{'ethics.permission'|t}}</p>}@else if(state()==='unavailable'){<p role="status">{{'ethics.unavailable'|t}}</p>}@else{
 @for(check of checks();track check.key){<div class="check-row"><span>{{('ethics.'+check.key)|t}}</span><strong>{{(check.ok?'ethics.configured':'ethics.mismatch')|t}}</strong></div>}
 <p>{{'ethics.localMask'|t}}: {{(localMasking()?'ethics.on':'ethics.off')|t}}</p><p class="source" [hidden]="!detail.detailed()">{{'ethics.source'|t}}: <code>/api/nextai/policy</code> · {{checkedAt()}}</p>}
 <p class="notice">{{'ethics.notAudit'|t}}</p></section>
  }
 }
`})
export class NextEthicsPage {
 private readonly http=inject(HttpClient);private readonly auth=inject(AuthService);private readonly destroy=inject(DestroyRef);private request=0;
 readonly state=signal<'loading'|'ready'|'forbidden'|'unavailable'>('loading');readonly checks=signal<Array<{key:string;ok:boolean}>>([]);readonly localMasking=signal(false);readonly checkedAt=signal('');
 private readonly route=inject(ActivatedRoute);private readonly i18n=inject(I18nService);
 readonly detail=inject(WorkspaceDetailService);
 readonly tr=computed(()=>this.i18n.lang()==='tr');
 readonly directoryOnly=this.route.snapshot.data['publicDirectoryOnly']===true;
 readonly section=signal(ethicsSection(this.route.snapshot.fragment,this.directoryOnly));
 constructor(){this.route.fragment.pipe(takeUntilDestroyed(this.destroy)).subscribe(fragment=>{
  const section=ethicsSection(fragment,this.directoryOnly);
  this.section.set(section);
  if(section==='controls')this.refresh();
 });}
 refresh(){const request=++this.request;this.checks.set([]);this.checkedAt.set('');if(!this.auth.hasPermission('nextai.view')){this.state.set('forbidden');return;}this.state.set('loading');this.http.get<unknown>('/api/nextai/policy').pipe(takeUntilDestroyed(this.destroy)).subscribe({next:value=>{if(request!==this.request)return;const checks=privacyChecks(value);if(!checks){this.state.set('unavailable');return;}this.checks.set(checks);this.localMasking.set((value as {privacy:Privacy}).privacy.localMaskingEnabled);this.checkedAt.set(new Date().toLocaleString());this.state.set('ready');},error:()=>{if(request===this.request)this.state.set('unavailable');}});}
}
