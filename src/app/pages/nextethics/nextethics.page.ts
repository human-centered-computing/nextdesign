import { NextEthicsProposalComponent } from './nextethics-proposal.component';
import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NextEthicsAnalysisFlowComponent } from './nextethics-analysis-flow.component';
import { NextEthicsVersionsComponent } from './nextethics-versions.component';
import { NextEthicsRuleIndexComponent } from './nextethics-rule-index.component';
import { AuthService } from '@platform/core/auth/auth.service';
import { TranslatePipe } from '../../nextdesign/pipes/t.pipe';
interface Privacy {externalMasking:string;onShieldFailure:string;confidential:string;restricted:string;restoration:string;localMaskingEnabled:boolean;}
export function privacyChecks(value:unknown):Array<{key:string;ok:boolean}>|null{
 const p=(value as {privacy?:Privacy})?.privacy;
 if(!p||!['externalMasking','onShieldFailure','confidential','restricted','restoration'].every(k=>typeof (p as unknown as Record<string,unknown>)[k]==='string')||typeof p.localMaskingEnabled!=='boolean')return null;
 return [{key:'masking',ok:p.externalMasking==='MANDATORY'},{key:'failure',ok:p.onShieldFailure==='BLOCK'},{key:'confidential',ok:p.confidential==='LOCAL_ONLY'},{key:'restricted',ok:p.restricted==='DENY'},{key:'restoration',ok:p.restoration==='INSTITUTION_LOCAL'}];
}
@Component({standalone:true,imports:[TranslatePipe,NextEthicsProposalComponent,NextEthicsRuleIndexComponent, NextEthicsAnalysisFlowComponent, NextEthicsVersionsComponent],changeDetection:ChangeDetectionStrategy.Eager,
styles:[`:host{display:block}.links{display:flex;gap:.75rem;flex-wrap:wrap;margin:1rem 0}.notice{border-inline-start:4px solid #bd852c;padding:1rem}.check-row{display:flex;justify-content:space-between;gap:1rem;padding:1rem 0;border-bottom:1px solid var(--nd-border,#dde)}.source{overflow-wrap:anywhere}`],
template:`
 <section class="nd-card"><h1>Next Ethics</h1><p>{{'ethics.intro'|t}}</p><p class="notice">{{'ethics.authority'|t}}</p></section>
 <section class="nd-card"><h2>{{'ethics.decisions'|t}}</h2><p role="status">{{'ethics.disconnected'|t}}</p><p>{{'ethics.decisionFields'|t}}</p><p>{{'ethics.noApproval'|t}}</p></section>
 <app-nextethics-proposal />
 <section class="nd-card"><h2>{{'ethics.controls'|t}} · NextAI</h2><p>{{'ethics.controlScope'|t}}</p><button class="nd-btn nd-btn--soft" type="button" (click)="refresh()" [disabled]="state()==='loading'">{{'ethics.refresh'|t}}</button>
 @if(state()==='loading'){<p role="status">{{'ethics.loading'|t}}</p>}@else if(state()==='forbidden'){<p role="status">{{'ethics.permission'|t}}</p>}@else if(state()==='unavailable'){<p role="status">{{'ethics.unavailable'|t}}</p>}@else{
 @for(check of checks();track check.key){<div class="check-row"><span>{{('ethics.'+check.key)|t}}</span><strong>{{(check.ok?'ethics.configured':'ethics.mismatch')|t}}</strong></div>}
 <p>{{'ethics.localMask'|t}}: {{(localMasking()?'ethics.on':'ethics.off')|t}}</p><p class="source">{{'ethics.source'|t}}: <code>/api/nextai/policy</code> · {{checkedAt()}}</p>}
 <p class="notice">{{'ethics.notAudit'|t}}</p></section>
 <section class="nd-card"><h2>{{'ethics.rules'|t}}</h2><p>{{'ethics.ruleFlow'|t}}</p><p>{{'ethics.unknownRule'|t}}</p></section>
 <app-nextethics-analysis-flow />
    <app-nextethics-versions />
    <app-nextethics-rule-index />
`})
export class NextEthicsPage {
 private readonly http=inject(HttpClient);private readonly auth=inject(AuthService);private readonly destroy=inject(DestroyRef);private request=0;
 readonly state=signal<'loading'|'ready'|'forbidden'|'unavailable'>('loading');readonly checks=signal<Array<{key:string;ok:boolean}>>([]);readonly localMasking=signal(false);readonly checkedAt=signal('');
 constructor(){this.refresh();}
 refresh(){const request=++this.request;this.checks.set([]);this.checkedAt.set('');if(!this.auth.hasPermission('nextai.view')){this.state.set('forbidden');return;}this.state.set('loading');this.http.get<unknown>('/api/nextai/policy').pipe(takeUntilDestroyed(this.destroy)).subscribe({next:value=>{if(request!==this.request)return;const checks=privacyChecks(value);if(!checks){this.state.set('unavailable');return;}this.checks.set(checks);this.localMasking.set((value as {privacy:Privacy}).privacy.localMaskingEnabled);this.checkedAt.set(new Date().toLocaleString());this.state.set('ready');},error:()=>{if(request===this.request)this.state.set('unavailable');}});}
}
