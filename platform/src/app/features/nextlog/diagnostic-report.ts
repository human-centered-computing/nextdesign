import type { ApplicationLog } from './nextlog.models';

const voiceCodes = [
  'DIRECTORY_NOT_CONFIGURED', 'DIRECTORY_AUTH_FAILED', 'DIRECTORY_UNAVAILABLE',
  'DIRECTORY_INVALID_RESPONSE', 'DIRECTORY_TIMEOUT', 'OWNER_SESSION_UNAVAILABLE', 'OWNER_DIRECTORY_UNAVAILABLE',
] as const;
type VoiceCode = typeof voiceCodes[number];

export function diagnosticReport(log: ApplicationLog): {
  code: VoiceCode; dependency: 'nextorg' | 'nextid'; status: 503; moduleVersion: string | null; markdown: string;
} | null {
  if (log.module !== 'nextvoice' ||
      !log.metadataJson || log.metadataJson.length > 256) return null;
  try {
    const value = JSON.parse(log.metadataJson);
    const code = voiceCodes.find(code => code === value?.code);
    if (!code) return null;
    const closure = code.startsWith('OWNER_');
    const dependency = closure ? 'nextid' : 'nextorg';
    const logger = closure ? 'nextvoice.nextid.closure-identity' : 'nextvoice.nextorg.routing-directory';
    if (value.dependency !== dependency || value.status !== 503 || log.logger !== logger) return null;
    const severity = code === 'DIRECTORY_NOT_CONFIGURED' ? 'WARN' : 'ERROR';
    if (severity !== log.level) return null;
    const timestamp = Date.parse(log.logTime);
    const eventDay = Number.isFinite(timestamp) ? new Date(timestamp).toISOString().slice(0, 10) : null;
    const moduleVersion = typeof value.moduleVersion === 'string' && /^[0-9]{1,5}\.[0-9]{1,5}\.[0-9]{1,5}(?:-SNAPSHOT|-(?:rc|beta|alpha)\.[0-9]{1,5})?$/.test(value.moduleVersion)
      ? value.moduleVersion : null;
    return { code, moduleVersion, dependency, status: 503, markdown: [
      '### Teknik hata özeti',
      '- Kaynak modül: NextVoice',
      closure ? '- İşlem: Kapatma ve fayda değerlendirmesi' : '- İşlem: Birim listesini al',
      closure ? '- Bağımlılık: NextID' : '- Bağımlılık: NextOrg',
      '- Olay kodu: ' + code,
      '- Seviye: ' + severity,
      '- HTTP durumu: 503',
      ...(moduleVersion ? ['- NextVoice sürümü: ' + moduleVersion] : []),
      ...(eventDay ? ['- Olay tarihi (UTC): ' + eventDay] : []),
    ].join('\n') };
  } catch {
    return null;
  }
}
