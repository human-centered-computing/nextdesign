import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../nextdesign/services/i18n.service';

@Component({
  selector:'app-nextethics-analysis-flow',standalone:true,imports:[RouterLink],
  changeDetection:ChangeDetectionStrategy.OnPush,
  styles:[`
  :host{display:block}.steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,15rem),1fr));gap:.65rem;list-style:none;padding:0}
  .steps li{border:1px solid var(--nd-border,#a8b1bb);border-radius:.7rem;padding:.75rem}
  .steps strong,.steps small{display:block}.steps small{margin-top:.25rem}
  .note{border-inline-start:3px solid var(--nd-primary,#08777a);padding-inline-start:.7rem}
  `],
  template:`
    <section class="nd-card" aria-labelledby="analysis-policy-heading">
      <h2 id="analysis-policy-heading">{{tr() ? 'Analiz onayı ve NextRoadmap' : 'Analysis approval and NextRoadmap'}}</h2>
      <ol class="steps">
        <li><strong>{{tr() ? '1. Hazırla ve sun' : '1. Prepare and submit'}}</strong><small>{{tr() ? 'İnsan ve yapay zekâ, revizyonu belli analiz taslağını hazırlar. Taslak NextDeveloper’da kalır.' : 'A person and AI prepare a specific analysis revision. The draft stays in NextDeveloper.'}}</small></li>
        <li><strong>{{tr() ? '2. İnsan kararı' : '2. Human decision'}}</strong><small>{{tr() ? 'Yetkili insanın aynı sürüm için kayda geçen “Uygulamaya al” kararı onaydır.' : 'An authorized human’s recorded decision to proceed counts as approval of that exact revision.'}}</small></li>
        <li><strong>{{tr() ? '3. NextRoadmap’te otomatik görünürlük' : '3. Automatic NextRoadmap visibility'}}</strong><small>{{tr() ? 'Geçerli onaydan sonra korumalı bağlantı görünür; ayrı kaydetme komutu gerekmez.' : 'After valid approval, the protected link appears without a separate save command.'}}</small></li>
      </ol>
      <p class="note">{{tr() ? 'Aşama, test veya GitHub işlemi tek başına insan onayı değildir. NextRoadmap görünürlüğü analiz metnini dışarı yayımlamaz.' : 'A stage, test, or GitHub action alone is not human approval. Roadmap visibility does not publish the analysis text.'}}</p>
      <a routerLink="/nextroadmap" class="nd-btn nd-btn--soft">{{tr() ? 'NextRoadmap’i aç' : 'Open NextRoadmap'}}</a>
    </section>`
})
export class NextEthicsAnalysisFlowComponent {
  private readonly i18n=inject(I18nService);
  readonly tr=computed(()=>this.i18n.lang()==='tr');
}
