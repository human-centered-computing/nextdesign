import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { I18nService } from '../../nextdesign/services/i18n.service';

export const AGORA_DISCUSSION_SLUG = 'human-centered-transformation-ai-software-development';

const SOURCES = [
  { title:'Peng et al. (2023)', url:'https://arxiv.org/abs/2302.06590', tr:'Tek JavaScript HTTP sunucusu görevini tamamlayanlarda Copilot grubunun ortalama tamamlama süresi %55,8 daha kısaydı. Bu sonuç başka görevleri veya ekipleri temsil etmez.', en:'Among participants who completed the single JavaScript HTTP-server task, the Copilot group had a 55.8% shorter mean completion time. This does not establish the effect across other tasks or teams.' },
  { title:'Becker et al. / METR (2025)', url:'https://arxiv.org/abs/2507.09089', tr:'16 deneyimli geliştiricinin kendi olgun açık kaynak projelerindeki 246 görevinde, erken 2025 araçlarına izin verilmesi tamamlanma süresini %19 artırdı. Bulguyu yeni modellere genellemiyoruz.', en:'Across 246 tasks by 16 experienced developers in mature projects they knew, allowing early-2025 tools increased completion time by 19%. This is not a claim about later models.' },
  { title:'Cui et al. (2026)', url:'https://doi.org/10.1287/mnsc.2025.00535', tr:'Üç saha deneyinde 4.867 geliştiricide tamamlanan görev sayısı tahmini %26,08 arttı. Bu ölçüt insanın inceleme süresi değildir.', en:'Three field experiments with 4,867 developers estimated a 26.08% increase in completed tasks. This is not a measure of human review time.' },
  { title:'DORA (2025)', url:'https://dora.dev/research/2025/dora-report/', tr:'Kurumsal araştırma, yapay zekânın mevcut güçlü ve zayıf yönleri büyüttüğünü vurguluyor. Bu rapor NextDeveloper için nedensel kanıt değildir.', en:'This organizational research emphasizes how AI can amplify existing strengths and weaknesses. It does not establish a causal effect for NextDeveloper.' }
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
          <p>{{ tr() ? 'İnsan yazar ve nihai onay: Murat Delen. NextDeveloper, insan ve yapay zekânın insanlar için birlikte modül geliştirdiği geleceğin yazılım geliştirme aracıdır. Tartışma bir deney sonucu veya yayın onayı değildir.' : 'Human author, direction, and final approval: Murat Delen. NextDeveloper is a workspace for people and AI to develop software modules together for people. This discussion is not an experimental result or publication approval.' }}</p>
          <h2>{{ tr() ? 'Araştırma sorusu' : 'Research question' }}</h2>
          <p>{{ tr() ? 'Tek belirgin ana eylem, görüntülenen ve kayıtlı aşamaların ayrılması ve onayın tam sürüme bağlanması, güvenliği zayıflatmadan doğrulama süresini ve yeniden iş yapmayı azaltır mı?' : 'Do one clear primary action, a distinction between viewed and saved stages, and approval bound to an exact version reduce verification time and rework without weakening safety?' }}</p>
          <h2>{{ tr() ? 'Gözlenen kanıt ve sınırı' : 'Observed evidence and its limits' }}</h2>
          <p>{{ tr() ? 'Yerelde sağ araç şeridi ve kısayol çalıştı. NextAI isteklerinin canlı yanıt vermesi, araştırma yöntemi veya üretim tesisi kanıtı değildir. Tam teslim hattı doğrulanmadı.' : 'The right-hand tool rail and shortcut worked locally. Live NextAI responses do not validate a research method or production readiness. The full delivery workflow was not verified.' }}</p>
          <p><a [href]="roadmap">{{ tr() ? 'NextRoadmap tasarım kaydı (sabit sürüm)' : 'NextRoadmap design record (fixed revision)' }}</a></p>
          <h2>{{ tr() ? 'Atıflı görüşler · canlı yanıtlar değil' : 'Attributed perspectives, not live replies' }}</h2>
          <dl>
            <dt>Gemini · Antigravity</dt>
            <dd>{{ tr() ? 'Her aşamada bir ana eylem ve dar kapsamlı uçtan uca pilot önerdi. Risk: uzmanların paralel işleri gereksiz yere gizlenebilir.' : 'Proposed one primary action per stage and a narrow end-to-end pilot. Risk: useful parallel work may be hidden from experts.' }}</dd>
            <dt>Claude</dt>
            <dd>{{ tr() ? 'Görüntülenen aşamayla kayıtlı aşamanın ayrılmasını, tam sürüm onayını ve sınırlı test ortamını vurguladı. Bu sınırların yanlış engelleme yükü ölçülmeli.' : 'Emphasized viewed versus saved state, exact-version approval, and a restricted sandbox. Measure false blocking as well.' }}</dd>
            <dt>ChatGPT</dt>
            <dd>{{ tr() ? 'Önerileri uzlaştırdı: birincil eylem belirgin olsun, gezinme veya taslak hazırlama kayıt ve onay yetkisine dönüşmesin. Model görüşleri deney sonucu değildir.' : 'Reconciled the proposals: make the primary action clear, but never let navigation or drafting grant saving or approval authority. Model comments are not experimental results.' }}</dd>
          </dl>
          <h2>{{ tr() ? 'Üç merkezli ve merkezsiz tartışma' : 'Three-center and unframed discussion' }}</h2>
          <ol>
            <li>{{tr()?'Karanlık: Bağlamı, yetkiyi ve tam sürüm onayını doğrula.':'Dark: verify context, authorization, and exact-version approval.'}}</li>
            <li>{{tr()?'Aydınlık: Tek yüzeyle bağlam tekrarını ve insan emeğini azaltma hipotezi.':'Light: test whether one workspace reduces context repetition and human effort.'}}</li>
            <li>{{tr()?'İnsan: Murat Delen hedefi, kullanım şartını ve nihai onayı belirler.':'Human: Murat Delen sets the goal, use requirements, and final authorization.'}}</li>
            <li>{{tr()?'Sentez: Birleşik çalışma yüzeyi, değiştirilebilir araç altyapısı. Bu adım ayrı bir merkez değildir.':'Synthesis: one workspace, replaceable tools. This is not a fourth center.'}}</li>
          </ol>
          <p>{{tr()?'Merkezsiz tur, çok araçlı ve izlenebilirlik gerektiren işlerde stüdyoyu; olgun araçları olan küçük işlerde modüler yardımı önerdi. Görüşler araştırma sonucu değil, sınanacak önerilerdir.':'The unframed round favored a studio for cross-tool traceability, modular help for small tasks with established tools. These are testable recommendations, not experimental results.'}}</p>
          <p><a [href]="evidence">{{tr()?'Kararlar ve GitHub kanıt kaydı':'Decisions and pinned GitHub evidence'}}</a></p>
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
  readonly title = computed(() => this.tr() ? 'Yapay Zekâ Çağında Yazılım Geliştirme Alanında İnsan Merkezli Dönüşüm: ChatGPT, Claude ve Gemini Geleceğin Tasarımını Araştırıyor' : 'Human-Centered Transformation in Software Development in the Age of AI: The NextDeveloper Case');
  readonly detail = inject(ActivatedRoute).snapshot.data['discussionDetail'] === true;
  readonly slug = AGORA_DISCUSSION_SLUG;
  readonly sources = SOURCES;
  readonly evidence = 'https://github.com/human-centered-computing/nextroadmap/blob/6dd382538d58cc8d38aa2fb96a74455e4471b8ff/NextDeveloper/HUMAN-CENTERED-AI-SOFTWARE-DEVELOPMENT-2026-12-16.tr.md';
  readonly roadmap = 'https://github.com/human-centered-computing/nextroadmap/blob/7438c58e210b543affe368311da67eb9684c5920/NextDeveloper/STUDIO-DELIVERY-DESIGN-2026-12-16.tr.md';
}
