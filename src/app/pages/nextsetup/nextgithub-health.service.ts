import { DestroyRef, Injectable, computed, inject, signal } from '@angular/core';

export function nextGithubRunning(data: unknown, now = Date.now()): boolean {
  if (typeof data !== 'object' || data === null) return false;
  const value = data as Record<string, unknown>;
  if (value['service'] !== 'nextgithub' || value['status'] !== 'ok' || value['active'] !== true ||
      value['githubVerified'] !== true || typeof value['checkedAt'] !== 'string') return false;
  const age = now - Date.parse(value['checkedAt']);
  return age >= -5_000 && age <= 60_000;
}

@Injectable({ providedIn: 'root' })
export class NextGithubHealthService {
  private readonly verified = signal(false);
  private check?: Promise<void>;
  private expiry?: ReturnType<typeof setTimeout>;
  readonly active = computed(() => this.verified());

  constructor() { inject(DestroyRef).onDestroy(() => clearTimeout(this.expiry)); }

  refresh(): Promise<void> {
    return this.check ??= this.retrieve().finally(() => { this.check = undefined; });
  }

  private async retrieve(): Promise<void> {
    try {
      const response = await fetch('/api/nextgithub/health', {
        cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(1_500),
        headers: { Accept: 'application/json' },
      });
      const data = response.ok ? await response.json() : null;
      const now = Date.now();
      const verified = nextGithubRunning(data, now);
      clearTimeout(this.expiry);
      this.verified.set(verified);
      if (verified) {
        this.expiry = setTimeout(() => this.verified.set(false), Math.min(60_000, 60_000 + Date.parse(data.checkedAt) - now));
      }
    } catch {
      clearTimeout(this.expiry);
      this.verified.set(false);
    }
  }
}
