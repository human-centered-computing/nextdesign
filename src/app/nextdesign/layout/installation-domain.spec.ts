import { describe, expect, it } from 'vitest';
import { installationDomain } from '../../../../platform/src/features/landing/installation-domain';

describe('display-only NextLife host branding', () => {
  it('adds the local label only when the signed-in shell opts in', () => {
    expect(installationDomain('nextlife.localhost', true)).toBe('Developer');
    expect(installationDomain('NEXTLIFE.LOCALHOST.', true)).toBe('Developer');
    expect(installationDomain('nextlife.localhost')).toBe('');
    expect(installationDomain('localhost', true)).toBe('');
    expect(installationDomain('127.0.0.1', true)).toBe('');
  });

  it('keeps institutional names dynamic and rejects unrelated or malformed hosts', () => {
    for (const shell of [true, false]) {
      expect(installationDomain('nextlife.harran.edu.tr', shell)).toBe('Harran');
      expect(installationDomain('nextlife.muratdelen.com', shell)).toBe('Muratdelen');
      expect(installationDomain('other.harran.edu.tr', shell)).toBe('');
      expect(installationDomain('nextlife.-invalid.edu.tr', shell)).toBe('');
    }
  });
});
