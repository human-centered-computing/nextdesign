const availableModuleLessons = new Set(['nextlifecoin', 'nextnotify', 'nextorg']);

export function hasModuleLesson(moduleId: string): boolean {
  return availableModuleLessons.has(moduleId);
}
