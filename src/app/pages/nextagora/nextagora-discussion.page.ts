import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { I18nService } from '../../nextdesign/services/i18n.service';

export const AGORA_DISCUSSION_SLUG = 'human-centered-transformation-ai-software-development';

const SOURCES = [
  { title:'Peng et al. (2023)', url:'https://arxiv.org/abs/2302.06590', tr:'Belirli bir yazılım görevi üzerine çalışma.', en:'A study of a specific software task.' },
  { title:'Becker et al. / METR (2025)', url:'https://arxiv.org/abs/2507.09089', tr:'Deneyimli geliştiricilerle yürütülen çalışma.', en:'A study with experienced developers.' }
] as const;

@Component({
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="nd-card" [attr.lang]="tr() ? 'tr' : 'en'">
      <nav [attr.aria-label]="tr() ? 'Tartışma gezintisi' : 'Discussion navigation'">
        @if (detail) { <a routerLink="/nextagora">NextAgora</a> }
      </nav>
      <p class="nd-banner" role="status"><strong>{{ tr() ? (detail ? 'Tartışma duraklatıldı.' : 'Aşağıdaki arşiv konusu duraklatıldı.') : (detail ? 'Discussion paused.' : 'The archive topic below is paused.') }}</strong>
        {{ tr() ? 'Bu arşiv konusunda, yazarın kararıyla SCIE düzeyinde başvuru hazırlığı doğrulanana kadar yeni yanıt açılmayacak. Bu bölüm önceki kaydı gösterir.' : 'At the author’s direction, this archive topic will not accept replies until SCIE submission readiness is confirmed. This section shows the previous record.' }}
      </p>
      @if (!detail) {
        <h1>NextAgora</h1>
        <h2>{{ tr() ? 'Yerel araştırma tartışmaları' : 'Local research discussions' }}</h2>
        <p>{{tr() ? 'Arşiv konusu salt okunur. Açık bir tura ayrı insan katkısı alanından katılabilirsin.' : 'The archive is read-only. Prepare feedback on an open round in the separate human contribution area.'}}</p>
        <p>{{ tr() ? 'İnsan Merkezli Dönüşüm · Makale dizisi' : 'Human-Centered Transformation' }}</p>
        <a [routerLink]="['/nextagora','discussions',slug]">{{title()}}</a>
        <p><a routerLink="/nextagora/contribute">{{ tr() ? 'Açık tura insan katkısı hazırla' : 'Prepare a human contribution to an open round' }}</a></p>
      } @else {
        <article>
          <p>{{ tr() ? 'Açık araştırma tartışması · Makale ön hazırlığı · Yerel, salt okunur pilot' : 'Open research discussion · Article precursor · Local, read-only pilot' }}</p>
          <p>{{ tr() ? 'İnsan Merkezli Dönüşüm · Makale dizisi' : 'Human-Centered Transformation' }}</p>
          <h1>{{title()}}</h1>
          <p>{{ tr() ? 'NextDeveloper, insan ve yapay zekânın insanlar için birlikte modül geliştirdiği geleceğin yazılım geliştirme aracıdır. Tartışma bir deney sonucu veya yayın onayı değildir.' : 'NextDeveloper is a workspace for people and AI to develop software modules together for people. This discussion is not an experimental result or publication approval.' }}</p>
          <h2>{{ tr() ? 'Araştırma sorusu' : 'Research question' }}</h2>
          <p>{{ tr() ? 'Tek belirgin ana eylem, görüntülenen ve kayıtlı aşamaların ayrılması ve onayın tam sürüme bağlanması, güvenliği zayıflatmadan doğrulama süresini ve yeniden iş yapmayı azaltır mı?' : 'Do one clear primary action, a distinction between viewed and saved stages, and approval bound to an exact version reduce verification time and rework without weakening safety?' }}</p>
          <h2>{{ tr() ? 'Değerlendirme çerçevesi' : 'Evaluation framework' }}</h2>
          <ol>
            <li>{{tr()?'Karanlık: Başka hangi tasarım seçenekleri var?':'Dark: What other design choices are possible?'}}</li>
            <li>{{tr()?'Aydınlık: Seçimleri hangi kanıtla karşılaştırabiliriz?':'Light: What evidence could distinguish the options?'}}</li>
            <li>{{tr()?'İnsan: Karar hakkı kimde ve sonuç kimi etkiler?':'Human: Who can decide and who is affected?'}}</li>
          </ol>
          <p><a [href]="evidence">{{tr()?'Açık NextAgora çalışma dizini':'Public NextAgora study folder'}}</a></p>
          <h2>{{ tr() ? 'Dış araştırma' : 'External research' }}</h2>
          <ul>@for (source of sources; track source.url) { <li><a [href]="source.url">{{source.title}}</a>: {{tr() ? source.tr : source.en}}</li> }</ul>
          <h2>{{ tr() ? 'Nasıl sınayacağız?' : 'How could we test it?' }}</h2>
          <p>{{ tr() ? 'Önce katılımcısız sentetik görevlerde mevcut ve aday arayüzü aynı izinler ve girdilerle karşılaştır. Tamamlama süresi, yeniden iş, yanlış/geçersiz onay ve doğru işlemin gereksiz engellenmesini ölç. İlk kabul kapısı: Yetkisiz veya eski sürüme bağlı geçiş kalıcı değişiklik oluşturmamalı.' : 'First compare the existing and candidate interfaces on synthetic, participant-free tasks with the same permissions and inputs. Measure completion time, rework, invalid approvals, and unnecessary blocking. First gate: no unauthorized or stale-version transition may make a persistent change.' }}</p>
          <p>{{ tr() ? 'NextArticle devri: doğrulanmadı; deney bulguları ve yetkili yazarın tam paket kararı henüz yok. İnsan katılımcılı pilot: doğrulanmadı; kurumun etik, onam ve veri koruma şartları ayrıca karşılanmalı.' : 'NextArticle handoff: not verified; results and an authorized author decision for this exact packet are absent. Human-participant pilot: not verified; institutional ethics, consent, and data protection requirements are separate.' }}</p>
          <p><strong>{{ tr() ? 'Bu ekranda canlı tartışma veya yanıt ekleme yok.' : 'This page does not run a live debate or accept replies.' }}</strong></p>
        </article>
      }
    </section>
  `
})
export class NextAgoraDiscussionPage {
  private readonly i18n = inject(I18nService);
  readonly tr = computed(() => this.i18n.lang() === 'tr');
  readonly title = computed(() => this.tr() ? 'Yapay Zekâ Çağında Yazılım Geliştirme Alanında İnsan Merkezli Dönüşüm: NextDeveloper Örneği' : 'Human-Centered Transformation in Software Development in the Age of AI: The NextDeveloper Case');
  readonly detail = inject(ActivatedRoute).snapshot.data['discussionDetail'] === true;
  readonly slug = AGORA_DISCUSSION_SLUG;
  readonly sources = SOURCES;
  readonly evidence = 'https://github.com/human-centered-computing/nextagora/tree/main/NA-00000000001';
}
