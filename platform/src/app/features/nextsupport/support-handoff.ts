/** The URL carries only a module identifier, never private page/query data. */
export function supportModuleId(url:string,moduleId?:string):string {
 const parts=url.split(/[?#]/,1)[0].split('/').filter(Boolean);
 const candidate=(parts[0]==='home'?parts[1]:parts[0])?.toLowerCase();
 return candidate&&/^next[a-z0-9]+$/.test(candidate)?candidate:moduleId&&/^next[a-z0-9]+$/.test(moduleId)?moduleId:'nextlife';
}
export const SUPPORT_HANDOFF_TEXT = {
 en:{title:'Ask AI',hint:'Documentation-based help for this module'},
 tr:{title:'Yapay zekâya sor',hint:'Bu modül için kılavuzlara dayalı destek'},
 de:{title:'KI fragen',hint:'Dokumentationsbasierte Hilfe für dieses Modul'},
 ar:{title:'اسأل الذكاء الاصطناعي',hint:'مساعدة لهذه الوحدة اعتمادًا على الأدلة'}
};
