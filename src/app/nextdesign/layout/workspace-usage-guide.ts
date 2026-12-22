import { workspacePartModule } from '../../pages/workspace-parts/workspace-parts';
import { moduleDesignCopy, ModuleDesignCopy } from './module-design-copy';
import { r18WorkspaceDesign, R18_WORKSPACE_PATTERN_COPY } from './r18-module-workspace';

const healthyCopy: Record<'tr' | 'en', ModuleDesignCopy> = {
  tr: ['Sağlık bilgisi ve yerel kayıt', 'Genel sağlık bilgisine ulaşmak ve isteğe bağlı kişisel kayıtları ayrı, yerel bir kasada tutmak için kullanılır.',
    'Kasa ve JSON dosyaları rehberle paylaşılmaz. Rehber kişiye özel teşhis veya tedavi önermez.',
    'Kasa, JSON aktarımı ve rehber birbirinden bağımsız çalışmalı; örnek kayıtlar dışarıya gönderilmemeli.'],
  en: ['Health information and local records', 'Use it to find general health information and optionally keep personal records in a separate local vault.',
    'The guide does not receive vault data or JSON files and does not diagnose or treat individuals.',
    'Keep the vault, JSON transfer and guide independent; do not transmit sample records.'],
};
export function workspaceUsageGuide(id: string, language: 'tr' | 'en', draft: boolean) {
  const entry = workspacePartModule(id);
  const facts = id === 'nexthealthy' ? healthyCopy[language] : moduleDesignCopy(id, language);
  if (!entry || !facts) return undefined;
  const layout = r18WorkspaceDesign(id)?.layout ?? 'record';
  return {
    id, name: entry.name, language, draft, layout,
    title: facts[0], purpose: facts[1], boundary: facts[2], check: facts[3],
    pattern: R18_WORKSPACE_PATTERN_COPY[layout][language],
    uses: entry.parts.map(part => part[language]),
  };
}
