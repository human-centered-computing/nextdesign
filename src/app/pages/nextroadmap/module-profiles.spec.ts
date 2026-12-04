import { MODULE_PROFILES, moduleProfile } from './module-profiles';

describe('Module technology evidence', () => {
  it('covers every existing card with a purpose and dated evidence record', () => {
    expect(Object.keys(MODULE_PROFILES)).toHaveLength(46);
    for (const [id, profile] of Object.entries(MODULE_PROFILES)) {
      expect(profile.purposeKey).toBe('roadmap.purpose.' + id);
      expect(profile.assessedOn).toBe('2026-12-04');
      expect(profile.technologyUrl).toMatch(/^https:\/\/github.com\/human-centered-computing\/nextroadmap\/blob\/main\/[^/]+\/TECHNOLOGY-VERSIONS.md$/);
    }
  });
  it('keeps historical source evidence separate from a locally tested candidate', () => {
    const java = moduleProfile('nextid')!.technology.find(t => t.name === 'Java')!;
    expect(java.observed).toBe('21');
    expect(java.candidate).toBe('25.0.5.1 LTS');
    expect(java.target).toBe('25 LTS');
    expect(moduleProfile('nextid')!.components.find(t => t.name === 'Keycloak')?.license).toBe('Apache-2.0');
  });
  it('does not fabricate a technology stack or candidates for unverified modules', () => {
    expect(moduleProfile('nextperson')!.technology).toEqual([]);
    expect(moduleProfile('nextperson')!.components).toEqual([]);
    expect(moduleProfile('nextperson')!.candidateUrl).toBeNull();
    expect(moduleProfile('nextledger')!.components.find(t => t.name === 'CometBFT')?.observed).toBe('v0.40.0');
    expect(moduleProfile('nextcode')!.kind).toBe('git');
    expect(moduleProfile('nextrole')!.kind).toBe('python');
  });
  it('identifies shared workspaces without inventing independent runtimes', () => {
    for (const id of ['nextvoicecenter', 'nextvoiceresponse']) {
      expect(moduleProfile(id)!.sharedWith).toBe('NextVoice');
      expect(moduleProfile(id)!.technology).toEqual(moduleProfile('nextvoice')!.technology);
      expect(moduleProfile(id)!.candidateUrl).toBe(moduleProfile('nextvoice')!.candidateUrl);
    }
  });
  it('returns a safe empty result for unknown and prototype-named module IDs', () => {
    expect(moduleProfile('constructor')).toBeNull();
    expect(moduleProfile('__proto__')).toBeNull();
    expect(moduleProfile('future-module')).toBeNull();
  });
});
