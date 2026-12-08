(() => {
  'use strict';
  const key = 'nori-ai-note-theme';
  const valid = value => ['system', 'light', 'dark'].includes(value) ? value : 'system';
  const system = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  let choice = 'system';
  try { choice = valid(localStorage.getItem(key)); } catch {}
  function paint() {
    const resolved = choice === 'system' ? (system?.matches ? 'dark' : 'light') : choice;
    document.documentElement.dataset.theme = resolved;
    document.documentElement.style.colorScheme = resolved;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', resolved === 'dark' ? '#111525' : '#f9f9f6');
    document.querySelectorAll('[data-theme-picker]').forEach(picker => { picker.value = choice; });
  }
  paint();
  document.addEventListener('DOMContentLoaded', paint, {once:true});
  document.addEventListener('change', event => {
    if (!event.target.matches('[data-theme-picker]')) return;
    choice = valid(event.target.value);
    try { localStorage.setItem(key, choice); } catch {}
    paint();
  });
  system?.addEventListener?.('change', () => { if (choice === 'system') paint(); });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) { choice = valid(event.newValue); paint(); }
  });
})();
