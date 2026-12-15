import { A11yModule } from '@angular/cdk/a11y';
import { Component, HostListener, input, output, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'nd-slide-drawer',
  standalone: true,
  imports: [A11yModule],
  template: `
    @if (open()) {
      <div class="nd-drawer-backdrop" (click)="closed.emit()" aria-hidden="true"></div>
      <aside
        class="nd-drawer"
        cdkTrapFocus [cdkTrapFocusAutoCapture]="true"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="title()"
      >
        <header class="nd-drawer__header">
          <div>
            <h2 class="nd-drawer__title">{{ title() }}</h2>
            @if (subtitle()) {
              <p class="nd-drawer__subtitle">{{ subtitle() }}</p>
            }
          </div>
          <button
            type="button"
            class="nd-btn nd-btn--ghost nd-btn--icon nd-btn--sm"
            (click)="closed.emit()"
            [attr.aria-label]="closeLabel()"
          >
            ✕
          </button>
        </header>
        <div class="nd-drawer__body">
          <ng-content />
        </div>
        <footer class="nd-drawer__footer">
          <ng-content select="[footer]" />
        </footer>
      </aside>
    }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: `
    .nd-drawer-backdrop {
      position: fixed;
      inset: 0;
      z-index: 80;
      background: rgba(9, 28, 45, 0.45);
      backdrop-filter: blur(4px);
      animation: ndFadeIn var(--nd-duration-fast) var(--nd-ease);
    }
    .nd-drawer {
      position: fixed;
      inset-block: 0;
      inset-inline-end: 0;
      z-index: 90;
      width: min(460px, 100vw);
      background: var(--nd-surface);
      border-inline-start: 1px solid var(--nd-border);
      box-shadow: var(--nd-shadow-lg);
      display: flex;
      flex-direction: column;
      animation: ndSlideIn var(--nd-duration-base) var(--nd-ease);
    }
    .nd-drawer__header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
      padding: 20px 22px 16px;
      border-bottom: 1px solid var(--nd-border);
    }
    .nd-drawer__title {
      font-size: 17px;
      font-weight: 700;
    }
    .nd-drawer__subtitle {
      font-size: 12.5px;
      color: var(--nd-text-muted);
      margin-top: 2px;
    }
    .nd-drawer__body {
      flex: 1;
      overflow-y: auto;
      padding: 20px 22px;
    }
    .nd-drawer__footer {
      padding: 14px 22px;
      border-top: 1px solid var(--nd-border);
      display: flex;
      justify-content: flex-end;
      gap: 10px;
      background: var(--nd-bg-subtle);
    }
    .nd-drawer__footer:empty {
      display: none;
    }
    @keyframes ndFadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes ndSlideIn {
      from { transform: translateX(24px); opacity: 0.7; }
      to { transform: translateX(0); opacity: 1; }
    }
  `
})
export class SlideDrawerComponent {
  readonly open = input<boolean>(false);
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
  readonly closeLabel = input('Close');
  readonly closed = output<void>();

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open()) {
      this.closed.emit();
    }
  }
}

