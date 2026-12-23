// Sync with src/web/theme.ts: set data-theme before first paint so there is
// no flash of the wrong theme. System mode leaves the attribute unset and
// relies on the prefers-color-scheme CSS. A file, not an inline script, so
// the server's CSP can stay at script-src 'self'.
try {
  const t = localStorage.getItem('schuldrad.theme');
  if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
} catch (_e) {}
