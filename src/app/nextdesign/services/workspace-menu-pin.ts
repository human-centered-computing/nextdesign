export const menuPinKey = (moduleId: string): string => 'nextlife.workspace.menu-pinned.' + moduleId;
export const isModuleMenuPinned = (storage: Storage | undefined, moduleId: string): boolean => {
  try { return storage?.getItem(menuPinKey(moduleId)) === '1'; }
  catch { return false; }
};
export function saveModuleMenuPin(storage: Storage | undefined, moduleId: string, pinned: boolean): void {
  try {
    if (pinned) storage?.setItem(menuPinKey(moduleId), '1');
    else storage?.removeItem(menuPinKey(moduleId));
  } catch { /* A blocked storage must not prevent the in-memory view. */ }
}
