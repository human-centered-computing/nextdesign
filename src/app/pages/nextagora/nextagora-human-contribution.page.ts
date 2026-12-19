import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="nd-card nextagora-human" aria-label="NextAgora human contribution workspace">
      <a routerLink="/nextagora">‹ NextAgora</a>
      <iframe
        title="NextAgora · İnsan katkısı"
        src="/assets/nextagora/human-contribution/index.html"
        sandbox="allow-scripts allow-forms allow-downloads allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
        allow="clipboard-write"
        referrerpolicy="no-referrer"></iframe>
    </section>
  `,
  styles: `iframe { display:block; width:100%; height:clamp(34rem, calc(100dvh - 8rem), 68rem); margin-top:0.5rem; border:1px solid currentColor; border-radius:12px; background:#eef4ee; }`
})
export class NextAgoraHumanContributionPage {}
