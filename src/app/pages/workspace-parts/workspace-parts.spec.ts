import { describe, expect, it } from 'vitest';
import {workspaceNumberedPart, workspacePartContext, workspacePartOverview, workspacePartPath} from './workspace-parts';

describe('shared NextLife component addresses', () => {
  it('uses the same canonical indexes and numbers for every catalog module', () => {
    for (const id of ['nextlifecoin', 'nextid']) {
      expect(workspacePartOverview(id)).toBe('/' + id + '/bilesen');
      expect(workspacePartPath(id, 'part-01')).toBe('/' + id + '/bilesen1');
      expect(workspacePartContext('/' + id + '/bilesen2')?.id).toBe(id);
    }
    expect(workspacePartPath('nextlifecoin', 'part-03')).toBe('/nextlifecoin/bilesen3');
  });
  it('also accepts existing addresses without granting access to unknown routes', () => {
    expect(workspacePartContext('/nextlifecoin/bilesenler')?.id).toBe('nextlifecoin');
    expect(workspacePartContext('/nextlifecoin/bilesen/part-01')?.id).toBe('nextlifecoin');
    expect(workspaceNumberedPart('nextlifecoin', 'bilesen-1')?.id).toBe('part-01');
    expect(workspacePartContext('/nextlifecoin/bilesen100')).toBeUndefined();
    expect(workspacePartContext('/unknown/bilesen1')).toBeUndefined();
  });
});
