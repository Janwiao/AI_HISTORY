'use strict';
(() => {
  const controls = document.getElementById('catalog-controls');
  const field = document.getElementById('catalog-query');
  const category = document.getElementById('catalog-category');
  const count = document.getElementById('catalog-count');
  const empty = document.getElementById('catalog-empty');
  const normalize = text => text.normalize('NFKC').toLocaleLowerCase();
  const entries = Array.from(document.querySelectorAll('.entry'), card => [card, normalize(card.textContent)]);
  function filter() {
    const words = normalize(field.value).trim().split(/\s+/).filter(Boolean);
    let matches = 0;
    for (const [card, text] of entries) {
      card.hidden = (category.value !== 'all' && card.dataset.category !== category.value)
        || words.some(word => !text.includes(word));
      if (!card.hidden) matches++;
    }
    count.textContent = `${matches} / ${entries.length} 筆收錄`;
    empty.hidden = matches !== 0;
  }
  controls.hidden = false;
  field.addEventListener('input', filter);
  category.addEventListener('change', filter);
  filter();
})();
