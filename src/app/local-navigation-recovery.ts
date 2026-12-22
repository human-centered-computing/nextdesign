const CHUNK_ERROR = /failed to fetch dynamically imported module|error loading dynamically imported module|importing a module script failed|loading chunk [a-z0-9_-]+ failed/i;
const RECOVERY_KEY = 'nextlife:local-chunk-recovery';
const WINDOW_MS = 60_000;

export function localChunkRecovery(
  error: unknown, requestedPath: string, origin: string,
  storage: Pick<Storage,'getItem'|'setItem'>, now = Date.now(),
): string | null {
  const message = error instanceof Error ? error.message : '';
  if (!CHUNK_ERROR.test(message) || !/^\/[a-zA-Z0-9][a-zA-Z0-9._/~-]*(?:[?#].*)?$/.test(requestedPath)) return null;
  try {
    const site = new URL(origin);
    if (!['nextlife.localhost','nextlife-personal.localhost','localhost','127.0.0.1'].includes(site.hostname)) return null;
    const destination = new URL(requestedPath, site);
    if (destination.origin !== site.origin || destination.pathname.startsWith('/auth/')) return null;
    const previous = Number(storage.getItem(RECOVERY_KEY));
    if (previous > 0 && now - previous < WINDOW_MS) return null;
    storage.setItem(RECOVERY_KEY, String(now));
    return destination.href;
  } catch {
    // Without persistent session state, do not risk a reload loop.
    return null;
  }
}
