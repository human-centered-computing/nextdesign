import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { I18nService } from '../../nextdesign/services/i18n.service';

@Component({
  selector:'app-nextethics-rule-index', standalone:true, changeDetection:ChangeDetectionStrategy.OnPush,
  styles:[`:host{display:block}.ethics-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,18rem),1fr));gap:.75rem}.ethics-cards details{border:1px solid var(--nd-border,#aab8bc);border-radius:.65rem;padding:.8rem}.ethics-cards summary{font-weight:650;cursor:pointer}.ethics-cards summary:focus-visible{outline:2px solid var(--nd-primary,#08777a)}`],
  template:`
    <section class="nd-card" aria-labelledby="ethics-rules-heading">
      <h2 id="ethics-rules-heading">{{tr() ? 'Kural dizini' : 'Rule directory'}}</h2>
      <p>{{tr() ? 'Aşağıdaki özetler bu ekranda kalır. Proje talimatı, Kurul kararı ve uygulama kanıtı farklı kayıtlardır.' : 'Expand summaries without leaving this page. A project instruction, a Council decision and proof of enforcement are separate records.'}}</p>
      <div class="ethics-cards">
        @for (category of categories; track category.en) {
          <details>
            <summary>{{tr() ? category.tr : category.en}}</summary>
            <ul>
              @for (item of category.items; track item.en) {
                <li><p>{{tr() ? item.tr : item.en}}</p></li>
              }
            </ul>
          </details>
        }
      </div>
      <p><a [href]="docs()" target="_blank" rel="noopener noreferrer">{{tr() ? 'NextEthics · GitHub kaynağı' : 'NextEthics · GitHub source'}}</a></p>
    </section>`
})
export class NextEthicsRuleIndexComponent {
  private readonly i18n=inject(I18nService);
  readonly tr=computed(()=>this.i18n.lang()==='tr');
  readonly docs=computed(()=>'https://github.com/human-centered-computing/nextethics/blob/main/'+(this.tr()?'README.tr.md':'README.md'));
  readonly categories=[
    {tr:'Ortak ilkeler ve yapay zekâ etiği',en:'Shared principles and AI ethics',items:[
      {tr:'İnsan merkezli ilkeler / Yapay zekâ yardımı: Yapay zekâ insan kararının yerini almaz. Bilinen sınırlar, kanıt ve belirsizlik görünür olmalıdır.',en:'Human-centered principles / AI assistance: AI does not replace human judgment. Disclose known limits, evidence and uncertainty.'},
      {tr:'HCC-LANG-001 / 2: İngilizce varsayılan ve geri dönüş dilidir; standart toplam on dildir. Bu hedef, her modülün çevirileri tamamladığı anlamına gelmez.',en:'HCC-LANG-001 / 2: English is the default and fallback; ten languages form the project standard. This does not prove every module is translated.'},
    ]},
    {tr:'Kurul kararları ve insan onayı',en:'Council decisions and human approval',items:[
      {tr:'HCC-GOV-001 / 1: Bir öneri etkin kural değildir. Yetkili insanın aynı sürüm ve kapsam için açık kararı doğrulanmalı; doğrulanamayan kararlar beklemede kalır.',en:'HCC-GOV-001 / 1: A proposal is not effective. Verify an authorized human decision for the exact revision and scope; unverifiable decisions remain pending.'},
      {tr:'NextCouncil karar yaşam döngüsü / NextDeveloper ön ve sonraki onay: Sessizlik, yapay zekâ önerisi veya GitHub birleştirmesi kural onayı değildir.',en:'NextCouncil decision lifecycle / NextDeveloper advance and subsequent approval: Silence, an AI recommendation or a GitHub merge is not approval of a rule.'},
    ]},
    {tr:'Geliştirme, GitHub ve önizleme',en:'Development, GitHub and previews',items:[
      {tr:'NextDeveloper geliştirme, test ve localhost: Yerel deneme ile gerçek dağıtımı ayırın; kullanıcının yetkisini veya kurumdaki veriyi deneme için değiştirmeyin.',en:'NextDeveloper development, testing and localhost: Keep local testing separate from real deployment; do not change user permissions or institutional data to make a test pass.'},
      {tr:'PR ve ana dal / NextDesign eksik entegrasyon: Birleştirmeden önce kapsamı ve doğrulamayı kaydedin. Önizlemede eksik entegrasyonları tamamlanmış gibi göstermeyin.',en:'PR and main-branch safeguards / NextDesign integration gaps: Record scope and verification before merging. Mark missing preview integrations rather than presenting them as complete.'},
    ]},
    {tr:'Katılım, araştırma ve öğrenme',en:'Participation, research and learning',items:[
      {tr:'NextContribution katkı, emek ve rıza / NextAgora kanıt ve karşı görüş: Katkı ve görünürlük için kişinin izinlerini gözetin; tartışmada kanıtı, karşı görüşleri ve belirsizliği ayırın.',en:'NextContribution effort and consent / NextAgora evidence and dissent: Respect consent for attribution and visibility; separate evidence, dissent and uncertainty in deliberation.'},
      {tr:'NextArticle yayın, yazar ve hakem kuralları / NextTeach öğrenme etiği: Yayın, hakemlik ve öğrenme süreçlerinde insan katkısını ve öğrenme amacını açık tutun.',en:'NextArticle publication, author and reviewer rules / NextTeach learning ethics: Keep human contribution and learning goals explicit in publication, review and teaching.'},
    ]},
  ];
}
