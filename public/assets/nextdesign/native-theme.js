(() => {
  const local = document.createElement('link');
  local.rel = 'stylesheet'; local.href = 'assets/nextdesign/theme-tokens.css';
  document.head.appendChild(local);
  const bridge = document.createElement('style');
  bridge.textContent = ':root { --nl-primary:var(--nd-primary); --nl-primary-strong:var(--nd-primary-hover,var(--nd-primary)); --nl-secondary:var(--nd-secondary); --nl-bg:var(--nd-bg); --nl-surface:var(--nd-surface); --nl-soft:var(--nd-bg-subtle,var(--nd-bg)); --nl-text:var(--nd-text); --nl-muted:var(--nd-text-muted); --nl-border:var(--nd-border); }';
  document.head.appendChild(bridge);
  fetch('/api/nextdesign/theme', { cache:'no-store', credentials:'omit' })
    .then(response => { if (!response.ok) throw new Error('Theme unavailable'); return response.json(); })
    .then(manifest => {
      if (manifest.provider !== 'nextdesign') return;
      const entries = Object.entries(manifest.cssVariables || {}).filter(([key,value]) =>
        /^--nd-[a-z0-9-]+$/i.test(key) && typeof value === 'string' && !/[{};<>]|url\s*\(|@import/i.test(value));
      const style = document.createElement('style');
      style.textContent = ':root {' + entries.map(([key,value]) => key + ':' + value).join(';') + '}';
      document.head.appendChild(style);
    }).catch(() => { /* Bundled theme remains usable when the portal is unavailable. */ });
})();
