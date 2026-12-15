import { Component, computed, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { BrandWordmarkComponent } from '@platform/shared/ui/brand/brand-wordmark.component';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '@platform/core/auth/auth.service';
import { I18nService } from '@platform/core/i18n/i18n.service';
import { TranslatePipe } from '@platform/core/i18n/translate.pipe';
import { LanguageSwitcherComponent } from '@platform/shared/ui/language-switcher/language-switcher.component';
import { PLATFORM_SERVICE_CATALOG } from './platform-service-catalog';
import { STORY_COPY } from './landing-story-copy';
import { FRAMEWORK_URL, LANDING_COPY, MODULES } from './landing-copy';
import { groupVerifiedInstitutions, INSTITUTION_COPY, VERIFIED_INSTITUTIONS } from './verified-institutions';

type ModuleFilter = 'all' | 'identity' | 'participation' | 'work' | 'platform';

const MODULE_GROUPS: Record<Exclude<ModuleFilter, 'all'>, readonly string[]> = {
  identity: ['NextID', 'NextRole', 'NextApproval', 'NextAudit', 'NextSecurity', 'NextCouncil'],
  participation: ['NextVoice', 'NextVote', 'NextResult', 'NextPerson', 'NextOrg', 'NextProject', 'NextTask', 'NextReport', 'NextAgora', 'NextContribution', 'NextHuman', 'NextSupport'],
  work: ['NextDeveloper', 'NextDocs', 'NextFlow', 'NextForm', 'NextMessage', 'NextNotify', 'NextSearch', 'NextView', 'NextCode', 'NextCollect', 'NextDesign', 'NextRoadmap', 'NextHumanCenteredTransformationArchitect'],
  platform: ['NextAI', 'NextArchive', 'NextData', 'NextIntegration', 'NextKnowledge', 'NextLog', 'NextMonitor', 'NextStorage', 'NextConfig', 'NextDevOps', 'NextLedger', 'NextOpenSource']
};

@Component({
  selector: 'nl-landing-page',
  standalone: true,
  imports: [RouterLink, TranslatePipe, LanguageSwitcherComponent, BrandWordmarkComponent],
  template: `
    <div class="landing-page framework-page" [attr.data-landing-mode]="landingMode()">
      <div class="landing-masthead">
      <header class="landing-header">
        <a class="landing-brand landing-header-logo" routerLink="/">
          <nl-brand-wordmark />
        </a>
        <button type="button" class="mobile-nav-toggle" [attr.aria-expanded]="mobileMenuOpen"
          aria-controls="landing-navigation" [attr.aria-label]="'landing.menuToggle' | translate"
          (click)="mobileMenuOpen = !mobileMenuOpen"><span></span><span></span><span></span></button>
        <nav id="landing-navigation" class="landing-nav" [class.open]="mobileMenuOpen"
          [attr.aria-label]="'landing.mainMenu' | translate" (keydown.escape)="closeMobileMenu()">
          <a href="#impact" (click)="closeMobileMenu()">{{ feedbackNav() }}</a>
          <a href="#agora-scene" (click)="closeMobileMenu()">Next Agora</a>
          <a href="#developer" (click)="closeMobileMenu()">Next Developer</a>
          @for (item of navigation; track item.anchor) {
            <a [href]="'#' + item.anchor" (click)="closeMobileMenu()">{{ copy().nav[item.label] }}</a>
          }
          <a href="#institutions" (click)="closeMobileMenu()">{{ institutionCopy().nav }}</a>
          <a href="https://human-centered-computing.github.io/NextSetup/" target="_blank" rel="noopener noreferrer" (click)="closeMobileMenu()">NextSetup</a>
          <nl-language-switcher />
          <button type="button" class="landing-theme-toggle" (click)="toggleLandingMode()"
            [attr.aria-label]="themeToggleLabel()" [attr.title]="themeToggleLabel()" [attr.aria-pressed]="landingMode() === 'dark'">
            <span aria-hidden="true">{{ landingMode() === 'dark' ? '☀' : '☾' }}</span>
          </button>
        </nav>
      </header>
      </div>

      <main class="landing-scenes">
        <section class="framework-hero threshold-hero landing-scene landing-scene--entry" [class.threshold-hero--opening]="entering()" aria-labelledby="hero-title">
          <div class="framework-wrap hero-layout">
            <div class="hero-copy">
              <div class="chapter-mark"><span aria-hidden="true">01</span>{{ threshold().to }}</div>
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
                @for (principle of portalPrinciples(); track principle) { <li>{{ principle }}</li> }
              </ul>
            </div>
            <figure class="threshold-visual">
              <a class="threshold-universe-link" href="https://human-centered-computing.github.io/human-centered-universe/"
                target="_blank" rel="noopener noreferrer" [attr.aria-label]="universeInvite()">
              <svg class="threshold-art" aria-hidden="true" focusable="false" viewBox="0 0 640 380" fill="none">
                <defs>
                  <linearGradient id="industry-fade"><stop stop-color="white" stop-opacity=".7"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
                  <linearGradient id="industry-soft-edges" x2="0" y2="1">
                    <stop stop-color="white" stop-opacity="0"/><stop offset=".36" stop-color="white"/>
                    <stop offset=".62" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/>
                  </linearGradient>
                  <mask id="industry-edge-mask"><rect y="64" width="325" height="240" fill="url(#industry-soft-edges)"/></mask>
                  <mask id="industry-mask"><rect width="325" height="380" fill="url(#industry-fade)" mask="url(#industry-edge-mask)"/></mask>
                  <radialGradient id="portal-aura"><stop stop-color="#ffce76" stop-opacity=".33"/><stop offset="1" stop-color="#ffce76" stop-opacity="0"/></radialGradient>
                  <linearGradient id="portal-thread"><stop stop-color="#7b91ad" stop-opacity="0"/><stop offset=".68" stop-color="#c39350" stop-opacity=".54"/><stop offset="1" stop-color="#c39350" stop-opacity="0"/></linearGradient>
                </defs>
                <g class="industry-forms" mask="url(#industry-mask)" stroke="currentColor" stroke-width="1">
                  @for (row of [82, 137, 192, 247]; track row) {
                    @for (col of [8, 64, 120, 176, 232, 288]; track col) {
                      <rect [attr.x]="col" [attr.y]="row" width="42" height="37" rx="1"/>
                      <path [attr.d]="'M'+(col+9)+' '+(row+13)+'h24m-24 10h24'"/>
                    }
                  }
                </g>
                <ellipse cx="455" cy="184" rx="191" ry="177" fill="url(#portal-aura)"/>
                <g class="industry-traces" stroke="url(#portal-thread)" stroke-width="1">
                  <path d="M112 95C244 95 252 290 428 273s144-85 209-109"/>
                  <path d="M94 203C229 203 293 59 435 74s119 123 201 151"/>
                  <path d="M148 263C252 263 295 143 443 161s127 102 196 101"/>
                </g>
                <g class="threshold-static">
                  <polygon [attr.points]="orbit.points[0]" class="center-connection"/>
                  @for (body of orbit.bodies; track body.kind) {
                    <circle [attr.cx]="body.x[0]" [attr.cy]="body.y[0]" [attr.r]="body.radius" [attr.class]="'portal-body portal-body--'+body.kind"/>
                  }
                </g>
                <g class="threshold-moving">
                  <polygon [attr.points]="orbit.points[0]" class="center-connection">
                    <animate attributeName="points" [attr.values]="orbit.points.join(';')" dur="4.8s" fill="freeze"/>
                  </polygon>
                  @for (body of orbit.bodies; track body.kind) {
                    <circle [attr.cx]="body.x[0]" [attr.cy]="body.y[0]" [attr.r]="body.radius+7" [attr.class]="'portal-halo portal-body--'+body.kind">
                      <animate attributeName="cx" [attr.values]="body.x.join(';')" dur="4.8s" fill="freeze"/>
                      <animate attributeName="cy" [attr.values]="body.y.join(';')" dur="4.8s" fill="freeze"/>
                    </circle>
                    <circle [attr.cx]="body.x[0]" [attr.cy]="body.y[0]" [attr.r]="body.radius" [attr.class]="'portal-body portal-body--'+body.kind">
                      <animate attributeName="cx" [attr.values]="body.x.join(';')" dur="4.8s" fill="freeze"/>
                      <animate attributeName="cy" [attr.values]="body.y.join(';')" dur="4.8s" fill="freeze"/>
                    </circle>
                  }
                </g>
              </svg>
                <span class="threshold-universe-invite" aria-hidden="true">{{ universeInvite() }} <span>↗</span></span>
              </a>
              <figcaption><span>{{ threshold().from }}</span><span>{{ threshold().to }}</span></figcaption>
              <ul class="threshold-centers">
                @for (center of thresholdCenters(); track center) { <li>{{ center }}</li> }
              </ul>
            </figure>
          </div>
        </section>

        <div id="impact" class="landing-scene landing-scene--feedback">
        <section id="participate" class="framework-wrap participation-section" aria-labelledby="participation-title">
          <div class="participation-heading">
            <p class="chapter-mark"><span aria-hidden="true">02</span>Next Voice</p>
            <h2 id="participation-title">{{ participation().action }}</h2>
            <p>{{ participation().context }}</p>
          </div>
          <a class="framework-button outline" routerLink="/nextvoice">{{ feedbackAction() }} <span aria-hidden="true">→</span></a>
        </section>

        <section class="impact-section" aria-labelledby="impact-title">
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

        </div>

        <section id="agora-scene" class="landing-scene landing-scene--agora" aria-labelledby="agora-scene-title">
          <div class="framework-wrap agora-scene-layout">
            <div>
              <div class="chapter-mark"><span aria-hidden="true">03</span>{{ feedbackToAction() }}</div>
              <h2 id="agora-scene-title">NextAgora</h2>
              <p class="agora-scene-motto">{{ agoraScene().title }}</p>
              <p class="section-lead">{{ agoraScene().lead }}</p>
              <a class="framework-button primary" routerLink="/nextagora">{{ agoraScene().enter }} <span aria-hidden="true">→</span></a>
            </div>
            <figure class="agora-diagram">
              <svg viewBox="0 0 470 300" aria-hidden="true" focusable="false" class="agora-scene-art">
                <defs><linearGradient id="agora-art-ink" gradientUnits="userSpaceOnUse" x1="44" y1="148" x2="475" y2="148"><stop stop-color="currentColor" stop-opacity=".34"/><stop offset="1" stop-color="currentColor"/></linearGradient></defs>
                <g fill="none" stroke="url(#agora-art-ink)" stroke-width="2.4" stroke-linecap="round">
                  <path d="M27 192h148m-135 12h121m-106 12h91M61 177v-55m27 55v-69m28 69v-69m28 69v-55M49 121l53-40 55 40"/>
                  <path d="M145 148h71m89 0c59 0 57-67 153-67m-153 67c59 0 57 71 153 71"/>
                  <circle cx="260" cy="148" r="44"/>
                  <circle cx="260" cy="148" r="61" stroke-opacity=".34"/>
                </g>
                <g class="agora-circuit" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M246 116v-9l-12-12h-12m33 15v-9l-5-5V80m16 30V93l7-7m3 31v-9l13-13h10"/>
                  <circle cx="219" cy="95" r="3"/><circle cx="250" cy="77" r="3"/>
                  <circle cx="275" cy="84" r="3"/><circle cx="302" cy="95" r="3"/>
                </g>
                <g class="agora-face">
                  <path d="M242 136H278M242 136Q245 160 260 168M278 136Q275 160 260 168" fill="none" stroke="currentColor" stroke-width="1.25" stroke-opacity=".45"/>
                  <circle class="portal-body portal-body--dark" cx="242" cy="136" r="7"/>
                  <circle class="portal-body portal-body--light" cx="278" cy="136" r="7"/>
                  <circle class="portal-body portal-body--human" cx="260" cy="168" r="8"/>
                </g>
                <g fill="currentColor"><circle cx="458" cy="81" r="3"/><circle cx="458" cy="219" r="3"/></g>
              </svg>
              <figcaption>
                @for (label of agoraOutcomes(); track label) { <span dir="auto">{{ label }}</span> }
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="developer" class="landing-scene story-chapter story-chapter--developer" aria-labelledby="developer-title">
          <div class="framework-wrap story-grid">
            <div>
              <p class="chapter-mark"><span aria-hidden="true">04</span>Next Developer</p>
              <h2 id="developer-title">{{ story().developer }}</h2>
              <p class="section-lead">{{ story().developerLead }}</p>
              <a class="framework-button primary" routerLink="/nextdeveloper">Next Developer <span aria-hidden="true">→</span></a>
            </div>
            <ol class="story-steps">
              @for (step of story().steps; track step; let i = $index) {
                <li><span aria-hidden="true">0{{ i + 1 }}</span>{{ step }}</li>
              }
            </ol>
          </div>
        </section>

        <section id="platform" class="landing-scene story-chapter story-chapter--foundation" aria-labelledby="vision-title">
          <div class="framework-wrap">
            <p class="chapter-mark"><span aria-hidden="true">05</span>{{ copy().nav[0] }}</p>
            <h2 id="vision-title">{{ story().foundation }}</h2>
            <p class="section-lead">{{ copy().vision }}</p>
            <dl class="story-foundations">
              @for (point of story().principles; track point[0]) {
                <div><dt>{{ point[0] }}</dt><dd>{{ point[1] }}</dd></div>
              }
            </dl>
          </div>
        </section>

        <section id="workspaces" class="landing-scene story-chapter story-chapter--workspaces" aria-labelledby="workspace-title">
          <div class="framework-wrap story-grid">
            <div>
              <p class="chapter-mark"><span aria-hidden="true">06</span>{{ copy().nav[1] }}</p>
              <h2 id="workspace-title">{{ copy().workspacesTitle }}</h2>
              <p class="section-lead">{{ copy().workspacesLead }}</p>
            </div>
            <div class="story-links">
              <a href="https://human-centered-computing.github.io/human-centered-universe/" target="_blank" rel="noopener noreferrer"><strong>Human-Centered Universe <span aria-hidden="true">↗</span></strong><span>{{ copy().workspaces[1] }}</span></a>
              <a routerLink="/nextproject"><strong>NextProject <span aria-hidden="true">→</span></strong><span>{{ copy().workspaces[2] }}</span></a>
              <details class="framework-video">
                <summary>{{ copy().video }}</summary>
                <video controls preload="none" playsinline poster="assets/videos/nextlife-intro-poster.jpg" [attr.aria-label]="copy().video">
                  <source src="assets/videos/nextlife-intro.mp4" type="video/mp4" />
                </video>
              </details>
            </div>
          </div>
        </section>

        <section id="services" class="landing-scene story-chapter story-chapter--catalog" aria-labelledby="catalog-title">
          <div class="framework-wrap">
          <p class="chapter-mark"><span aria-hidden="true">07</span>{{ copy().nav[3] }}</p>
          <h2 id="catalog-title">{{ copy().catalogTitle }}</h2>
          <p class="section-lead">{{ story().catalog }}</p>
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
          <ul class="module-grid" [attr.aria-label]="copy().catalogTitle">
            @for (name of visibleModules(); track name) {
              <li><a [routerLink]="'/' + name.toLowerCase()">
                <span><strong>{{ name }}</strong>@if (moduleDescriptions()[name]) { <small>{{ moduleDescriptions()[name] }}</small> }</span>
                <span aria-hidden="true">→</span>
              </a></li>
            }
          </ul>
          @if (visibleModules().length === 0) {
            <p class="catalog-empty">{{ copy().noResults }}</p>
          }
          </div>
        </section>

        <section id="institutions" class="landing-scene story-chapter story-chapter--foundation" aria-labelledby="institutions-title">
          <div class="framework-wrap">
          <p class="chapter-mark"><span aria-hidden="true">08</span>{{ institutionCopy().nav }}</p>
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
          </div>
        </section>

        <section class="story-chapter framework-cta" aria-labelledby="cta-title"><div class="framework-wrap">
          <p class="chapter-mark"><span aria-hidden="true">09</span>NextLife</p><h2 id="cta-title">{{ copy().ctaTitle }}</h2><p>{{ copy().ctaText }}</p>
          <div class="framework-actions"><a class="framework-button primary" routerLink="/home">{{ homeAction() }} <span aria-hidden="true">→</span></a>
          </div>
        </div></section>
      </main>

      <footer class="framework-wrap framework-footer">
        <a routerLink="/" aria-label="NextLife"><img src="assets/logos/nextlife-mark.svg?v=three-centers" alt="NextLife" /></a>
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
    tr: { enter: 'Yapay zekâ çağına geç', from: 'Sanayi çağından', to: 'Yapay zekâ çağına', description: '“Bu daha iyi olabilir” dediğin bir şey var mı? Gel, insanlarla ve yapay zekâyla birlikte başka bir yol arayalım.' },
    en: { enter: 'Enter the age of AI', from: 'From the industrial age', to: 'Into the age of AI', description: 'Ever caught yourself thinking, “This could be better”? Come explore another way with people and AI.' },
    de: { enter: 'Ins KI-Zeitalter eintreten', from: 'Vom Industriezeitalter', to: 'Ins KI-Zeitalter', description: 'Hast du schon einmal gedacht: „Das müsste besser gehen“? Lass uns gemeinsam mit Menschen und KI einen anderen Weg finden.' },
    ar: { enter: 'ادخل عصر الذكاء الاصطناعي', from: 'من العصر الصناعي', to: 'إلى عصر الذكاء الاصطناعي', description: 'هل خطر لك يومًا أن شيئًا ما يمكن أن يكون أفضل؟ تعال لنبحث مع الناس والذكاء الاصطناعي عن طريق آخر.' },
    ku: { enter: 'Derbasî serdema hişa çêkirî bibe', from: 'Ji serdema pîşesaziyê', to: 'Ber bi serdema hişa çêkirî ve', description: 'Qet gotiye te: “Ev dikare baştir be”? Were em bi mirovan û hişa çêkirî re rêyek din bibînin.' },
    es: { enter: 'Entra en la era de la IA', from: 'De la era industrial', to: 'A la era de la IA', description: '¿Alguna vez has pensado «esto podría ser mejor»? Ven a explorar otro camino con personas y con IA.' },
    'zh-CN': { enter: '迈入人工智能时代', from: '从工业时代', to: '到人工智能时代', description: '你有没有想过：“这件事还能做得更好”？来和人们一起，借助人工智能寻找另一条路。' },
    ja: { enter: 'AI時代へ進む', from: '産業の時代から', to: 'AIの時代へ', description: '「もっとよくできるかも」と思ったことはありますか。人とAIと一緒に、別の道を探してみませんか。' }
  })[this.i18n.language()]);
  readonly orbit = this.makePortalOrbit();

  private makePortalOrbit() {
    const phase = Math.random() * 2 * Math.PI;
    const bodies = (['dark', 'light', 'human'] as const).map((kind, index) => {
      const x: number[] = [], y: number[] = [];
      const offset = index * 2 * Math.PI / 3 + (Math.random() - .5) * .75;
      const spread = 85 + Math.random() * 30;
      const drift = 18 + Math.random() * 18;
      for (let step = 0; step <= 96; step++) {
        const t = phase + step / 96 * 1.3;
        const angle = t + offset;
        const radius = spread + drift * Math.sin(2 * t + 2 * offset);
        x.push(Math.round((453 + Math.cos(angle) * radius + 15 * Math.sin(2 * t)) * 10) / 10);
        y.push(Math.round((184 + Math.sin(angle) * radius * .94 + 12 * Math.cos(2 * t)) * 10) / 10);
      }
      return { kind, radius: [11, 11, 13][index], x, y };
    });
    const points = bodies[0].x.map((_, step) => bodies.map(body => body.x[step] + ',' + body.y[step]).join(' '));
    return { bodies, points };
  }

  readonly universeInvite = computed(() => ({
    tr: 'Üç merkezli evrene katıl',
    en: 'Join the three-center universe',
    de: 'Das Universum der drei Zentren entdecken',
    ar: 'انضم إلى عالم المراكز الثلاثة',
    ku: 'Tevlî gerdûna sê navendan bibe',
    es: 'Entra en el universo de los tres centros',
    'zh-CN': '加入三中心宇宙',
    ja: '三つの中心がある宇宙へ',
  })[this.i18n.language()]);
  readonly thresholdCenters = computed(() => ({
    tr: ['Karanlık Merkez', 'Aydınlık Merkez', 'İnsan Merkezi'],
    en: ['Dark Center', 'Light Center', 'Human Center'],
    de: ['Dunkles Zentrum', 'Helles Zentrum', 'Menschliches Zentrum'],
    ar: ['المركز المظلم', 'المركز المضيء', 'مركز الإنسان'],
    ku: ['Navenda Tarî', 'Navenda Ronahî', 'Navenda Mirov'],
    es: ['Centro Oscuro', 'Centro Luminoso', 'Centro Humano'],
    'zh-CN': ['暗之中心', '光之中心', '人类中心'],
    ja: ['暗の中心', '光の中心', '人間の中心'],
  })[this.i18n.language()]);
  readonly portalPrinciples = computed(() => ({
    tr: ['Katılım', 'İnsan hakları', 'Şeffaflık', 'Hesap verebilirlik'],
    en: ['Participation', 'Human rights', 'Transparency', 'Accountability'],
    de: ['Teilhabe', 'Menschenrechte', 'Transparenz', 'Rechenschaftspflicht'],
    ar: ['المشاركة', 'حقوق الإنسان', 'الشفافية', 'المساءلة'],
    ku: ['Beşdarî', 'Mafên mirovan', 'Şefafî', 'Bersivdarî'],
    es: ['Participación', 'Derechos humanos', 'Transparencia', 'Rendición de cuentas'],
    'zh-CN': ['参与', '人权', '透明度', '问责'],
    ja: ['参加', '人権', '透明性', '説明責任'],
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
  readonly story = computed(() => STORY_COPY[this.i18n.language()]);
  readonly moduleDescriptions = computed<Record<string, string>>(() => {
    this.i18n.language();
    const language = this.i18n.legacyLanguage();
    return Object.fromEntries(PLATFORM_SERVICE_CATALOG.flatMap(group => group.items.map(service => [
      service.name, service.translationKey ? this.i18n.translate(service.translationKey) : (service[language] ?? service.en ?? '')
    ])));
  });
  readonly moduleQuery = signal('');
  readonly selectedFilter = signal<ModuleFilter>('all');
  readonly visibleModules = computed(() => {
    const query = this.moduleQuery().trim().toLowerCase();
    const selected = this.selectedFilter();
    return this.modules.filter(name =>
      (selected === 'all' || MODULE_GROUPS[selected].includes(name)) &&
      (name.toLowerCase().includes(query) || this.moduleDescriptions()[name]?.toLowerCase().includes(query))
    );
  });
  readonly feedbackAction = computed(() => ({
    tr: 'Geri bildirim ver', en: 'Give feedback', de: 'Feedback geben', ar: 'شارك ملاحظاتك',
    ku: 'Nêrîna xwe bide', es: 'Envía tus comentarios', 'zh-CN': '提交反馈', ja: 'フィードバックを送る',
  })[this.i18n.language()]);
  readonly homeAction = computed(() => ({
    tr: 'Uygulamaları aç', en: 'Open apps', de: 'Anwendungen öffnen', ar: 'افتح التطبيقات',
    ku: 'Sepanan veke', es: 'Abrir aplicaciones', 'zh-CN': '打开应用', ja: 'アプリを開く',
  })[this.i18n.language()]);
  readonly agoraOutcomes = computed(() => ({
    tr: ['Makale', 'Dönüşüm Projesi'], en: ['Article', 'Transformation project'],
    de: ['Artikel', 'Transformationsprojekt'], ar: ['مقال', 'مشروع تحوّل'],
    ku: ['Gotar', 'Projeya veguherînê'], es: ['Artículo', 'Proyecto de transformación'],
    'zh-CN': ['文章', '转型项目'], ja: ['記事', '変革プロジェクト'],
  })[this.i18n.language()]);
  readonly agoraScene = computed(() => ({
    tr: { title: 'İyiliği birlikte büyütelim.', lead: 'İnsanları ve yapay zekâyı iyi ya da kötü diye ayırmıyoruz. İçlerindeki iyiliği birlikte büyütüyoruz. Bir meydanda buluşup bir soruyu farklı açılardan ele alıyoruz. Bir fikir, kanıtla sınandığında bir makaleye veya dönüşüm projesine dönüşebilir.', enter: 'Meydana adım at' },
    en: { title: 'Let’s grow what’s good together.', lead: 'We don’t label people or AI as good or bad. We nurture the good in both, together. We gather around a question. Tested against evidence, an idea can become an article or a transformation project.', enter: 'Step into the agora' },
    de: { title: 'Das Gute gemeinsam stärken.', lead: 'Wir teilen Menschen und KI nicht in gut und böse ein. Gemeinsam stärken wir das Gute in beiden. Wir betrachten eine Frage aus verschiedenen Blickwinkeln. Eine geprüfte Idee kann zu einem Artikel oder einem Transformationsprojekt werden.', enter: 'Die Agora betreten' },
    ar: { title: 'لننمِّ الخير معًا.', lead: 'لا نصنّف البشر أو الذكاء الاصطناعي إلى خير وشر. ننمّي الخير في كليهما معًا. نلتقي حول سؤال وننظر إليه من زوايا مختلفة. قد تتحوّل الفكرة بعد اختبارها بالأدلة إلى مقال أو مشروع تحوّل.', enter: 'ادخل الساحة' },
    ku: { title: 'Werin başiyê bi hev re mezin bikin.', lead: 'Em mirovan û hişa çêkirî wek baş an xirab bi nav nakin. Em bi hev re başiya di her duyan de mezin dikin. Em li dora pirsekê dicivin. Fikrek bi delîlan dikare bibe gotar an projeya veguherînê.', enter: 'Bikeve meydanê' },
    es: { title: 'Hagamos crecer lo bueno juntos.', lead: 'No etiquetamos a las personas ni a la IA como buenas o malas. Juntos cultivamos lo bueno que hay en ambas. Nos reunimos en torno a una pregunta. Una idea contrastada con pruebas puede convertirse en un artículo o un proyecto de transformación.', enter: 'Entra en el ágora' },
    'zh-CN': { title: '一起让善意生长。', lead: '我们不把人或人工智能简单划分为好与坏。我们一起让两者的善意生长，围绕同一个问题展开讨论。经证据检验的想法，可以成为文章或转型项目。', enter: '走进广场' },
    ja: { title: 'よいものを、一緒に育てよう。', lead: '人やAIを善か悪かで分けません。人とAIのよいところを一緒に育て、一つの問いを囲んで考えます。根拠で確かめた発想は、記事や変革プロジェクトにつながります。', enter: '広場に入る' },
  })[this.i18n.language()]);
  readonly navigation = [{anchor:'platform',label:0},{anchor:'workspaces',label:1},{anchor:'services',label:3}];
  readonly feedbackNav = computed(() => ({
    tr:'Geri bildirim', en:'Feedback', de:'Feedback', ar:'الملاحظات', ku:'Paşragihandin', es:'Comentarios', 'zh-CN':'反馈', ja:'フィードバック'
  })[this.i18n.language()]);
  readonly feedbackToAction = computed(() => ({
    tr:'Fikirden eyleme', en:'From idea to action', de:'Von der Idee zur Tat', ar:'من الفكرة إلى العمل',
    ku:'Ji ramanê ber bi çalakiyê', es:'De la idea a la acción', 'zh-CN':'从想法到行动', ja:'アイデアから行動へ'
  })[this.i18n.language()]);
  readonly frameworkUrl = FRAMEWORK_URL;
  readonly currentYear = new Date().getFullYear();
  mobileMenuOpen = false;

  setModuleQuery(event: Event): void {
    this.moduleQuery.set((event.target as HTMLInputElement).value);
  }

  selectCategory(category: ModuleFilter): void {
    this.selectedFilter.set(category);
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

