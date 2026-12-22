import { describe, expect, it } from 'vitest';
import { nextGithubRunning } from './nextgithub-health.service';

describe('NextGithub service status', () => {
  it('is active only when explicitly enabled, healthy and recently verified', () => {
    const now = Date.parse('2026-12-22T02:16:00Z');
    const ready = { service: 'nextgithub', status: 'ok', active: true, githubVerified: true, checkedAt: '2026-12-22T02:15:56Z' };
    expect(nextGithubRunning(ready, now)).toBe(true);
    expect(nextGithubRunning({ ...ready, active: false }, now)).toBe(false);
    expect(nextGithubRunning({ ...ready, githubVerified: false }, now)).toBe(false);
    expect(nextGithubRunning({ ...ready, service: 'nextid' }, now)).toBe(false);
    expect(nextGithubRunning({ ...ready, checkedAt: '2026-12-22T02:00:00Z' }, now)).toBe(false);
  });
});
