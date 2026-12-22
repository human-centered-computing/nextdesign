import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector:'nd-info-note-label',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,
  template:`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
      <path d="M9 18h6m-5 3h4M8.2 14.1a6 6 0 1 1 7.6 0c-.7.6-.8 1.1-.8 2H9c0-.9-.1-1.4-.8-2Z"/>
      <path d="M12 1v1M3 5l1 1M21 5l-1 1M2 11h1m18 0h1"/>
    </svg>
    <span>{{label()}}</span>
  `,
  styles:[`
    :host{display:inline-flex;align-items:center;gap:.42rem;color:var(--nd-accent,#176a67);font-size:.8rem;font-weight:700;line-height:1.35}
    svg{width:1.2rem;height:1.2rem;flex:none}
  `],
})
export class InfoNoteLabelComponent {
  readonly label=input.required<string>();
}
