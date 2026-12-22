import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { MODULE_DESIGN_ROUTE, ModuleDesignAccess } from '../module-designs/module-design-access';
import { workspacePartModule, workspacePartOverview, workspacePartPath } from './workspace-parts';

@Component({
  standalone: true, imports: [RouterLink], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (access.allowed()) {
      @if (module(); as entry) {
        @if (part(); as item) {
          <article class="workspace-part" [attr.lang]="language()">
            <header class="workspace-part-hero">
              <a class="workspace-part-back" [routerLink]="indexPath()"><span aria-hidden="true">←</span> {{ entry.name }} · {{ tr() ? 'Bileşenler' : 'Components' }}</a>
              <span class="workspace-part-label">{{ tr() ? 'Tasarım görünümü' : 'Design view' }}</span>
              <h1>{{ item[language()] }}</h1>
              <p>{{ tr() ? 'Bu ekran alt modülün kapsamını gösterir. Canlı servis veya işlem ekranı değildir.' : 'This page documents the component. It is not a live service or operation screen.' }}</p>
            </header>
          </article>
        } @else if (moduleOverview()) {
          <section class="workspace-part" [attr.lang]="language()">
            <header class="workspace-part-hero">
              <span class="workspace-part-label">{{ tr() ? 'Tasarım görünümü' : 'Design view' }}</span>
              <h1>{{ entry.name }} <span>· {{ tr() ? 'Genel Bakış' : 'Overview' }}</span></h1>
              <p>{{ tr() ? 'Bu modülün tasarım özetidir; çalışan servis anlamına gelmez.' : 'This is the module design overview, not a running service.' }}</p>
              <a class="workspace-part-back" [routerLink]="indexPath()">{{ tr() ? 'Bileşenleri görüntüle' : 'View components' }} →</a>
            </header>
          </section>
        } @else if (!params()?.has('workspacePartId')) {
          <section class="workspace-part" [attr.lang]="language()">
            <header class="workspace-part-hero">
              <span class="workspace-part-label">{{ tr() ? 'Tasarım görünümü' : 'Design view' }}</span>
              <h1>{{ entry.name }} <span>{{ tr() ? 'bileşenleri' : 'components' }}</span></h1>
              <p>{{ tr() ? 'İncelemek istediğiniz alt modülü seçin. Bu ekran canlı servis durumunu göstermez.' : 'Choose a component to explore. This page does not show live service status.' }}</p>
            </header>
            <div class="workspace-part-grid">
              @for (item of entry.parts; track item.id; let index = $index) {
                <a class="workspace-part-card" [routerLink]="path(entry.id, item.id)">
                  <span class="workspace-part-number" aria-hidden="true">0{{ index + 1 }}</span>
                  <h2>{{ item[language()] }}</h2>
                  <span class="workspace-part-arrow" aria-hidden="true">→</span>
                </a>
              }
            </div>
          </section>
        } @else {
          <section class="nd-card workspace-part"><h1>{{ tr() ? 'Alt modül bulunamadı' : 'Component not found' }}</h1>
            <a [routerLink]="indexPath()">{{ entry.name }} {{ tr() ? 'genel bakış' : 'overview' }}</a></section>
        }
      }
    }
  `,
  styles: [`
    :host {display:block;}
    .workspace-part {overflow-wrap:anywhere;}
    .workspace-part-hero {
      display:grid;justify-items:start;gap:.6rem;padding:clamp(1rem,4vw,3rem);
      border:1px solid var(--nd-border);border-radius:var(--nd-radius-lg);
      background:radial-gradient(ellipse at 92% 0,var(--nd-primary-soft),transparent 68%),var(--nd-surface);
    }
    .workspace-part-hero h1 {margin:0;font-size:clamp(1.65rem,4.5vw,3.25rem);letter-spacing:-.035em;line-height:1.08;}
    .workspace-part-hero h1 span {font-weight:550;}
    .workspace-part-hero p {margin:0;max-inline-size:62ch;color:var(--nd-text-secondary);}
    .workspace-part-label,.workspace-part-number {
      border:1px solid var(--nd-border);background:var(--nd-bg-subtle);color:var(--nd-text-secondary);
      border-radius:999px;padding:.2rem .55rem;font-size:.8rem;font-weight:700;
    }
    .workspace-part-back {display:inline-flex;align-items:center;gap:.4rem;min-block-size:44px;color:var(--nd-text);}
    .workspace-part-grid {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,15rem),1fr));gap:.85rem;margin-block:1rem;}
    .workspace-part-card {
      display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:.6rem;
      min-block-size:4.25rem;border:1px solid var(--nd-border);border-radius:var(--nd-radius-lg);
      padding:.8rem;background:var(--nd-surface);color:var(--nd-text);text-decoration:none;
    }
    .workspace-part-card:hover {border-color:var(--nd-primary);background:var(--nd-surface-hover);}
    .workspace-part-card h2 {margin:0;font-size:1.02rem;}
    .workspace-part-arrow {color:var(--nd-primary);}
    .workspace-part a:focus-visible {outline:2px solid currentColor;outline-offset:3px;}
  `],
})
export class WorkspacePartPage {
  readonly access = inject(ModuleDesignAccess);
  private readonly route = inject(ActivatedRoute);
  readonly params = toSignal(this.route.paramMap);
  readonly moduleOverview = computed(() => this.route.snapshot.data['workspaceModuleOverview'] === true);
  private readonly i18n = inject(I18nService);
  readonly tr = computed(() => this.i18n.lang() === 'tr');
  readonly language = computed(() => this.tr() ? 'tr' : 'en');
  readonly module = computed(() => workspacePartModule(this.params()?.get('moduleDesignId') ?? undefined));
  readonly indexPath = computed(() => this.module() ? workspacePartOverview(this.module()!.id) : MODULE_DESIGN_ROUTE);
  readonly part = computed(() => this.module()?.parts.find(item => item.id === this.params()?.get('workspacePartId')));
  path(module: string, part: string): string { return workspacePartPath(module, part); }
}
