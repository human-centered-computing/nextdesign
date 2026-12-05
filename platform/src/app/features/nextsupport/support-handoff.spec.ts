import { describe, expect, it } from 'vitest';
import { supportModuleId } from './support-handoff';
describe('online support context', () => {
  it('carries only a module identifier and discards private page/query context', () => {
    expect(supportModuleId('/nextlog?secret=never-forward#private')).toBe('nextlog');
    expect(supportModuleId('/home/nextnotify?notification=private')).toBe('nextnotify');
    expect(supportModuleId('/unknown/path?token=private','nextid')).toBe('nextid');
    expect(supportModuleId('/../../outside')).toBe('nextlife');
  });
});
