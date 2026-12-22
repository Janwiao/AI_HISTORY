/* Shared, dependency-free data rules. Dates are UTC; month-only dates stay month-only. */
(function (root) {
  'use strict';
  const key = row => `${row.vendor}|${row.model}`;
  function parseDate(value) {
    const match = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(value || '');
    if (!match) return null;
    const year = +match[1], month = +match[2], day = +(match[3] || 1);
    const time = Date.UTC(year, month - 1, day);
    const date = new Date(time);
    if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
    return { time, precision: match[3] ? 'day' : 'month', year };
  }
  function tags(row) { return String(row.tags || '').split(/[\s/·,]+/).filter(Boolean); }
  function types(row) {
    const t = tags(row), c = row.category || '';
    const found = [];
    if (t.includes('MUSIC')) found.push('music');
    if (t.includes('SFX')) found.push('sfx');
    if (t.includes('DECISION')) found.push('decision');
    if (t.includes('CYBER')) found.push('cyber');
    if (t.includes('VIDEO') || /影片生成|影片編輯/.test(c)) found.push('video');
    if (t.includes('SCIENCE')) found.push('science');
    if (t.includes('WORLD') || /世界模型/.test(c)) found.push('world');
    if (t.includes('R') || /推理/.test(c)) found.push('reasoning');
    if (t.includes('A') || /程式|Coding|Agent/i.test(c)) found.push('coding');
    if (t.includes('MM') || /多模態|全模態/.test(c)) found.push('multimodal');
    if (t.includes('VOICE') || /語音|音訊/.test(c)) found.push('voice');
    if (t.includes('3D')) found.push('3d');
    if (t.includes('IMAGE') || /影像生成|影像編輯/.test(c)) found.push('image');
    if (t.includes('RERANK') || /Rerank|重排序/i.test(c)) found.push('rerank');
    else if (t.includes('EMBED') || /Embedding|檢索/i.test(c)) found.push('embedding');
    if (t.includes('MT') || /翻譯/.test(c)) found.push('translation');
    if (!found.some(x => ['3d','music','sfx','decision','cyber','video','science','world','voice','image','embedding','rerank','translation'].includes(x))) found.push('general');
    return found;
  }
  const labels = { '3d': '3D 資產生成', music: '音樂生成', sfx: '音效生成', decision: '決策／分類模型', cyber: '資安研究專用', video: '影片', science: '科學研究專用', general: '通用模型', world: '世界模型', reasoning: '推理', coding: '程式／Agent 能力', multimodal: '多模態', voice: '語音', image: '影像', embedding: 'Embedding', rerank: '檢索重排序', translation: '翻譯' };
  function category(row) {
    return row.category && row.category !== '歷史節點' ? row.category : types(row).filter(x => x !== 'general').map(x => labels[x]).join('／') || '通用模型';
  }
  function merge(base, additions) {
    const map = new Map(base.map(row => [key(row), { ...row, isUpdated: false }]));
    additions.forEach(row => map.set(key(row), { ...row, isUpdated: true }));
    const invalid = [], rows = [];
    for (const row of map.values()) {
      const parsed = parseDate(row.date);
      if (!parsed) invalid.push(row);
      else rows.push({ ...row, time: parsed.time, precision: parsed.precision, year: parsed.year });
    }
    rows.sort((a, b) => a.time - b.time || a.model.localeCompare(b.model));
    return { rows, invalid, mergedCount: base.length + additions.length - map.size };
  }
  function matches(row, filters) {
    const haystack = `${row.vendor} ${row.vendor === 'Kling AI' ? '可靈 可灵 快手 Kuaishou' : ''} ${row.vendor === 'Alibaba' ? 'Qwen 阿里 通義千問' : ''} ${row.vendor === 'xAI' ? 'Grok' : ''} ${row.model} ${row.category || ''} ${row.note || ''} ${row.tags || ''} ${types(row).map(type => labels[type]).join(' ')} ${category(row)}`.toLocaleLowerCase().normalize('NFKC');
    const words = (filters.query || '').toLocaleLowerCase().normalize('NFKC').trim().split(/\s+/).filter(Boolean);
    return words.every(word => haystack.includes(word)) && (!filters.brand || row.vendor === filters.brand) && (!filters.year || String(row.year) === filters.year) && (!filters.type || types(row).includes(filters.type));
  }
  function parseBaseline(text) {
    const doc = new DOMParser().parseFromString(text, 'text/html'), svg = doc.querySelector('svg');
    if (!svg) throw Error('歷史底稿缺少 SVG');
    const brands = [...svg.querySelectorAll('text.vendor')].map(el => ({
      name: el.textContent.trim(), top: +el.getAttribute('y') - 64,
      symbol: el.previousElementSibling?.textContent || '•',
      color: el.previousElementSibling?.previousElementSibling?.getAttribute('fill') || '#526589'
    }));
    const rows = [...svg.querySelectorAll('a')].flatMap(anchor => {
      const box = anchor.querySelector('rect'), name = anchor.querySelector('text.model'), date = anchor.querySelector('text.date');
      if (!box || !name || !date) return [];
      const brand = [...brands].reverse().find(item => item.top <= +box.getAttribute('y'));
      if (!brand) throw Error('歷史節點找不到品牌');
      return [{ vendor: brand.name, model: name.textContent.trim(), date: date.textContent.trim(),
        tags: anchor.querySelector('text.tag')?.textContent.trim() || '', category: '歷史節點',
        note: '沿用 2026-10-01 更新前網站底稿；日期、規格與來源尚未逐筆重新查核。', sources: [anchor.getAttribute('href')].filter(Boolean) }];
    });
    return { brands, rows };
  }
  const api = { parseBaseline, key, parseDate, tags, types, labels, category, merge, matches };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.TimelineData = api;
})(typeof window !== 'undefined' ? window : globalThis);



