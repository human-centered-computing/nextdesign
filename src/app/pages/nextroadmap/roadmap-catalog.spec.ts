import { groupRoadmap, roadmapLinks } from './roadmap-catalog';

describe('NextRoadmap catalog', () => {
  it('includes every stage in order and each module exactly once', () => {
    const items = [
      { id: 'a', name: 'A', maturity: 'planned' as const },
      { id: 'b', name: 'B', maturity: 'active-pilot' as const },
      { id: 'c', name: 'C', maturity: 'prepared' as const },
      { id: 'd', name: 'D', maturity: 'workspace' as const }
    ];
    const groups = groupRoadmap(items);
    expect(groups.map(g => g.stage)).toEqual(['active-pilot', 'prepared', 'workspace', 'planned']);
    expect(groups.flatMap(g => g.modules).map(m => m.id)).toEqual(['b', 'c', 'd', 'a']);
    expect(groupRoadmap([])).toHaveLength(4);
  });
  it('selects the repository documentation and verified analysis language', () => {
    const links = roadmapLinks('nextid', 'tr');
    expect(links.readme?.url).toContain('/nextid/blob/main/README.tr.md');
    expect(links.analysis?.url).toContain('/NextID/ANALYSIS.tr.md');
    expect(links.analysis?.language).toBe('tr');
    expect(roadmapLinks('nextid', 'de').readme?.url).toContain('README.de.md');
    expect(roadmapLinks('nextid', 'ar').readme?.url).toContain('README.ar.md');
    expect(roadmapLinks('nextid', 'ar').analysis?.language).toBe('en');
  });
  it('uses explicit English fallback, not a guessed translation', () => {
    const links = roadmapLinks('nextnotify', 'tr');
    expect(links.analysis?.language).toBe('en');
    expect(links.analysis?.url).toContain('/NextNotify/ANALYSIS.md');
  });
  it('uses the actual shared repository and specialized analysis for a workspace', () => {
    const links = roadmapLinks('nextvoiceresponse', 'tr');
    expect(links.repository).toBe('https://github.com/human-centered-computing/nextvoice');
    expect(links.analysis?.url).toContain('/NextVoice/RESPONSE.md');
  });
  it('labels the pending support analysis as review and never guesses unknown URLs', () => {
    expect(roadmapLinks('nextsupport', 'en').analysis).toBeNull();
    expect(roadmapLinks('nextsupport', 'en').review).toContain('/pull/56');
    expect(roadmapLinks('not-a-module', 'en').repository).toBeNull();
    expect(roadmapLinks('constructor', 'en').repository).toBeNull();
  });
});
