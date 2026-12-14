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
          <a class="nav-login" routerLink="/home" (click)="closeMobileMenu()">{{ 'landing.applications' | translate }}</a>
        </nav>
      </header>

      <main>
        <section class="framework-hero" aria-labelledby="hero-title">
          <div class="framework-wrap hero-layout">
            <div class="hero-copy">
              <p class="framework-eyebrow"><span class="live-dot" aria-hidden="true"></span>NextLife</p>
              <h1 id="hero-title">{{ heroStatement().title }}</h1>
              <p class="framework-tagline">{{ heroStatement().tagline }}</p>
              <p class="framework-lead">{{ copy().lead }}</p>
              <div class="framework-actions">
                <button type="button" class="framework-button primary" (click)="login()">{{ 'landing.login' | translate }} <span aria-hidden="true">→</span></button>
                <a class="framework-button ghost" href="#audiences">{{ copy().explore }} <span aria-hidden="true">↗</span></a>
              </div>
              <ul class="framework-principles">
                @for (principle of copy().principles; track principle) { <li>{{ principle }}</li> }
              </ul>
            </div>
            <div class="journey-panel">
              <div class="journey-art" aria-hidden="true"><div class="orbit orbit-outer"></div><div class="orbit orbit-inner"></div><span class="orbit-point point-one"></span><span class="orbit-point point-two"></span><span class="orbit-point point-three"></span><img src="assets/logos/nextlife-mark.svg" alt="" /></div>
              <div class="journey-heading"><span>{{ copy().diagramLabel }}</span></div>
              <ol class="journey-list">
                @for (step of copy().diagram; track step; let i = $index) {
                  <li><span aria-hidden="true">0{{ i + 1 }}</span><strong>{{ step }}</strong></li>
                }
              </ol>
              <p>{{ copy().diagramNote }}</p>
            </div>
          </div>
          <div class="framework-wrap framework-facts">
            <div><strong>03</strong><span>{{ copy().facts[0] }}</span></div>
            <div><strong>{{ modules.length }}</strong><span>{{ copy().facts[1] }}</span></div>
            <div><strong>Core</strong><span>{{ copy().facts[2] }}</span></div>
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

        <section id="impact" class="impact-section" aria-labelledby="impact-title">
          <div class="framework-wrap framework-section">
            <p class="framework-eyebrow">{{ copy().impactKicker }}</p>
            <h2 id="impact-title">{{ copy().impactTitle }}</h2>
            <p class="section-lead">{{ copy().impactLead }}</p>
            <ol class="impact-grid">
              @for (step of copy().steps; track step.title; let i = $index) {
                <li><span class="impact-number" aria-hidden="true">0{{ i + 1 }}</span><h3>{{ step.title }}</h3><p>{{ step.text }}</p></li>
              }
            </ol>
            <div class="result-panel"><span class="result-label">NextResult</span><div><h3>{{ copy().resultTitle }}</h3><p>{{ copy().result }}</p></div></div>
            <p class="impact-note">{{ copy().impactNote }}</p>
          </div>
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
            <button type="button" class="framework-button outline" (click)="login()">{{ 'landing.login' | translate }} <span aria-hidden="true">→</span></button></div>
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

  async login(): Promise<void> {
    this.closeMobileMenu();
    if (await this.auth.initialize().catch(() => false)) {
      void this.router.navigate(['/home']);
      return;
    }
    await this.auth.login('/home');
  }

  closeMobileMenu(): void { this.mobileMenuOpen = false; }
}

