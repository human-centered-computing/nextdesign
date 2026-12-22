import { HttpClient } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { I18nService } from '../../nextdesign/services/i18n.service';

const POLICY_URL = '/assets/nextethics/personal-data-acceptance.json';
const DISCUSSION_URL = 'https://github.com/human-centered-computing/nextagora/pull/91';
const COPY = {
  tr:{
    title:'Karar Masası', intro:'Tek küresel NextLife kuralı. Taslak, insan düzeltmesi ve Konsey kararı birbirinden ayrı izlenir.',
    draft:'İlk taslak', human:'İnsan incelemesi', council:'Konsey kararı', waiting:'Bekliyor', draftStatus:'Güncel sürüm · Yürürlükte değil',
    open:'Parşömen görünümünü aç', json:'Sade JSON', discuss:'NextAgora tartışmasını aç', missing:'Kuralın doğrulanmış taslak kopyası yüklenemedi.',
    loading:'Taslak yükleniyor…', humanHint:'Amaçları, veri alanlarını, saklama sürelerini ve başvuru yolunu doğrula; metni gerekçeli olarak düzelt.',
    councilHint:'İnsan Merkezli Hukuk Konseyi son politika ve metin sürümünü açıkça onaylamadan kural uygulanmaz.',
    readonly:'Bu ekran karar kaydetmez ve NextID’de erişim kuralı uygulamaz.',
  },
  en:{
    title:'Decision Desk', intro:'One global NextLife policy. The draft, human review, and Council decision are tracked separately.',
    draft:'First draft', human:'Human review', council:'Council decision', waiting:'Pending', draftStatus:'Current version · Not in force',
    open:'Open parchment view', json:'Plain JSON', discuss:'Open NextAgora discussion', missing:'The verified draft copy could not be loaded.',
    loading:'Loading draft…', humanHint:'Verify purposes, data fields, retention, and contact channels; record the reasons for edits.',
    councilHint:'The policy cannot take effect until the Human-Centered Legal Council explicitly approves the final policy and document versions.',
    readonly:'This screen does not record decisions or apply NextID access rules.',
  }
} as const;

export function ethicsDeskDraft(value:unknown): {id:string;version:string;revision:number}|null {
  if(!value || typeof value!=='object') return null;
  const p=value as {policyId?:unknown;policyVersion?:unknown;releaseLabel?:unknown;revision?:unknown;releaseStatus?:unknown;status?:unknown;enforcementEnabled?:unknown;scope?:{coverage?:unknown}};
  return p.policyId==='HCC-ID-001' && typeof p.policyVersion==='number' && Number.isSafeInteger(p.policyVersion) &&
    p.policyVersion>0 && p.releaseLabel==='1.0' && typeof p.revision==='number' && Number.isSafeInteger(p.revision) && p.revision>0 && p.releaseStatus==='CURRENT_DRAFT' && p.status==='DRAFT' && p.enforcementEnabled===false && p.scope?.coverage==='GLOBAL'
    ? {id:p.policyId,version:p.releaseLabel,revision:p.revision} : null;
}

@Component({
  selector:'app-nextethics-decision-desk',
  standalone:true,
  changeDetection:ChangeDetectionStrategy.OnPush,
  styles:[`:host{display:block;scroll-margin-top:var(--nd-workspace-sticky-top,9rem)}.desk{padding:clamp(1rem,3vw,1.75rem)}
    .tag{display:inline-block;border-radius:1rem;padding:.25rem .65rem;background:#f5e6b2;color:#523900;font-size:.82rem;font-weight:650}
    .steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,14rem),1fr));gap:.85rem;list-style:none;padding:0;margin:1.15rem 0}
    .steps li{min-width:0;border:1px solid var(--nd-border,#d2d9d6);border-radius:.85rem;padding:1rem}
    .steps h3{margin:.55rem 0}.steps p{line-height:1.55}.links{display:flex;gap:.65rem;flex-wrap:wrap;margin-top:.75rem}`],
  template:`
    <section class="nd-card desk" aria-labelledby="ethics-decision-heading">
      <header><h2 id="ethics-decision-heading">{{copy().title}}</h2><p>{{copy().intro}}</p></header>
      @if(policy();as item){
        <p><code>{{item.id}} · {{item.version}} / r{{item.revision}}</code> <span class="tag">{{copy().draftStatus}}</span></p>
        <ol class="steps">
          <li><span class="tag">01</span><h3>{{copy().draft}}</h3>
            <div class="links"><a class="nd-btn nd-btn--soft" [href]="draftUrl()" target="_blank" rel="noopener noreferrer">{{copy().open}}</a>
            <a class="nd-btn nd-btn--ghost" [href]="policyUrl" target="_blank" rel="noopener noreferrer">{{copy().json}}</a>
            <a class="nd-btn nd-btn--ghost" [href]="discussionUrl" target="_blank" rel="noopener noreferrer">{{copy().discuss}}</a></div></li>
          <li><span class="tag">02 · {{copy().waiting}}</span><h3>{{copy().human}}</h3><p>{{copy().humanHint}}</p></li>
          <li><span class="tag">03 · {{copy().waiting}}</span><h3>{{copy().council}}</h3><p>{{copy().councilHint}}</p></li>
        </ol>
        <p>{{copy().readonly}}</p>
      } @else {<p role="status">{{failed()?copy().missing:copy().loading}}</p>}
    </section>`
})
export class NextEthicsDecisionDeskComponent {
  private readonly http=inject(HttpClient);
  private readonly i18n=inject(I18nService);
  private readonly destroy=inject(DestroyRef);
  readonly policyUrl=POLICY_URL;
  readonly discussionUrl=DISCUSSION_URL;
  readonly policy=signal<{id:string;version:string;revision:number}|null>(null);
  readonly failed=signal(false);
  readonly tr=computed(()=>this.i18n.lang()==='tr');
  readonly copy=computed(()=>this.tr()?COPY.tr:COPY.en);
  readonly draftUrl=computed(()=>`https://human-centered-computing.github.io/nextethics/personal-data/${this.tr()?'':'en.html'}`);
  constructor(){
    this.http.get<unknown>(POLICY_URL).pipe(takeUntilDestroyed(this.destroy)).subscribe({
      next:value=>{const data=ethicsDeskDraft(value);if(data)this.policy.set(data);else this.failed.set(true);},
      error:()=>this.failed.set(true),
    });
  }
}
