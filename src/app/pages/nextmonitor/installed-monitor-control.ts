import { HttpClient } from '@angular/common/http';
import { DestroyRef, Injectable, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { APP_CONFIG } from '@platform/core/config/app-config';
import { timeout } from 'rxjs';

const api = '/api/nextmonitor/installed';
const allowed = new Set(['nextai', 'nextcontribution', 'nextorg', 'nextproject',
  'nextresult', 'nextvoice', 'nextshield', 'nextledger']);
type State = 'active' | 'stopped';
type Action = 'start' | 'stop';
interface Review { module: string; action: Action; ticket: string; expiresAt: number; }

function object(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {};
}
function parseState(value: unknown, module: string): State | null {
  const data = object(value);
  return data['module'] === module && (data['state'] === 'active' || data['state'] === 'stopped')
    ? data['state'] : null;
}

/** Browser evidence is advisory; the loopback broker independently authorizes each request. */
@Injectable()
export class InstalledMonitorControl {
  readonly enabled = inject(APP_CONFIG).features.nextMonitorInstalledLifecycle === true;
  private readonly http = inject(HttpClient);
  private readonly destroy = inject(DestroyRef);
  private generation = 0;
  private applyInProgress = false;
  readonly selected = signal<string | null>(null);
  readonly state = signal<State | null>(null);
  readonly review = signal<Review | null>(null);
  readonly phase = signal<'idle' | 'checking' | 'reviewing' | 'applying' | 'verified' | 'unavailable'>('idle');

  eligible(module: string): boolean { return this.enabled && allowed.has(module); }

  select(module: string | null): void {
    const generation = ++this.generation;
    this.review.set(null);
    this.state.set(null);
    this.phase.set('idle');
    const selected = module && this.eligible(module) ? module : null;
    this.selected.set(selected);
    if (!selected || this.applyInProgress) return;
    this.phase.set('checking');
    this.http.post<unknown>(api + '/status', {module:selected}).pipe(timeout(6500), takeUntilDestroyed(this.destroy)).subscribe({
      next: value => {
        if (generation !== this.generation) return;
        const state = parseState(value, selected);
        this.state.set(state);
        this.phase.set(state ? 'idle' : 'unavailable');
      },
      error: () => this.unavailable(generation)
    });
  }

  prepare(): void {
    const module = this.selected(), state = this.state(), generation = this.generation;
    if (!module || !state || this.applyInProgress || this.review()
      || !['idle', 'verified'].includes(this.phase())) return;
    const action: Action = state === 'active' ? 'stop' : 'start';
    this.phase.set('checking');
    this.http.post<unknown>(api + '/prepare', {module, action}).pipe(timeout(6500), takeUntilDestroyed(this.destroy)).subscribe({
      next: value => {
        if (generation !== this.generation) return;
        const data = object(value), ticket = data['confirmation'], expires = data['expiresIn'];
        if (data['action'] !== action || parseState(data, module) !== state
            || typeof ticket !== 'string' || !/^[A-Za-z0-9_-]{43}$/.test(ticket)
            || typeof expires !== 'number' || !Number.isInteger(expires) || expires < 1 || expires > 60) {
          this.unavailable(generation); return;
        }
        this.review.set({module, action, ticket, expiresAt: performance.now() + expires * 1000});
        this.phase.set('reviewing');
      },
      error: () => this.unavailable(generation)
    });
  }

  cancel(): void {
    if (this.phase() !== 'reviewing') return;
    this.review.set(null);
    this.phase.set('idle');
  }

  confirm(): void {
    const approved = this.review(), generation = this.generation;
    if (!approved || this.applyInProgress || this.phase() !== 'reviewing' || approved.module !== this.selected()) return;
    if (performance.now() >= approved.expiresAt) {this.unavailable(generation); return;}
    this.review.set(null);
    this.applyInProgress = true;
    this.phase.set('applying');
    const {module, action, ticket} = approved;
    this.http.post<unknown>(api + '/apply', {module, action, confirmation:ticket, confirmed:true})
      .pipe(timeout(45000), takeUntilDestroyed(this.destroy)).subscribe({
        next: value => {
          this.applyInProgress = false;
          if (generation !== this.generation) {this.select(this.selected()); return;}
          const state = parseState(value, module);
          if (object(value)['action'] !== action || state !== (action === 'start' ? 'active' : 'stopped')) {
            this.unavailable(generation); return;
          }
          this.state.set(state);
          this.phase.set('verified');
        },
        error: () => {
          this.applyInProgress = false;
          if (generation !== this.generation) {this.select(this.selected()); return;}
          this.unavailable(generation);
        }
      });
  }

  private unavailable(generation: number): void {
    if (generation !== this.generation) return;
    this.state.set(null);
    this.review.set(null);
    this.phase.set('unavailable');
  }
}
