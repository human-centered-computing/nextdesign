import { describe, expect, it } from 'vitest';
import { WORKSPACE_SLOGANS, workspaceSloganTitle } from './workspace-slogans';
describe('shared workspace slogan casing', () => {
  it('uses sentence case with Turkish casing and preserves acronyms', () => {
    expect(workspaceSloganTitle('nextteach','tr')).toBe('Kendi hızında öğren, öğrendiğini uygula');
    expect(workspaceSloganTitle('nextid','tr')).toBe('Tek girişle çalışma alanına ulaş');
    expect(workspaceSloganTitle('nextapi','tr')).toBe('API sözleşmesini gör, örnekle anla');
    expect(workspaceSloganTitle('nextai','en')).toBe('Connect AI tools to your work');
    for (const id of Object.keys(WORKSPACE_SLOGANS)) {
      expect(workspaceSloganTitle(id,'tr')?.match(/^\p{Lu}/u)).not.toBeNull();
      expect(workspaceSloganTitle(id,'en')?.match(/^\p{Lu}/u)).not.toBeNull();
    }
  });
});
