import { describe, expect, it } from 'vitest';
import { buildEthicsDraft } from './nextethics-proposal.model';

describe('NextEthics proposal draft boundaries', () => {
  const ids = ['nextai', 'nextshield'];
  it('recognizes registered rules, a catalog module and a requested status', () => {
    expect(buildEthicsDraft('HCC-LANG-001', 'nextai', 'passive', ids)).toEqual({ rule:'HCC-LANG-001', scope:'nextai', target:'passive' });
    expect(buildEthicsDraft('HCC-GOV-001', '*', 'active', ids)?.scope).toBe('*');
  });
  it('does not invent rule keys, modules or states', () => {
    expect(buildEthicsDraft('ALTERNATE', '*', 'active', ids)).toBeNull();
    expect(buildEthicsDraft('HCC-LANG-001', 'missing', 'active', ids)).toBeNull();
    expect(buildEthicsDraft('HCC-LANG-001', '*', 'approved', ids)).toBeNull();
  });
});
