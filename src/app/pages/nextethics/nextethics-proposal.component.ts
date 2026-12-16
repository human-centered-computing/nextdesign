import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { ModuleCatalogService } from '../../nextdesign/services/module-catalog.service';
import { buildEthicsDraft, ETHICS_PROPOSAL_RULES, EthicsDraft } from './nextethics-proposal.model';

@Component({
  selector: 'app-nextethics-proposal',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`:host{display:block}.scope-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13rem),1fr));gap:.9rem}label{display:grid;gap:.35rem;font-weight:600}select{min-height:2.5rem;padding:.4rem;border:1px solid var(--nd-border,#9cadae);border-radius:.45rem;background:var(--nd-card-bg,Canvas);color:inherit}select:focus-visible,button:focus-visible{outline:2px solid var(--nd-primary,#08777a);outline-offset:2px}.actions{display:flex;gap:.7rem;flex-wrap:wrap;margin-block:1rem}.notice{border-inline-start:4px solid #bd852c;padding-inline-start:.75rem}output{display:block;overflow-wrap:anywhere}`],
  template: `
  <section class="nd-card" aria-labelledby="ethics-proposal-heading">
    <h2 id="ethics-proposal-heading">{{tr() ? 'Kural ayarı önerisi' : 'Rule configuration proposal'}}</h2>
    <p class="notice">{{tr() ? 'Burada hazırlanan taslak yürürlükteki kuralı veya güvenlik denetimini değiştirmez. Uygulama için ayrı insan ve Kurul kararı gerekir.' : 'This draft does not change effective rules or safeguards. Applying it requires a separate human and Council decision.'}}</p>
    <div class="scope-grid">
      <label>{{tr() ? 'Kural' : 'Rule'}}
        <select #ruleSelect [value]="rule()" (change)="rule.set(ruleSelect.value)">
          <option value="">{{tr() ? 'Kural seçin' : 'Choose a rule'}}</option>
          @for (item of rules; track item.key) {
            <option [value]="item.key">{{item.key}} · {{tr() ? item.tr : item.en}}</option>
          }
        </select>
      </label>
      <label>{{tr() ? 'Kapsam' : 'Scope'}}
        <select #scopeSelect [value]="scope()" (change)="scope.set(scopeSelect.value)">
          <option value="">{{tr() ? 'Kapsam seçin' : 'Choose a scope'}}</option>
          <option value="*">{{tr() ? 'Tüm modüller' : 'All modules'}}</option>
          @for (item of modules(); track item.id) {
            <option [value]="item.id">{{item.name}}</option>
          }
        </select>
      </label>
      <label>{{tr() ? 'Önerilen durum' : 'Requested state'}}
        <select #stateSelect [value]="target()" (change)="target.set(stateSelect.value)">
          <option value="">{{tr() ? 'Durum seçin' : 'Choose a state'}}</option>
          <option value="active">{{tr() ? 'Aktif' : 'Active'}}</option>
          <option value="passive">{{tr() ? 'Pasif' : 'Passive'}}</option>
        </select>
      </label>
    </div>
    <div class="actions">
      <button class="nd-btn nd-btn--soft" type="button" [disabled]="!candidate()" (click)="save()">{{tr() ? 'Taslağı oluştur' : 'Create draft'}}</button>
      <button class="nd-btn nd-btn--soft" type="button" (click)="clear()">{{tr() ? 'Temizle' : 'Clear'}}</button>
    </div>
    <output role="status" aria-live="polite">
      @if (draft(); as proposal) {
        <strong>{{tr() ? 'Taslak · Gönderilmedi' : 'Draft · Not submitted'}}</strong>:
        {{proposal.rule}} · {{scopeLabel(proposal.scope)}} · {{targetLabel(proposal.target)}}
      } @else {
        {{tr() ? 'Taslak bu sayfada kalır; yenileyince silinir.' : 'The draft stays on this page and clears after reload.'}}
      }
    </output>
  </section>`,
})
export class NextEthicsProposalComponent {
  private readonly i18n = inject(I18nService);
  private readonly catalog = inject(ModuleCatalogService);
  readonly tr = computed(() => this.i18n.lang() === 'tr');
  readonly rules = ETHICS_PROPOSAL_RULES;
  readonly modules = computed(() => [...new Map(this.catalog.modules().filter(m => m.id && m.name && m.id !== '*').map(m => [m.id, {id:m.id, name:m.name}])).values()].sort((a,b) => a.name.localeCompare(b.name)));
  readonly rule = signal('');
  readonly scope = signal('');
  readonly target = signal('');
  readonly draft = signal<EthicsDraft | null>(null);
  readonly candidate = computed(() => buildEthicsDraft(this.rule(), this.scope(), this.target(), this.modules().map(m => m.id)));
  save(): void { this.draft.set(this.candidate()); }
  clear(): void { this.rule.set(''); this.scope.set(''); this.target.set(''); this.draft.set(null); }
  scopeLabel(scope: string): string { return scope === '*' ? (this.tr() ? 'Tüm modüller' : 'All modules') : this.modules().find(m => m.id === scope)?.name ?? scope; }
  targetLabel(target: EthicsDraft['target']): string { return target === 'active' ? (this.tr() ? 'Aktif' : 'Active') : (this.tr() ? 'Pasif' : 'Passive'); }
}
