export const ETHICS_PROPOSAL_RULES = [
  { key: 'HCC-LANG-001', tr: 'Varsayılan ve desteklenen diller', en: 'Default and supported languages' },
  { key: 'HCC-GOV-001', tr: 'Teklifi kaydetme ve onayı kanıtlama', en: 'Recording a proposal and proving approval' },
] as const;

export interface EthicsDraft {
  readonly rule: string;
  readonly scope: string;
  readonly target: 'active' | 'passive';
}

export function buildEthicsDraft(rule: string, scope: string, target: string, ids: readonly string[]): EthicsDraft | null {
  if (!ETHICS_PROPOSAL_RULES.some(item => item.key === rule)) return null;
  if (!(scope === '*' || (scope.length > 0 && ids.includes(scope)))) return null;
  if (target !== 'active' && target !== 'passive') return null;
  return {rule, scope, target};
}
