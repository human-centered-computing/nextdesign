export function firstSupportedLanguage<T extends string>(
  saved: string | null,
  preferences: readonly string[],
  normalize: (tag: string) => T | undefined,
  fallback: T,
): T {
  if (saved) { const selected = normalize(saved); if (selected) return selected; }
  for (const tag of preferences) {
    const supported = normalize(tag);
    if (supported) return supported;
  }
  return fallback;
}
