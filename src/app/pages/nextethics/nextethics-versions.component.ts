import { ChangeDetectionStrategy,Component,computed,inject,signal } from '@angular/core';
import { I18nService } from '../../nextdesign/services/i18n.service';

const LANG_RULE_VERSIONS=[
 {id:'2',trState:'Güncel proje standardı',enState:'Current project standard',
  tr:'On dilli proje standardı. İngilizce ana, varsayılan ve yedek dildir; kullanıcının seçtiği dil korunur.',
  en:'Ten-language project standard. English is canonical, default, and fallback; preserve the user’s chosen language.',
  trUse:'Bu revizyon yeni proje çalışmaları için dayanak olarak kullanılır. Her modülde uygulandığını kanıtlamaz.',
  enUse:'Use it for new project work within scope. It does not prove that every module implements it.'},
 {id:'1',trState:'Yerine yeni sürüm geçti',enState:'Superseded',
  tr:'Önceki proje metni sekiz dili tanımlıyordu. Revizyon 2 bu kapsamı on dile çıkardı.',
  en:'The earlier project text defined eight languages. Revision 2 expanded that scope to ten.',
  trUse:'Yalnız önceki kararları ve kanıtı anlamak için kullanılır. Yeni işte güncel standardın yerine geçmez.',
  enUse:'Use only to understand earlier decisions and evidence. It does not replace the current standard for new work.'}
] as const;

@Component({
 selector:'app-nextethics-versions',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,
 styles:[`
 :host{display:block}.versions{display:grid;gap:.8rem}.controls{display:flex;align-items:center;gap:.55rem;flex-wrap:wrap}
 select{min-height:44px;border-radius:.55rem;padding:.45rem .7rem;border:1px solid var(--nd-border,#a8b1bb);color:inherit;background:var(--nd-surface,Canvas);font:inherit}
 .revision,.review{padding:.85rem;border:1px solid var(--nd-border,#a8b1bb);border-radius:.65rem}.revision p,.review p{margin:.45rem 0}
 .review{border-inline-start:4px solid #a66a1b}
 `],
 template:`
 <section class="nd-card versions" aria-labelledby="ethics-versions-heading">
  <h2 id="ethics-versions-heading">{{tr()?'Kural sürümleri ve insan incelemesi':'Rule versions and human review'}}</h2>
  <div class="controls">
    <label for="ethics-version">{{tr()?'Örnek kural · Dil standardı':'Example rule · Language standard'}}</label>
    <select id="ethics-version" #version [value]="selection()" (change)="choose(version.value)">
      @for (item of revisions; track item.id) {
        <option [value]="item.id">HCC-LANG-001 / {{item.id}} · {{tr()?item.trState:item.enState}}</option>
      }
    </select>
  </div>
  <div class="revision" aria-live="polite">
    <strong>{{tr()?viewed().trState:viewed().enState}}</strong>
    <p>{{tr()?viewed().tr:viewed().en}}</p>
    <p>{{tr()?viewed().trUse:viewed().enUse}}</p>
    <small>{{tr()?'Sürüm seçmek yalnız görünümü değiştirir; kuralı yürürlüğe sokmaz.':'Selecting a revision only changes this view; it does not activate it.'}}</small>
  </div>
  <div class="review">
    <h3>{{tr()?'Ethics ile çelişki varsa':'If an action conflicts with Ethics'}}</h3>
    <p>{{tr()?'Etkilenen adımı durdur. Kural kimliğini ve sürümünü, çelişen işlemi ve güvenli çözüm önerisini insan incelemesine sun.':'Pause the affected step. Present the rule ID and revision, conflicting action, and proposed safe resolution for human review.'}}</p>
    <p>{{tr()?'“İnsan incelemesi” kararın yerini tutmaz. Aynı kapsam ve sürüm için yetkili kişi karar verene kadar çelişen adım bekler.':'Human review is not itself a decision. Keep the conflicting step paused until an authorized person decides the same scope and revision.'}}</p>
  </div>
 </section>`
})
export class NextEthicsVersionsComponent{
 private readonly i18n=inject(I18nService);
 readonly tr=computed(()=>this.i18n.lang()==='tr');
 readonly revisions=LANG_RULE_VERSIONS;
 readonly selection=signal<'1'|'2'>('2');
 readonly viewed=computed(()=>this.selection()==='1'?this.revisions[1]:this.revisions[0]);
 choose(value:string){if(value==='1'||value==='2')this.selection.set(value);}
}
