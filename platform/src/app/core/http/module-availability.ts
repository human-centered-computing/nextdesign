import type { AppLanguage } from '../i18n/i18n.service';
import type { ApiProblem } from './api.models';

const UNREACHABLE = new Set([0, 502, 503, 504]);
const modules = [
  'NextAI', 'NextAgora', 'NextApproval', 'NextArchive', 'NextAudit', 'NextCity',
  'NextCode', 'NextCollect', 'NextConfig', 'NextContribution', 'NextCouncil',
  'NextData', 'NextDesign', 'NextDeveloper', 'NextDocs', 'NextEthics', 'NextFlow',
  'NextForm', 'NextHuman', 'NextHumanAI', 'NextID', 'NextIntegration', 'NextKnowledge',
  'NextLedger', 'NextLife', 'NextLog', 'NextMessage', 'NextMonitor', 'NextNotify',
  'NextOrg', 'NextPerson', 'NextProject', 'NextReport', 'NextResult', 'NextRole',
  'NextRoadmap', 'NextSearch', 'NextSecurity', 'NextShield', 'NextStorage',
  'NextSupport', 'NextTask', 'NextView', 'NextVoice', 'NextVote'
];
const names = new Map(modules.map(name => [name.toLowerCase(), name]));
const copy: Record<AppLanguage, [string, string]> = {
  tr: ['Modül şu anda kullanılamıyor', '{module} servisine ulaşılamıyor. Biraz sonra yeniden deneyin. Sorun sürerse NextMonitor’da servis durumuna bakın.'],
  en: ['Module temporarily unavailable', 'The {module} service is unavailable. Try again shortly. If it persists, check its status in NextMonitor.'],
  de: ['Modul vorübergehend nicht verfügbar', 'Der Dienst {module} ist nicht erreichbar. Versuchen Sie es später erneut. Prüfen Sie bei Bedarf den Status in NextMonitor.'],
  ar: ['الوحدة غير متاحة مؤقتًا', 'لا يمكن الوصول إلى خدمة {module}. أعد المحاولة بعد قليل. إذا استمرت المشكلة، فتحقق من الحالة في NextMonitor.'],
  ku: ['Modul niha ne amade ye', 'Gihîştina servîsa {module} ne gengaz e. Piştî demeke kurt dîsa biceribîne. Heke pirsgirêk bidome, rewşê li NextMonitor kontrol bike.'],
  es: ['Módulo temporalmente no disponible', 'No se puede acceder al servicio {module}. Vuelve a intentarlo en breve. Si el problema continúa, consulta su estado en NextMonitor.'],
  'zh-CN': ['模块暂不可用', '暂时无法连接 {module} 服务。请稍后重试。如果问题持续，请在 NextMonitor 中查看服务状态。'],
  ja: ['モジュールは一時的に利用できません', '{module} サービスに接続できません。しばらくしてから再試行してください。問題が続く場合は NextMonitor で状態を確認してください。']
};

/** Preserve the status for callers, but do not show raw URLs or upstream errors to users. */
export function moduleAvailabilityProblem(status: number, url: string, language: AppLanguage): ApiProblem | undefined {
  if (!UNREACHABLE.has(status)) return undefined;
  let path: string;
  try {
    path = new URL(url, 'https://local.invalid').pathname;
  } catch {
    return undefined;
  }
  const segments = path.split('/');
  const name = segments[1] === 'api' ? names.get(segments[2]?.toLowerCase() ?? '') : undefined;
  if (!name) return undefined;
  const [title, text] = copy[language] ?? copy.en;
  return {status, title, detail: text.replace('{module}', name)};
}
