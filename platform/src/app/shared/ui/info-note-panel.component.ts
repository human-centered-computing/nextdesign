import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { InfoNoteLabelComponent } from './info-note-label.component';

@Component({
  selector:'nd-info-note-panel',standalone:true,imports:[InfoNoteLabelComponent],changeDetection:ChangeDetectionStrategy.OnPush,
  template:`
    <details class="panel-frame">
      <summary class="panel-heading">
        <nd-info-note-label [label]="label()" />
        <svg class="chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" focusable="false"><path d="m4 6 4 4 4-4" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </summary>
      <div class="panel-content"><ng-content /></div>
    </details>`,
  styleUrl:'./panel-frame.css',
  styles:[`
    summary{cursor:pointer;list-style:none}
    summary::-webkit-details-marker{display:none}
    summary:hover{background:color-mix(in srgb,var(--nd-accent,#176a67) 19%,var(--nd-surface,Canvas))}
    summary:focus-visible{outline:2px solid var(--nd-accent,#176a67);outline-offset:-3px}
    .chevron{position:absolute;inset-inline-end:.7rem;inline-size:1rem;block-size:1rem}
    details[open] summary{border-block-end:1px solid var(--nd-border,#b8c9c5)}
    details[open] .chevron{transform:rotate(180deg)}
  `],
})
export class InfoNotePanelComponent {
  readonly label=input.required<string>();
}
