// No preview route or sidebar entry on institutional/public origins.
export function walletLabAvailable(origin: string): boolean {
  try {
    const url = new URL(origin);
    return url.protocol === 'http:' && (
      (url.hostname === 'nextlife.localhost' && url.port === '') ||
      (['localhost', '127.0.0.1'].includes(url.hostname) && url.port === '4200')
    );
  } catch {
    return false;
  }
}
