import { MODULE_PURPOSES } from '../../pages/nextsupport/module-purposes';
import { workspacePartOverview } from '../../pages/workspace-parts/workspace-parts';

export const ADMIN_MODULE_GROUPS = [
  ['workspace', 'Çalışma alanı', 'Workspace'],
  ['identity-and-control', 'Kimlik ve yetki', 'Identity and access'],
  ['human-entry-and-participation', 'Katılım ve destek', 'Participation and support'],
  ['transformation-and-delivery', 'Proje ve geliştirme', 'Projects and delivery'],
  ['ai-and-governance', 'Yapay zekâ ve yönetişim', 'AI and governance'],
  ['data-and-knowledge', 'Veri ve bilgi', 'Data and knowledge'],
  ['evidence-impact-and-publication', 'Kanıt, etki ve yayın', 'Evidence, impact and publishing'],
  ['domain-applications', 'Alan uygulamaları', 'Domain applications'],
] as const;

export const ADMIN_MODULE_IDS: ReadonlySet<string> = new Set([...MODULE_PURPOSES.map(item => item.id), 'nexthealthy']);

export function superadminModuleMenu(
  turkish: boolean,
  visible: (id: string, name: string, label: string) => boolean,
  workingRoute: (id: string) => string | undefined,
) {
  return ADMIN_MODULE_GROUPS.map(([family, tr, en]) => {
    const label = turkish ? tr : en;
    const entries = family === 'domain-applications'
      ? [...MODULE_PURPOSES, { id: 'nexthealthy', name: 'NextHealthy', family }] : MODULE_PURPOSES;
    const items = entries.filter(item => item.family === family && visible(item.id, item.name, label)).map(item => {
      const route = workingRoute(item.id);
      return { id: item.id, name: item.name, route: route ?? workspacePartOverview(item.id), preview: !route };
    });
    return { id: family, label, items };
  }).filter(group => group.items.length > 0);
}
