(() => {
  'use strict';
  const D = window.TimelineData;
  const form = document.querySelector('.search');
  const input = form.elements.q;
  const area = document.getElementById('results');
  const list = document.getElementById('matches');
  const status = area.querySelector('[role=status]');
  const more = document.getElementById('more-results');
  const groups = [['agents', 'Agents 與工具'], ['features', '產品功能'], ['skills', 'Skills'], ['saas', '產業 SaaS'], ['benchmarks', '模型評測']];
  const norm = value => String(value).toLocaleLowerCase().normalize('NFKC').trim();
  const parse = text => new DOMParser().parseFromString(text, 'text/html');
  async function fetchChecked(url) {
    const response = await fetch(url, {cache:'no-cache'});
    if (!response.ok) throw Error('無法讀取 ' + url);
    return response;
  }
  let pendingManifest;
  function loadManifest() {
    return pendingManifest ??= (async () => {
      const data = await (await fetchChecked('./data/updates.json?v=20261224-local-agents')).json();
      if (!Array.isArray(data.additions) || !D.parseDate(data.checkedAt)) throw Error('模型資料格式錯誤');
      document.getElementById('latest-checked').textContent = '最近查核 ' + data.checkedAt;
      const entry = document.getElementById('latest-manifest');
      if (entry) entry.textContent = '目前增量收錄共 ' + data.additions.length + ' 筆。查核日不是這些模型的發布日。';
      return data;
    })().catch(error => {
      pendingManifest = undefined;
      throw error;
    });
  }
  loadManifest().catch(() => {});
  async function modelRows() {
    const data = await loadManifest();
    const {rows} = D.parseBaseline(await (await fetchChecked('./' + data.baselinePath)).text());
    const merged = D.merge(rows,data.additions);
    if (merged.invalid.length) throw Error('部分模型日期格式錯誤');
    return merged.rows;
  }
  async function catalogRows([slug, type]) {
    const path = './' + slug + '.html';
    const doc = parse(await (await fetchChecked(path)).text());
    return [...doc.querySelectorAll('article.entry[id]')].flatMap(card => {
      const name = card.querySelector('h2')?.textContent.trim();
      if (!name) return [];
      const description = card.querySelector('.desc')?.textContent.trim() || '';
      const keywords = [...card.querySelectorAll('.kind,.entry-kicker,[data-tag],.facts')].map(x => x.textContent).join(' ');
      return [{name, type, description, keywords, href:path + '?q=' + encodeURIComponent(name) + '#' + encodeURIComponent(card.id)}];
    });
  }
  let pendingIndex, run = 0, visibleCount = 18, current = [], incomplete = false;
  const article = {name:'Qwen3-VL 系列', type:'模型條目', description:'六種規模、原始發布日與官方來源。', keywords:'Qwen 千問 多模態 視覺 開放權重 Instruct Thinking', href:'./qwen3-vl.html'};
  async function loadIndex() {
    const checks = await Promise.allSettled([modelRows(), ...groups.map(catalogRows)]);
    const models = checks[0].status === 'fulfilled' ? checks[0].value : [];
    const catalogs = checks.slice(1).flatMap(x => x.status === 'fulfilled' ? x.value : []);
    const partial = checks.some(x => x.status === 'rejected');
    if (partial) pendingIndex = undefined;
    return {models, catalogs, partial};
  }
  function draw() {
    list.replaceChildren();
    list.hidden = current.length === 0;
    for (const entry of current.slice(0, visibleCount)) {
      const item = document.createElement('article'); item.className = 'entry';
      const title = document.createElement('h3'), link = document.createElement('a');
      link.href = entry.href; link.textContent = entry.name; title.append(link);
      const meta = document.createElement('p'); meta.textContent = entry.type + ' · ' + entry.description;
      item.append(title, meta); list.append(item);
    }
    const shown = Math.min(current.length, visibleCount);
    status.textContent = (current.length ? '找到 ' + current.length + ' 筆，顯示 ' + shown + ' 筆。' : '沒有符合的項目。') +
      (incomplete ? ' 部分資料載入失敗，可重新搜尋或直接進分類查詢。' : '');
    more.hidden = shown >= current.length;
  }
  async function search(raw, sync = true) {
    const id = ++run;
    const query = String(raw).trim().slice(0,120);
    input.value = query;
    if (sync) {
      const url = new URL(location.href);
      if (query) url.searchParams.set('search',query); else url.searchParams.delete('search');
      history.replaceState(null,'',url);
    }
    area.hidden = !query;
    current = []; list.replaceChildren(); more.hidden = true; visibleCount = 18;
    if (!query) return;
    status.textContent = '正在搜尋模型與資源目錄…';
    const words = norm(query).split(/\s+/);
    const {models,catalogs,partial} = await (pendingIndex ??= loadIndex());
    if (id !== run) return;
    incomplete = partial;
    const q = norm(query);
    const hits = catalogs.concat(article).filter(x => words.every(w => norm([x.name,x.type,x.description,x.keywords].join(' ')).includes(w)));
    const matching = models.filter(row => D.matches(row,{query})).map(row => ({
      name:row.model, type:row.vendor + ' · 模型', description:row.date + ' · ' + D.category(row),
      href:'./timeline.html?view=list#model=' + encodeURIComponent(D.key(row)), time:row.time
    }));
    const rank = x => norm(x.name) === q ? 0 : x === article && q === 'qwen3-vl' ? 1 : norm(x.name).startsWith(q) ? 2 : norm(x.name).includes(q) ? 3 : 4;
    current = hits.concat(matching).sort((a,b) => rank(a)-rank(b) || (b.time ?? 0)-(a.time ?? 0) || a.name.localeCompare(b.name));
    draw();
  }
  form.addEventListener('submit', event => {event.preventDefault(); search(input.value);});
  document.querySelectorAll('[data-sample]').forEach(button => button.addEventListener('click', () => {search(button.dataset.sample); input.focus();}));
  document.getElementById('reset').addEventListener('click', () => {search(''); input.focus();});
  more.addEventListener('click', () => { const old = visibleCount; visibleCount += 18; draw(); list.children[old]?.querySelector('a')?.focus(); });
  search(new URLSearchParams(location.search).get('search') || '', false);
})();
