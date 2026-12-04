import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { ModuleMaturity } from '../services/module-catalog.service';
import { StatusBadgeComponent } from './status-badge.component';

@Component({
  selector: 'nd-page-header',
  standalone: true,
  imports: [StatusBadgeComponent],
  template: `
    @if (centered()) {
      <header class="nd-page-header nd-page-header--centered">
        <div class="nd-page-header__center-row">
          <h1 class="nd-page-header__title">{{ title() }}</h1>
        </div>

        <div class="nd-page-header__subrow">
          <div class="nd-page-header__subcopy">
            <p class="nd-page-header__subtitle">
              @if (category()) {
                <strong class="nd-page-header__category">{{ category() }}:</strong>
              }
              {{ subtitle() }}
            </p>
            @if (motto()) {
              <p class="nd-page-header__motto">{{ motto() }}</p>
            }
          </div>
          <div class="nd-page-header__actions">
            @if (maturity(); as m) {
              <nd-status-badge [maturity]="m" />
            }
            <ng-content select="[actions]" />
          </div>
        </div>
      </header>
    } @else {
      <header class="nd-page-header">
        <div class="nd-page-header__copy">
          <div class="nd-page-header__meta">
            @if (kicker()) {
              <span class="nd-page-header__kicker">{{ kicker() }}</span>
            }
            @if (maturity(); as m) {
              <nd-status-badge [maturity]="m" />
            }
          </div>
          <h1 class="nd-page-header__title">{{ title() }}</h1>
          @if (subtitle()) {
            <p class="nd-page-header__subtitle">{{ subtitle() }}</p>
          }
        </div>
        <div class="nd-page-header__actions">
          <ng-content select="[actions]" />
        </div>
      </header>
    }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: `
    .nd-page-header {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 16px;
      margin-block-end: 20px;
    }
    .nd-page-header--centered {
      flex-direction: column;
      align-items: stretch;
      gap: 10px;
    }
    .nd-page-header__center-row {
      display: flex;
      justify-content: center;
      text-align: center;
    }
    .nd-page-header__subrow {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .nd-page-header__subcopy {
      display: flex;
      flex-direction: column;
      gap: 8px;
      flex: 1 1 520px;
      min-width: 0;
    }
    .nd-page-header__motto {
      margin: 0;
      font-size: 14.5px;
      font-weight: 700;
      color: var(--nd-text);
    }
    .nd-page-header__category {
      color: var(--nd-primary);
      font-weight: 700;
      margin-inline-end: 6px;
    }
    .nd-page-header__copy {
      display: flex;
      flex-direction: column;
      gap: 6px;
      max-width: 780px;
      min-width: 0;
    }
    .nd-page-header__meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }
    .nd-page-header__kicker {
      font-size: 11.5px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--nd-primary);
    }
    .nd-page-header__title {
      font-size: clamp(1.5rem, 2.3vw, 2rem);
      font-weight: 800;
      line-height: 1.18;
      letter-spacing: -0.025em;
    }
    .nd-page-header__subtitle {
      font-size: 14.5px;
      color: var(--nd-text-secondary);
      line-height: 1.55;
      margin: 0;
    }
    .nd-page-header__actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }
  `
})
export class PageHeaderComponent {
  readonly kicker = input<string>('');
  readonly category = input<string>('');
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
  readonly motto = input<string>('');
  readonly maturity = input<ModuleMaturity | null>(null);
  readonly centered = input<boolean>(false);
}

