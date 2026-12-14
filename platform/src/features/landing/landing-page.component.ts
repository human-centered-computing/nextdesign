import { Component, computed, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { I18nService } from '../../core/i18n/i18n.service';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { LanguageSwitcherComponent } from '../../shared/ui/language-switcher/language-switcher.component';
import { PlatformOverviewComponent } from './platform-overview.component';
import { FRAMEWORK_URL, LANDING_COPY, MODULES } from './landing-copy';
import { groupVerifiedInstitutions, INSTITUTION_COPY, VERIFIED_INSTITUTIONS } from './verified-institutions';

type ModuleFilter = 'all' | 'identity' | 'participation' | 'work' | 'platform';

const MODULE_GROUPS: Record<Exclude<ModuleFilter, 'all'>, readonly string[]> = {
  identity: ['NextID', 'NextRole', 'NextApproval', 'NextAudit'],
  participation: ['NextVoice', 'NextVote', 'NextResult', 'NextPerson', 'NextOrg', 'NextProject', 'NextTask', 'NextReport'],
  work: ['NextDeveloper', 'NextDocs', 'NextFlow', 'NextForm', 'NextMessage', 'NextNotify', 'NextSearch', 'NextView'],
  platform: ['NextAI', 'NextArchive', 'NextData', 'NextIntegration', 'NextKnowledge', 'NextLog', 'NextMonitor', 'NextStorage']
};

@Component({
  selector: 'nl-landing-page',
  standalone: true,
  imports: [RouterLink, TranslatePipe, LanguageSwitcherComponent, PlatformOverviewComponent],
  template: `
    <div class="landing-page framework-page" [attr.data-landing-mode]="landingMode()">
      <header class="landing-header">
        <a class="landing-brand landing-header-logo" routerLink="/" [attr.aria-label]="'landing.homeAria' | translate">
          <img src="assets/logos/logo.svg" alt="NextLife" />
        </a>
        <button type="button" class="mobile-nav-toggle" [attr.aria-expanded]="mobileMenuOpen"
          aria-controls="landing-navigation" [attr.aria-label]="'landing.menuToggle' | translate"
          (click)="mobileMenuOpen = !mobileMenuOpen"><span></span><span></span><span></span></button>
        <nav id="landing-navigation" class="landing-nav" [class.open]="mobileMenuOpen"
          [attr.aria-label]="'landing.mainMenu' | translate" (keydown.escape)="closeMobileMenu()">
          @for (section of sections; track section; let i = $index) {
            <a [href]="'#' + section" (click)="closeMobileMenu()">{{ copy().nav[i] }}</a>
          }
          <a href="#institutions" (click)="closeMobileMenu()">{{ institutionCopy().nav }}</a>
          <nl-language-switcher />
          <button type="button" class="landing-theme-toggle" (click)="toggleLandingMode()"
            [attr.aria-label]="themeToggleLabel()" [attr.title]="themeToggleLabel()" [attr.aria-pressed]="landingMode() === 'dark'">
            <span aria-hidden="true">{{ landingMode() === 'dark' ? '☀' : '☾' }}</span>
          </button>
        </nav>
      </header>

      <main>
        <section class="framework-hero threshold-hero" [class.threshold-hero--opening]="entering()" aria-labelledby="hero-title">
          <div class="framework-wrap hero-layout">
            <div class="hero-copy">
              <p class="framework-eyebrow"><span class="live-dot" aria-hidden="true"></span>NextLife</p>
              <h1 id="hero-title">{{ heroStatement().title }}</h1>
              <p class="framework-tagline">{{ heroStatement().tagline }}</p>
              <p class="framework-lead">{{ threshold().description }}</p>
              <div class="framework-actions">
                <button type="button" class="framework-button threshold-entry" (click)="enterThreshold()"
                  [attr.aria-busy]="entering()" [disabled]="entering()">
                  <span>{{ threshold().enter }}</span><span class="threshold-entry-arrow" aria-hidden="true">→</span>
                </button>
              </div>
              <ul class="framework-principles">
                @for (principle of copy().principles; track principle) { <li>{{ principle }}</li> }
              </ul>
            </div>
            <figure class="threshold-visual">
              <svg aria-hidden="true" focusable="false" viewBox="0 0 640 460" fill="none">
                <defs><linearGradient id="threshold-line" x1="0" x2="640" y1="230" y2="230" gradientUnits="userSpaceOnUse">
                  <stop stop-color="#91A6BF" stop-opacity=".25"/><stop offset=".45" stop-color="#FFD38A"/>
                  <stop offset=".62" stop-color="#FFD38A"/><stop offset="1" stop-color="#8FBDF9" stop-opacity=".4"/>
                </linearGradient></defs>
                <g class="threshold-grid" stroke="#8EA8C8" stroke-opacity=".27">
                  <path d="M25 115h173M25 151h155M25 187h142M25 223h137M25 259h143M25 295h157M25 331h174"/>
                  <path d="M45 95v255M82 95v255M119 95v255M156 95v255"/>
                  <path d="M424 112l154 245M424 348l154-248M463 77l80 300M463 391l80-312"/>
                  <path d="M426 230h186M508 71v320M451 133l139 195M451 327l139-193"/>
                </g>
                <g class="threshold-orbits" stroke="url(#threshold-line)" stroke-width="1.4">
                  <ellipse cx="325" cy="230" rx="106" ry="187"/>
                  <ellipse cx="325" cy="230" rx="77" ry="162"/>
                  <ellipse cx="325" cy="230" rx="49" ry="134"/>
                  <path d="M31 300c117 0 152-142 294-142 108 0 142 32 275-66M31 158c117 0 152 150 294 150 108 0 142-32 275 62M31 230h571"/>
                  <path d="M64 111C184 111 220 71 325 71S526 94 599 203M64 347c120 0 156 39 261 39s201-23 274-133" opacity=".5"/>
                </g>
                <g fill="#FFD38A"><circle cx="325" cy="230" r="8"/><circle cx="325" cy="71" r="4"/><circle cx="325" cy="386" r="4"/></g>
                <g fill="#C6D9F8"><circle cx="543" cy="134" r="4"/><circle cx="508" cy="230" r="5"/><circle cx="451" cy="327" r="4"/><circle cx="578" cy="357" r="3"/></g>
              </svg>
              <figcaption><span>{{ threshold().from }}</span><span>{{ threshold().to }}</span></figcaption>
            </figure>
          </div>
        </section>

        <section id="participate" class="framework-wrap participation-section" aria-labelledby="participation-title">
          <div class="participation-heading">
            <p class="framework-eyebrow">{{ participation().action }}</p>
            <h2 id="participation-title">{{ participation().heading }}</h2>
            <p>{{ participation().context }}</p>
          </div>
          <a class="framework-button outline" href="#impact">{{ participation().learn }} <span aria-hidden="true">↓</span></a>
        </section>

        <section id="impact" class="impact-section" aria-labelledby="impact-title">
          <div class="framework-wrap framework-section">
            <p class="framework-eyebrow">{{ copy().impactKicker }}</p>
            <h2 id="impact-title">{{ copy().impactTitle }}</h2>
            <p class="section-lead">{{ copy().impactLead }}</p>
            <ul class="impact-grid">
              @for (step of copy().steps; track step.title; let i = $index) {
                <li><span class="impact-number" aria-hidden="true">{{ ['A','B','C'][i] }}</span><h3>{{ responsePaths().labels[i] }}</h3><p>{{ step.text }}</p></li>
              }
            </ul>
            <div class="result-panel"><span class="result-label">NextResult</span><div><h3>{{ copy().resultTitle }}</h3><p>{{ copy().result }}</p></div></div>
            <p class="impact-note">{{ copy().impactNote }}</p>
          </div>
        </section>

        <section id="audiences" class="framework-wrap audience-section" aria-labelledby="audience-title">
          <div class="audience-intro">
            <p class="framework-eyebrow">{{ copy().audienceKicker }}</p>
            <h2 id="audience-title">{{ copy().audienceTitle }}</h2>
            <p>{{ copy().audienceLead }}</p>
          </div>
          <div class="audience-grid">
            @for (audience of copy().audiences; track audience.title; let i = $index) {
              <a class="audience-card" [href]="audienceTargets[i]">
                <span class="audience-index" aria-hidden="true">0{{ i + 1 }}</span>
                <h3>{{ audience.title }}</h3>
                <p>{{ audience.text }}</p>
                <span class="audience-arrow" aria-hidden="true">↗</span>
              </a>
            }
          </div>
        </section>

        <section id="platform" class="framework-wrap framework-section vision-layout" aria-labelledby="vision-title">
          <div><p class="framework-eyebrow">{{ copy().visionKicker }}</p><h2 id="vision-title">{{ copy().visionTitle }}</h2></div>
          <div class="vision-copy"><p>{{ copy().vision }}</p><p>{{ copy().framework }}</p>
            <a class="framework-button outline" href="#platform-overview">{{ 'landing.platform' | translate }} · {{ 'landing.services' | translate }} · {{ 'developer.nav' | translate }} <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        <section id="workspaces" class="framework-wrap framework-section workspace-section" aria-labelledby="workspace-title">
          <h2 id="workspace-title">{{ copy().workspacesTitle }}</h2>
          <p class="section-lead">{{ copy().workspacesLead }}</p>
          <div class="workspace-grid">
            @for (name of workspaces; track name; let i = $index) {
              <article class="workspace-card">
                <span class="workspace-index" aria-hidden="true">0{{ i + 1 }} /</span>
                <h3>{{ name }}</h3><p>{{ copy().workspaces[i] }}</p>
                <a [href]="docUrl(name)" target="_blank" rel="noopener noreferrer">{{ copy().read }} <span aria-hidden="true">↗</span></a>
              </article>
            }
          </div>
          <aside class="research-note"><span aria-hidden="true">↔</span><p>{{ copy().research }}</p></aside>
          <details class="framework-video">
            <summary>{{ copy().video }}</summary>
            <video controls preload="none" playsinline poster="assets/videos/nextlife-intro-poster.jpg" [attr.aria-label]="copy().video">
              <source src="assets/videos/nextlife-intro.mp4" type="video/mp4" />
            </video>
          </details>
        </section>

        <section id="services" class="framework-wrap framework-section" aria-labelledby="catalog-title">
          <p class="framework-eyebrow">{{ copy().catalogKicker }}</p>
          <h2 id="catalog-title">{{ copy().catalogTitle }}</h2>
          <p class="section-lead">{{ copy().catalogLead }}</p>
          <div class="catalog-status"><strong>{{ copy().status }}</strong><p>{{ copy().statusText }}</p></div>
          <div class="catalog-tools">
            <div class="module-search">
              <label for="module-search">{{ copy().searchLabel }}</label>
              <input id="module-search" type="search" autocomplete="off" [value]="moduleQuery()"
                [placeholder]="copy().searchPlaceholder" (input)="setModuleQuery($event)" />
            </div>
            <div class="catalog-filters" role="group" [attr.aria-label]="copy().filterLabel">
              @for (filter of categoryFilters; track filter; let i = $index) {
                <button type="button" [class.active]="selectedFilter() === filter"
                  [attr.aria-pressed]="selectedFilter() === filter" (click)="selectCategory(filter)">{{ copy().filters[i] }}</button>
              }
            </div>
            <p class="catalog-count" role="status" aria-live="polite">{{ visibleModules().length }} / {{ modules.length }} {{ copy().visibleLabel }}</p>
          </div>
          <ul class="module-grid" [attr.aria-label]="copy().documentation">
            @for (name of visibleModules(); track name) {
              <li><a [href]="docUrl(name)" target="_blank" rel="noopener noreferrer"><span>{{ name }}</span><span aria-hidden="true">↗</span></a></li>
            }
          </ul>
          @if (visibleModules().length === 0) {
            <p class="catalog-empty">{{ copy().noResults }}</p>
          }
          <div class="core-panel"><div><span class="core-mark" aria-hidden="true">Core /</span><h3>{{ copy().coreTitle }}</h3><p>{{ copy().coreText }}</p></div>
            <a [href]="docUrl('Core')" target="_blank" rel="noopener noreferrer">{{ copy().coreRead }} <span aria-hidden="true">↗</span></a>
          </div>
          <p class="repository-access">{{ copy().access }}</p>
        </section>

        <section id="institutions" class="framework-wrap framework-section institutions-section" aria-labelledby="institutions-title">
          <h2 id="institutions-title">{{ institutionCopy().title }}</h2>
          <p class="section-lead">{{ institutionCopy().description }}</p>
          @if (institutionGroups().length === 0) {
            <p class="catalog-empty">{{ institutionCopy().empty }}</p>
          } @else {
            <div class="institution-grid">
              @for (group of institutionGroups(); track group.countryCode) {
                <article class="institution-country">
                  <h3>{{ group.country }}</h3>
                  <ul>
                    @for (institution of group.institutions; track institution.name) {
                      <li>{{ institution.name }}</li>
                    }
                  </ul>
                </article>
              }
            </div>
          }
        </section>

        <nl-platform-overview />

        <section class="framework-cta" aria-labelledby="cta-title"><div class="framework-wrap">
          <p class="framework-eyebrow">NEXTLIFE × HUMAN-CENTERED COMPUTING</p><h2 id="cta-title">{{ copy().ctaTitle }}</h2><p>{{ copy().ctaText }}</p>
          <div class="framework-actions"><a class="framework-button primary" [href]="frameworkUrl" target="_blank" rel="noopener noreferrer">{{ copy().frameworkLink }} <span aria-hidden="true">↗</span></a>
          </div>
        </div></section>
      </main>

      <footer class="framework-wrap framework-footer">
        <a routerLink="/" aria-label="NextLife"><img src="assets/logos/nextlife-mark.svg" alt="NextLife" /></a>
        <div><p>{{ copy().founder }} <a [href]="frameworkUrl + '/blob/main/docs/attribution/ORIGIN.md'" target="_blank" rel="noopener noreferrer">Murat Delen</a></p>
          <a [href]="frameworkUrl + '/blob/main/docs/attribution/CONTRIBUTORS.md'" target="_blank" rel="noopener noreferrer">{{ copy().contributors }} ↗</a></div>
        <small>© {{ currentYear }} NextLife</small>
      </footer>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './landing-page.component.scss'
})
export class LandingPageComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly i18n = inject(I18nService);
  readonly landingMode = signal<'light' | 'dark'>(this.readLandingMode());
  readonly themeToggleLabel = computed(() => ({
    tr: 'Koyu tema', en: 'Dark theme', de: 'Dunkles Design', ar: 'المظهر الداكن',
    ku: 'Mijara tarî', es: 'Tema oscuro', 'zh-CN': '深色主题', ja: 'ダークテーマ'
  })[this.i18n.language()]);
  toggleLandingMode(): void {
    const next = this.landingMode() === 'dark' ? 'light' : 'dark';
    this.landingMode.set(next);
    try { localStorage.setItem('nextlife.publicLandingMode', next); } catch { /* preference remains available for this view */ }
  }
  private readLandingMode(): 'light' | 'dark' {
    try { return localStorage.getItem('nextlife.publicLandingMode') === 'dark' ? 'dark' : 'light'; } catch { return 'light'; }
  }
  readonly entering = signal(false);
  readonly threshold = computed(() => ({
    tr: { enter: 'Yapay zekâ çağına geç', from: 'Sanayi çağından', to: 'Yapay zekâ çağına', description: 'Kendi çalışma alanına adım at. İnsanlarla ve yapay zekâyla birlikte sorunlara başka bir açıdan bak; neyin değişeceğine insanlar karar versin.' },
    en: { enter: 'Enter the age of AI', from: 'From the industrial age', to: 'Into the age of AI', description: 'Step into your own workspace. Look at problems from new angles with people and AI, and keep people in charge of what changes.' },
    de: { enter: 'Ins KI-Zeitalter eintreten', from: 'Vom Industriezeitalter', to: 'Ins KI-Zeitalter', description: 'Betritt deinen eigenen Arbeitsbereich. Betrachte Probleme mit Menschen und KI aus neuen Blickwinkeln. Menschen entscheiden, was sich ändert.' },
    ar: { enter: 'ادخل عصر الذكاء الاصطناعي', from: 'من العصر الصناعي', to: 'إلى عصر الذكاء الاصطناعي', description: 'ادخل مساحة عملك. انظر إلى المشكلات من زوايا جديدة مع البشر والذكاء الاصطناعي، واترك قرار التغيير للبشر.' },
    ku: { enter: 'Derbasî serdema hişa çêkirî bibe', from: 'Ji serdema pîşesaziyê', to: 'Ber bi serdema hişa çêkirî ve', description: 'Bikeve qada xebata xwe. Bi mirov û hişa çêkirî re ji aliyên nû li pirsgirêkan binêre; bila mirov biryar bidin.' },
    es: { enter: 'Entra en la era de la IA', from: 'De la era industrial', to: 'A la era de la IA', description: 'Entra en tu propio espacio de trabajo. Mira los problemas desde nuevas perspectivas con otras personas y con IA; las personas deciden qué cambia.' },
    'zh-CN': { enter: '迈入人工智能时代', from: '从工业时代', to: '到人工智能时代', description: '进入自己的工作空间，与人和人工智能一起从新角度看待问题。改变什么，由人决定。' },
    ja: { enter: 'AI時代へ進む', from: '産業の時代から', to: 'AIの時代へ', description: '自分のワークスペースへ。人とAIが協力して課題を新しい角度から考え、何を変えるかは人が決めます。' }
  })[this.i18n.language()]);
  readonly responsePaths = computed(() => ({
    tr: { title: 'Sözün nereye gider?', intro: 'Bir ihtiyacını, görüşünü ya da desteğini paylaş. Geri bildirim, ihtiyaca göre üç farklı yoldan birini açabilir.', labels: ['Bilgi veya gerekçeli yanıt', 'Çözüm için bir süreç', 'Kurumsal dönüşüm projesi'] },
    en: { title: 'Where does your voice go?', intro: 'Share a need, an opinion or your support. Feedback can open one of three paths, depending on what is needed.', labels: ['Information or a reasoned response', 'A process to solve the issue', 'An institutional transformation project'] },
    de: { title: 'Was geschieht mit deiner Stimme?', intro: 'Teile einen Bedarf, eine Meinung oder deine Unterstützung. Je nach Bedarf gibt es drei mögliche Wege.', labels: ['Information oder begründete Antwort', 'Ein Verfahren zur Lösung', 'Ein institutionelles Transformationsprojekt'] },
    ar: { title: 'إلى أين يصل صوتك؟', intro: 'شارك احتياجك أو رأيك أو دعمك. قد تفتح ملاحظتك أحد ثلاثة مسارات، بحسب الحاجة.', labels: ['معلومة أو رد معلّل', 'إجراء لمعالجة المشكلة', 'مشروع للتحول المؤسسي'] },
    ku: { title: 'Dengê te diçe ku derê?', intro: 'Pêdivî, nêrîn an piştgiriya xwe parve bike. Li gorî pêdiviyê, paşxuyan dikare yek ji sê riyan veke.', labels: ['Agahî an bersiveke bi sedem', 'Pêvajoyek ji bo çareseriyê', 'Projeyek ji bo veguhertina sazî'] },
    es: { title: '¿Adónde llega tu voz?', intro: 'Comparte una necesidad, una opinión o tu apoyo. Según lo que haga falta, tu aporte puede abrir uno de tres caminos.', labels: ['Información o respuesta razonada', 'Un proceso para resolver el problema', 'Un proyecto de transformación institucional'] },
    'zh-CN': { title: '你的声音会去向哪里？', intro: '分享你的需求、意见或支持。根据实际情况，反馈可以开启三条路径中的一条。', labels: ['提供信息或说明理由', '启动解决问题的流程', '发起机构转型项目'] },
    ja: { title: 'あなたの声はどこへ届く？', intro: '要望、意見、賛同を伝えてください。寄せられた声は、必要に応じて三つの道のいずれかにつながります。', labels: ['情報提供や理由を添えた回答', '解決に向けた手続き', '組織の変革プロジェクト'] },
  })[this.i18n.language()]);
  readonly participation = computed(() => ({
    tr: { invite: 'Her gün karşına çıkan bir sorun var mı? Onu en iyi yaşayan bilir. NextLife’ta dönüşüm senin deneyiminle başlar. Yapay zekâ anlamamıza ve seçenek üretmemize yardım eder; kararı insanlar verir.', action: 'Nasıl katkı sunabilirim?', heading: 'Bir deneyim, bir değişimin başlangıcı olabilir', context: 'Örneğin bir hizmete ulaşmak beklediğinden zorsa, nerede zorlandığını anlat. İlk adımın bir çözüm yazmak olması gerekmiyor. Bir gözlem de katkıdır.', steps: ['Deneyimini paylaş', 'Birlikte tartış ve incele', 'Çözümü dene', 'İnsana faydasını ölç'], learn: 'Geri bildirim nasıl ilerler?' },
    en: { invite: 'What gets in your way every day? You know it best because you live it. At NextLife, change starts with your experience. AI helps us understand and explore options; people make the decisions.', action: 'How can I contribute?', heading: 'One experience can start a change', context: 'If a service is harder to access than you expected, tell us where you got stuck. You do not need to bring a solution. An observation is a contribution too.', steps: ['Share your experience', 'Discuss and examine together', 'Try a solution', 'Measure the benefit to people'], learn: 'How does feedback move forward?' },
    de: { invite: 'Was erschwert deinen Alltag? Du kennst es am besten. Bei NextLife beginnt Veränderung mit deiner Erfahrung. KI hilft beim Verstehen und beim Finden von Möglichkeiten; Menschen entscheiden.', action: 'Wie kann ich beitragen?', heading: 'Eine Erfahrung kann Veränderung anstoßen', context: 'Wenn eine Dienstleistung schwerer erreichbar ist als erwartet, beschreibe das Hindernis. Du brauchst noch keine Lösung. Auch eine Beobachtung ist ein Beitrag.', steps: ['Erfahrung teilen', 'Gemeinsam diskutieren und prüfen', 'Eine Lösung erproben', 'Den Nutzen für Menschen messen'], learn: 'Was geschieht mit Rückmeldungen?' },
    ar: { invite: 'ما الذي يصعّب عليك حياتك اليومية؟ أنت أدرى بتجربتك. في NextLife يبدأ التغيير منها. يساعدنا الذكاء الاصطناعي على الفهم واستكشاف الخيارات، والقرار للبشر.', action: 'كيف أساهم؟', heading: 'تجربة واحدة قد تبدأ تغييرًا', context: 'إذا كان الوصول إلى خدمة أصعب مما توقعت، فأخبرنا أين واجهت صعوبة. لا تحتاج إلى تقديم حل؛ فالملاحظة مساهمة أيضًا.', steps: ['شارك تجربتك', 'ناقش وافحص معنا', 'جرّب حلًا', 'قس الفائدة للناس'], learn: 'كيف تُتابَع الملاحظات؟' },
    ku: { invite: 'Çi rojane karê te dijwar dike? Tu herî baş dizanî. Li NextLife guhertin bi ezmûna te dest pê dike. Hişa çêkirî di têgihiştin û dîtina vebijarkan de alîkar e; mirov biryar didin.', action: 'Ez çawa beşdar bibim?', heading: 'Ezmûnek dikare guhertinekê bide destpêkirin', context: 'Ger gihîştina xizmetekê ji ya ku te texmîn kir dijwartir be, bêje li ku derê astengî hebû. Pêwîst nake çareseriyekê bînî; çavdêrî jî beşdariyek e.', steps: ['Ezmûna xwe parve bike', 'Bi hev re nîqaş û lêkolîn bikin', 'Çareseriyekê biceribîne', 'Feydeya ji bo mirovan bipîve'], learn: 'Paşxuyan çawa pêş diçe?' },
    es: { invite: '¿Qué te dificulta el día a día? Tú lo conoces de primera mano. En NextLife, el cambio empieza con tu experiencia. La IA ayuda a entender y explorar opciones; las personas deciden.', action: '¿Cómo puedo contribuir?', heading: 'Una experiencia puede iniciar un cambio', context: 'Si te cuesta acceder a un servicio, cuéntanos dónde te quedaste. No hace falta traer una solución. Una observación también es una contribución.', steps: ['Comparte tu experiencia', 'Debate y analiza en equipo', 'Prueba una solución', 'Mide el beneficio para las personas'], learn: '¿Qué pasa con los comentarios?' },
    'zh-CN': { invite: '日常生活中有什么让你感到不便？亲身经历的人最了解。NextLife 从你的体验出发。人工智能帮助我们理解问题、探索选择，最终由人作出决定。', action: '我能如何参与？', heading: '一次经历可以成为改变的起点', context: '如果某项服务比预想的更难使用，请告诉我们遇到了什么障碍。你不必先提出解决方案，分享观察也是一种贡献。', steps: ['分享你的经历', '共同讨论和分析', '试行解决方案', '衡量对人的实际益处'], learn: '反馈会如何处理？' },
    ja: { invite: '日々の暮らしで困っていることはありませんか。いちばんよく知っているのは、実際に経験したあなたです。NextLife はその経験から変化を始めます。AI は理解と選択肢の検討を助け、決めるのは人です。', action: 'どうすれば参加できますか？', heading: '一つの経験が変化のきっかけに', context: 'サービスが使いにくいと感じたら、どこで困ったか教えてください。解決策を用意する必要はありません。気づきを伝えることも貢献です。', steps: ['経験を共有する', '一緒に話し合い、検討する', '解決策を試す', '人への効果を測る'], learn: 'フィードバックはどう活かされますか？' }
  })[this.i18n.language()]);
  readonly heroStatement = computed(() => ({
    tr: { title: 'Yapay zekâ çağında insan merkezli dönüşüm', tagline: 'İnsan ve yapay zekâ ortaklığında insan için dönüşüm' },
    en: { title: 'Human-centered transformation in the age of AI', tagline: 'Transformation for people, through human–AI partnership' },
    de: { title: 'Menschenzentrierte Transformation im Zeitalter der KI', tagline: 'Transformation für Menschen durch die Zusammenarbeit von Mensch und KI' },
    ar: { title: 'تحوّل متمحور حول الإنسان في عصر الذكاء الاصطناعي', tagline: 'تحوّل من أجل الإنسان بالشراكة بين البشر والذكاء الاصطناعي' },
    ku: { title: 'Veguhertina mirov-navendî di serdema hişa çêkirî de', tagline: 'Ji bo mirovan, bi hevkariya mirov û hişa çêkirî' },
    es: { title: 'Transformación centrada en las personas en la era de la IA', tagline: 'Transformación para las personas mediante la colaboración entre humanos e IA' },
    'zh-CN': { title: '人工智能时代以人为中心的转型', tagline: '人与人工智能携手，推动以人为本的转型' },
    ja: { title: 'AI時代の人間中心の変革', tagline: '人とAIの協働で、人のための変革を' },
  })[this.i18n.language()]);
  readonly copy = computed(() => LANDING_COPY[this.i18n.language()]);
  readonly institutionCopy = computed(() => INSTITUTION_COPY[this.i18n.language()]);
  readonly institutionGroups = computed(() => groupVerifiedInstitutions(VERIFIED_INSTITUTIONS, this.i18n.locale()));
  readonly modules = MODULES;
  readonly categoryFilters: ModuleFilter[] = ['all', 'identity', 'participation', 'work', 'platform'];
  readonly audienceTargets = ['#impact', '#service-details', '#developer'];
  readonly moduleQuery = signal('');
  readonly selectedFilter = signal<ModuleFilter>('all');
  readonly visibleModules = computed(() => {
    const query = this.moduleQuery().trim().toLowerCase();
    const selected = this.selectedFilter();
    return this.modules.filter(name =>
      (selected === 'all' || MODULE_GROUPS[selected].includes(name)) &&
      name.toLowerCase().includes(query)
    );
  });
  readonly workspaces = ['NextAgora', 'Human-Centered Universe', 'NextProject'];
  readonly sections = ['platform', 'workspaces', 'impact', 'services'];
  readonly frameworkUrl = FRAMEWORK_URL;
  readonly currentYear = new Date().getFullYear();
  mobileMenuOpen = false;

  setModuleQuery(event: Event): void {
    this.moduleQuery.set((event.target as HTMLInputElement).value);
  }

  selectCategory(category: ModuleFilter): void {
    this.selectedFilter.set(category);
  }

  docUrl(name: string): string {
    if (name === 'Human-Centered Universe') return 'https://github.com/human-centered-computing/human-centered-universe';
    const file = this.i18n.language() === 'tr' ? 'README.tr.md' : 'README.md';
    return `${FRAMEWORK_URL}/blob/main/${name}/${file}`;
  }

  async enterThreshold(): Promise<void> {
    if (this.entering()) return;
    this.entering.set(true);
    try {
      if (typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        await new Promise<void>(resolve => window.setTimeout(resolve, 360));
      }
      await this.login();
    } finally {
      this.entering.set(false);
    }
  }

  async login(): Promise<void> {
    this.closeMobileMenu();
    if (await this.auth.initialize().catch(() => false)) {
      await this.router.navigate(['/home']);
      return;
    }
    await this.auth.login('/home');
  }

  closeMobileMenu(): void { this.mobileMenuOpen = false; }
}

