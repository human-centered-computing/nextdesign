import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { installationDomain } from '../../../../features/landing/installation-domain';

@Component({
  selector: 'nl-brand-wordmark',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <img src="/assets/logos/nextlife-mark.svg?v=three-centers" alt="" />
    <bdi dir="ltr" [attr.title]="name()"><span class="part-next">Next</span><span class="part-life">Life</span>@if (domain(); as label) {<span class="part-domain"> {{ label }}</span>}</bdi>
  `,
  styles: [`
    :host { display: inline-flex; align-items: center; gap: 0.42em; min-width: 0; max-width: 100%; font: 750 var(--nl-brand-size, clamp(1rem, 1.8vw, 1.35rem))/1.15 system-ui, sans-serif; letter-spacing: -0.028em; }
    img { width: 1.52em; height: 1.52em; border: 0; border-radius: 0; box-shadow: none; object-fit: contain; flex: none; }
    bdi { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .part-next { color: var(--nl-brand-next, #152b43); }
    .part-life { color: var(--nl-brand-life, #92520a); }
    .part-domain { color: var(--nl-brand-domain, #087a79); margin-inline-start: 0.23em; }
  `]
})
export class BrandWordmarkComponent {
  readonly signedInWorkspace = input(false);
  private readonly hostname = inject(DOCUMENT).defaultView?.location.hostname ?? '';
  readonly domain = computed(() => installationDomain(this.hostname, this.signedInWorkspace()));
  readonly name = computed(() => this.domain() ? 'NextLife ' + this.domain() : 'NextLife');
}
