import { describe, expect, it } from 'vitest';
import { moduleAvailabilityProblem } from './module-availability';

describe('module availability errors', () => {
  it.each([0, 502, 503, 504])('names the affected module without exposing addresses (%s)', status => {
    const result = moduleAvailabilityProblem(status, 'https://nextlife.example/api/nextvoice/feedback?sensitive=value', 'tr');
    expect(result?.status).toBe(status);
    expect(result?.detail).toContain('NextVoice');
    expect(result?.detail).not.toMatch(/sensitive|https:|feedback/);
  });

  it('does not disguise authentication, authorization, or server errors as availability', () => {
    for (const status of [400, 401, 403, 404, 409, 500]) {
      expect(moduleAvailabilityProblem(status, '/api/nextsupport/dashboard', 'en')).toBeUndefined();
    }
  });

  it('works with relative portal paths and other locales', () => {
    expect(moduleAvailabilityProblem(502, 'api/nextsupport/dashboard', 'es')?.detail).toContain('NextSupport');
    expect(moduleAvailabilityProblem(502, '/external/nextvoice', 'tr')).toBeUndefined();
  });
});
