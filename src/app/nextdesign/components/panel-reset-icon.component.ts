import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'nd-panel-reset-icon',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round" focusable="false">
    <path d="M3 11a9 9 0 1 1 2.3 6M3 5v6h6"/>
  </svg>`,
  styles: [':host{display:grid;place-items:center}svg{inline-size:1.15rem;block-size:1.15rem}'],
})
export class PanelResetIcon {}
