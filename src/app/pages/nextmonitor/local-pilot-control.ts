import { HttpClient, HttpContext } from '@angular/common/http';
import { DestroyRef, Injectable, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SKIP_GLOBAL_ERROR_TOAST } from '@platform/core/http/api-error.interceptor';
import { timeout } from 'rxjs';

const API = '/api/nextmonitor/pilot';
type State = 'active' | 'stopped';
type Action = 'start' | 'stop';

function parsePilotState(value: unknown): State | null {
  if (!value || typeof value !== 'object') return null;
  const data = value as Record<string, unknown>;
  return data['runtime'] === 'local-pilot' && data['target'] === 'synthetic-a' &&
    data['permitted'] === true && (data['state'] === 'active' || data['state'] === 'stopped')
    ? data['state'] : null;
}

/** UI cannot substitute for server authorization; missing, wrong or denied is never actionable. */
@Injectable()
export class LocalMonitorPilotControl {
  private readonly http = inject(HttpClient);
  private readonly destroy = inject(DestroyRef);
  private quiet() { return {context: new HttpContext().set(SKIP_GLOBAL_ERROR_TOAST, true)}; }
  readonly state = signal<State | null>(null);
  readonly working = signal(false);
  readonly failed = signal(false);

  refresh(): void {
    if (this.working()) return;
    this.working.set(true);
    this.failed.set(false);
    this.http.get<unknown>(API, this.quiet()).pipe(timeout(6500), takeUntilDestroyed(this.destroy)).subscribe({
      next: data => {
        this.state.set(parsePilotState(data));
        this.working.set(false);
      },
      error: () => this.unverified()
    });
  }

  change(action: Action): void {
    const before = this.state();
    if (this.working() || !before || (action === 'start' ? before !== 'stopped' : before !== 'active')) return;
    this.working.set(true);
    this.failed.set(false);
    this.http.post<unknown>(API, {action}, this.quiet()).pipe(timeout(20000), takeUntilDestroyed(this.destroy)).subscribe({
      next: data => {
        const after = parsePilotState(data);
        if (after !== (action === 'start' ? 'active' : 'stopped')) {this.unverified(); return;}
        this.state.set(after);
        this.working.set(false);
      },
      error: () => this.unverified()
    });
  }

  private unverified(): void {
    this.state.set(null);
    this.failed.set(true);
    this.working.set(false);
  }
}
