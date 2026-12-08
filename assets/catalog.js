'use strict';
(() => {
  const get = id => document.getElementById(id);
  const controls = get('catalog-controls');
  const field = get('catalog-query');
  const category = get('catalog-category');
  const count = get('catalog-count');
  const empty = get('catalog-empty');
  const reset = get('catalog-reset');
  const facets = get('catalog-tags');
  if (!controls || !field || !category || !count || !empty || !reset || !facets) return;

  const normalize = text => text.normalize('NFKC').toLocaleLowerCase();
  const choices = new Set([...category.options].map(option => option.value));
  const tags = new Map();
  const tagButtons = [];
  let activeTag = '';

  function chip(key, label) {
    const button = document.createElement('button');
    button.className = 'tag-chip';
    button.type = 'button';
    button.dataset.tag = key;
    button.textContent = label;
    button.setAttribute('aria-pressed', 'false');
    tagButtons.push(button);
    return button;
  }

  const entries = [...document.querySelectorAll('.entry')].map(card => {
    const keys = new Set();
    for (const flag of card.querySelectorAll('.entry-tags [data-tag]')) {
      const key = flag.dataset.tag;
      const label = flag.textContent.trim();
      if (!key || !label) continue;
      if (!tags.has(key)) tags.set(key, {label, count: 0});
      if (!keys.has(key)) tags.get(key).count++;
      keys.add(key);
      flag.replaceWith(chip(key, label));
    }
    return {card, keys, text: normalize(card.textContent)};
  });

  const all = chip('', '全部標籤');
  facets.append(all);
  const sorted = [...tags].sort(([, a], [, b]) => b.count - a.count || a.label.localeCompare(b.label, 'zh-Hant'));
  for (const [key, {label, count: total}] of sorted) {
    const button = chip(key, label);
    const number = document.createElement('span');
    number.className = 'tag-count';
    number.setAttribute('aria-hidden', 'true');
    number.textContent = total;
    button.append(number);
    facets.append(button);
  }
  get('catalog-tag-panel').hidden = tags.size === 0;

  function readUrl() {
    const params = new URLSearchParams(window.location.search);
    field.value = params.get('q') || '';
    const selected = params.get('category');
    category.value = choices.has(selected) ? selected : 'all';
    const tag = params.get('tag');
    activeTag = tags.has(tag) ? tag : '';
  }

  function saveUrl(mode) {
    if (!['http:', 'https:'].includes(window.location.protocol)) return;
    const url = new URL(window.location.href);
    for (const [key, value] of [['q', field.value.trim()], ['category', category.value === 'all' ? '' : category.value], ['tag', activeTag]]) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (url.href !== window.location.href) window.history[mode](null, '', url.href);
  }

  function filter() {
    const words = normalize(field.value).trim().split(/\s+/).filter(Boolean);
    let matches = 0;
    for (const {card, keys, text} of entries) {
      card.hidden = (category.value !== 'all' && card.dataset.category !== category.value)
        || (activeTag !== '' && !keys.has(activeTag))
        || words.some(word => !text.includes(word));
      if (!card.hidden) matches++;
    }
    for (const button of tagButtons) button.setAttribute('aria-pressed', String(button.dataset.tag === activeTag));
    reset.disabled = !words.length && category.value === 'all' && !activeTag;
    count.textContent = `${matches} / ${entries.length} 筆收錄`;
    empty.hidden = matches !== 0;
  }

  function setTag(key) {
    activeTag = key === activeTag ? '' : key;
    saveUrl('pushState');
    filter();
  }

  for (const button of tagButtons) button.addEventListener('click', () => setTag(button.dataset.tag));
  field.addEventListener('input', () => { saveUrl('replaceState'); filter(); });
  category.addEventListener('change', () => { saveUrl('pushState'); filter(); });
  reset.addEventListener('click', () => {
    field.value = '';
    category.value = 'all';
    activeTag = '';
    saveUrl('pushState');
    filter();
    field.focus();
  });
  window.addEventListener('popstate', () => { readUrl(); filter(); });

  readUrl();
  controls.hidden = false;
  filter();
})();
