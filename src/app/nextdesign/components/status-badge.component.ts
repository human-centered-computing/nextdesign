import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { ModuleMaturity } from '../services/module-catalog.service';
import { TranslatePipe } from '../pipes/t.pipe';

@Component({
  selector: 'nd-status-badge',
  standalone: true,
  imports: [TranslatePipe],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    @if (maturity(); as m) {
      @switch (m) {
        @case ('active-pilot') {
          <span class="nd-badge nd-badge--success">
            <span class="nd-dot" aria-hidden="true"></span>
            {{ 'status.activePilot' | t }}
          </span>
        }
        @case ('prepared') {
          <span class="nd-badge nd-badge--info">
            <span class="nd-dot" aria-hidden="true"></span>
            {{ 'status.prepared' | t }}
          </span>
        }
        @case ('workspace') {
          <span class="nd-badge nd-badge--primary">
            <span class="nd-dot" aria-hidden="true"></span>
            {{ 'status.workspace' | t }}
          </span>
        }
        @default {
          <span class="nd-badge">
            <span class="nd-dot" aria-hidden="true"></span>
            {{ 'status.planned' | t }}
          </span>
        }
      }
    } @else {
      <span class="nd-badge" [class]="'nd-badge nd-badge--' + variant()">
        @if (showDot()) {
          <span class="nd-dot" aria-hidden="true"></span>
        }
        <ng-content />
      </span>
    }
  `
})
export class StatusBadgeComponent {
  readonly maturity = input<ModuleMaturity | null>(null);
  readonly variant = input<'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info'>('neutral');
  readonly showDot = input<boolean>(false);
}

