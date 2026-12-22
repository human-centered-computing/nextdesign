import { NextEthicsDecisionDeskComponent } from './nextethics-decision-desk.component';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { NextEthicsProposalComponent } from './nextethics-proposal.component';
import { NextEthicsAnalysisFlowComponent } from './nextethics-analysis-flow.component';
import { NextEthicsVersionsComponent } from './nextethics-versions.component';
import { NextEthicsRuleIndexComponent } from './nextethics-rule-index.component';

@Component({
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NextEthicsDecisionDeskComponent, NextEthicsProposalComponent, NextEthicsRuleIndexComponent, NextEthicsAnalysisFlowComponent, NextEthicsVersionsComponent],
  template:`
    <section class="nd-card">
      <h1>NextEthics</h1>
      <p>{{tr() ? 'Kural özetleri ve yerel ayar önerileri. Kurul karar kayıtları için NextEthics modül yetkisi gerekir.' : 'Rule summaries and local configuration proposals. Council decision records require the NextEthics module permission.'}}</p>
    </section>
    <app-nextethics-decision-desk />
    <app-nextethics-proposal />
    <app-nextethics-analysis-flow />
    <app-nextethics-versions />
    <app-nextethics-rule-index />
  `
})
export class NextEthicsDirectoryPage {
  private readonly i18n=inject(I18nService);
  readonly tr=computed(()=>this.i18n.lang()==='tr');
}
