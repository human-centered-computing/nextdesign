import { WORKSPACE_PART_ROWS } from './workspace-parts.data';

export interface WorkspacePart {
  id: string;
  tr: string;
  en: string;
}
export interface WorkspacePartModule {
  id: string;
  name: string;
  parts: readonly WorkspacePart[];
}
export const WORKSPACE_PART_MODULES: readonly WorkspacePartModule[] = WORKSPACE_PART_ROWS.map(
  ([id, name, parts]) => ({ id, name, parts: parts.map(([partId, tr, en]) => ({ id: partId, tr, en })) }),
);
const partModules = new Map(WORKSPACE_PART_MODULES.map(module => [module.id, module]));
export function workspacePartModule(id: string | undefined): WorkspacePartModule | undefined {
  return id ? partModules.get(id) : undefined;
}
export function workspacePartOverview(module: string): string {
  return '/' + module + '/bilesen';
}
export function workspacePartPath(module: string, part: string): string {
  const index = workspacePartModule(module)?.parts.findIndex(item => item.id === part) ?? -1;
  return index >= 0 ? '/' + module + '/bilesen' + (index + 1) : '/' + module + '/bilesen/' + part;
}
export function workspaceNumberedPart(module: string | undefined, segment: string | undefined): WorkspacePart | undefined {
  const number = /^bilesen-?([1-9][0-9]?)$/.exec(segment ?? '')?.[1];
  return number ? workspacePartModule(module)?.parts[Number(number) - 1] : undefined;
}
export function workspacePartContext(path: string): WorkspacePartModule | undefined {
  const clean = path.split(/[?#]/, 1)[0].replace(/\/+$/, '');
  const [, module, branch, part, ...rest] = clean.split('/');
  const entry = workspacePartModule(module);
  if (!entry || rest.length) return undefined;
  if (!part && (branch === 'bilesenler' || branch === 'bilesen' || workspaceNumberedPart(module, branch))) return entry;
  return branch === 'bilesen' && entry.parts.some(item => item.id === part) ? entry : undefined;
}
