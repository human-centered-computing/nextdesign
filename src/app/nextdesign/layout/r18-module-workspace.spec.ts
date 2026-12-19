import { describe, expect, it, vi } from 'vitest';
import { matchR18Workspace, r18WorkspaceDesign, R18_WORKSPACE_IDS } from './r18-module-workspace';

describe('R18 contextual workspace', () => {
  it('keeps all 66 design records distinct and assigns each of the six patterns', () => {
    expect(R18_WORKSPACE_IDS).toHaveLength(66);
    expect(new Set(R18_WORKSPACE_IDS.map(id => r18WorkspaceDesign(id)?.layout)).size).toBe(6);
    expect(r18WorkspaceDesign('nextdeveloper')?.layout).toBe('compare');
    expect(r18WorkspaceDesign('nextdeveloper')?.handoff).toContain('NextRoadmap');
    expect(r18WorkspaceDesign('nextlife-framework')?.name).toBe('NextLife-Framework');
    expect(r18WorkspaceDesign('constructor')).toBeUndefined();
    expect(r18WorkspaceDesign('nextnonexistent')).toBeUndefined();
  });

  it('only attaches guidance to a matching authenticated route without changing permissions', () => {
    const hasPermission = vi.fn((name: string) => name === 'nextdeveloper.view');
    expect(matchR18Workspace('/nextdeveloper?mode=compact', 'nextdeveloper', 'nextdeveloper.view', true, hasPermission)).toBe('nextdeveloper');
    expect(matchR18Workspace('/nextdeveloper/alt-calisma/analiz', 'nextdeveloper/alt-calisma/:stage', 'nextdeveloper.view', true, hasPermission)).toBe('nextdeveloper');
    expect(matchR18Workspace('/nextdeveloper', 'nextdeveloper', 'nextdeveloper.view', false, hasPermission)).toBeUndefined();
    expect(matchR18Workspace('/nextshield', 'nextshield', 'nextlife.admin', true, hasPermission)).toBeUndefined();
    expect(matchR18Workspace('/nextai', '**', undefined, true, hasPermission)).toBeUndefined();
    expect(matchR18Workspace('/nextai', 'nextdeveloper', 'nextdeveloper.view', true, hasPermission)).toBeUndefined();
    expect(matchR18Workspace('/home/403', 'home/403', undefined, true, hasPermission)).toBeUndefined();
    expect(matchR18Workspace('/home', 'home', undefined, true, hasPermission)).toBe('nextlife');
  });
});
