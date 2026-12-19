export const TOPBAR_FINISHES = ['glass', 'solid', 'tinted'] as const;
export type NdTopbarStyle = typeof TOPBAR_FINISHES[number];
export type TopbarOpacity = Partial<Record<NdTopbarStyle, number>>;
export type TopbarTone = Partial<Record<Exclude<NdTopbarStyle, 'glass'>, number>>;

export function finishRange(value: unknown, min: number): number | undefined {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.round(Math.max(min, Math.min(100, value))) : undefined;
}

function cleanFinishMap<K extends NdTopbarStyle>(
  raw: unknown, finishes: readonly K[], min: number
): Partial<Record<K, number>> {
  const result: Partial<Record<K, number>> = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return result;
  const input = raw as Record<string, unknown>;
  for (const finish of finishes) {
    const value = finishRange(Object.hasOwn(input, finish) ? input[finish] : undefined, min);
    if (value !== undefined) result[finish] = value;
  }
  return result;
}

export const cleanTopbarOpacity = (raw: unknown): TopbarOpacity => cleanFinishMap(raw, TOPBAR_FINISHES, 62);
export const cleanTopbarTone = (raw: unknown): TopbarTone => cleanFinishMap(raw, ['solid', 'tinted'] as const, 0);

export function effectiveTopbarOpacity(style: NdTopbarStyle, choices: TopbarOpacity, dark: boolean): number {
  const min = dark ? 72 : 62;
  return Math.max(min, choices[style] ?? (style === 'glass' ? min : 100));
}
