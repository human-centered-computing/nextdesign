/** A display-only hint, never an institution identity or an authorization input. */
export function installationDomain(hostname: string, includeLocalWorkspaceLabel = false): string {
  const host = hostname.toLowerCase().replace(/\.$/, '');
  if (includeLocalWorkspaceLabel && host === 'nextlife.localhost') return 'Developer';
  if (!host.startsWith('nextlife.')) return '';
  const suffix = host.slice('nextlife.'.length);
  const labels = suffix.split('.');
  const valid = labels.length > 1 && suffix.length <= 244
    && labels.every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label))
    && /[a-z]/.test(labels.at(-1)!);
  if (!valid) return '';
  const label = labels[0];
  return label.startsWith('xn--') ? label : label.charAt(0).toUpperCase() + label.slice(1);
}
