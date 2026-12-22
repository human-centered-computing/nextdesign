import { describe, expect, it } from 'vitest';
import { diagnosticReport } from './diagnostic-report';
import type { ApplicationLog } from './nextlog.models';

describe('manual diagnostic export', () => {
  const example: ApplicationLog = {
    id: 991,
    logTime: '2026-12-22T02:01:00Z',
    module: 'nextvoice',
    level: 'WARN',
    logger: 'nextvoice.nextorg.routing-directory',
    username: 'person@example.invalid',
    requestId: 'unique-request',
    message: 'sensitive raw content',
    metadataJson: '{"code":"DIRECTORY_NOT_CONFIGURED","dependency":"nextorg","status":503,"moduleVersion":"0.1.0-SNAPSHOT","private":"value"}',
  };

  it('presents only fixed technical fields and never the source or identity data', () => {
    const report = diagnosticReport(example)?.markdown;
    expect(report).toContain('DIRECTORY_NOT_CONFIGURED');
    expect(report).toContain("Olay tarihi (UTC): 2026-12-22");
    expect(report).toContain("NextVoice sürümü: 0.1.0-SNAPSHOT");
    expect(report).not.toMatch(/991|02:01|person@|sensitive|unique-request|private/);
  });

  it('does not export unregistered or mislabeled entries', () => {
    expect(diagnosticReport({ ...example, metadataJson: example.metadataJson!.replace('0.1.0-SNAPSHOT', 'person@example.invalid') })?.moduleVersion).toBeNull();
    expect(diagnosticReport({ ...example, module: 'other' })).toBeNull();
    expect(diagnosticReport({ ...example, metadataJson: '{"code":"PRIVATE_VALUE","dependency":"nextorg","status":503}' })).toBeNull();
  });
});
