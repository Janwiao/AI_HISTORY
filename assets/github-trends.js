(() => {
  'use strict';
  const sort = document.querySelector('#repo-sort');
  const topic = document.querySelector('#repo-topic');
  const input = document.querySelector('#repo-search');
  const list = document.querySelector('#repo-list');
  const status = document.querySelector('#repo-status');
  const number = new Intl.NumberFormat('zh-TW');
  const tag = name => [...topic.options].find(option => option.value === name)?.textContent || name;
  const text = (type, value, className) => {
    const node = document.createElement(type);
    node.textContent = value;
    if (className) node.className = className;
    return node;
  };
  let snapshot;

  function render() {
    if (!snapshot) return;
    const {day, recent_since: since, repos, history} = snapshot;
    const baselineDay = new Date(Date.parse(day) - 604800000).toISOString().slice(0, 10);
    const baseline = history[baselineDay];
    const mode = sort.value;
    const term = input.value.trim().toLowerCase();
    list.replaceChildren();
    if (mode === 'delta' && !baseline) {
      status.textContent = `資料截至 ${day}（台灣時間）。還沒有相隔七天的快照，暫不排名。`;
      return;
    }
    const score = r => mode === 'delta' ? r.stars - baseline[r.id] : r.stars;
    const rows = repos.filter(r => /^[\w.-]+\/[\w.-]+$/.test(r.name))
      .filter(r => (!topic.value || r.topics.includes(topic.value))
        && (mode !== 'new' || r.created >= since)
        && (mode !== 'delta' || (Object.hasOwn(baseline, r.id) && score(r) > 0))
        && (!term || [r.name, r.description, r.language, ...r.topics.map(tag)]
          .join(' ').toLowerCase().includes(term)))
      .sort((a,b) => score(b) - score(a) || b.stars - a.stars || a.name.localeCompare(b.name));
    status.textContent = `資料截至 ${day}（台灣時間）｜${rows.length ? rows.length + ' 個專案' : '沒有符合的專案'}`
      + (mode === 'delta' ? `｜與 ${baselineDay} 比較` : '');
    const cards = rows.map((r,i) => {
      const row = text('li', '', 'repo-row');
      const info = text('div', '');
      const link = text('a',r.name);
      link.href = 'https://github.com/' + r.name;
      info.append(link);
      if (r.description) info.append(text('p',r.description));
      info.append(text('p', [...r.topics.map(tag),r.language,'建立 '+r.created,
        mode === 'delta' ? '總星數 '+number.format(r.stars) : null].filter(Boolean).join(' · '), 'repo-meta'));
      row.append(text('span',String(i+1),'repo-rank'), info,
        text('span',(mode === 'delta' ? '+' : '★ ') + number.format(score(r)),'repo-score'));
      return row;
    });
    list.append(...cards);
  }
  for (const el of [sort, topic, input]) el.addEventListener('input',render);
  fetch('./data/github-trends.json',{cache:'no-cache'}).then(r => {
    if (!r.ok) throw Error('snapshot unavailable');
    return r.json();
  }).then(data => {
    snapshot = data;
    if (data.history[new Date(Date.parse(data.day)-604800000).toISOString().slice(0,10)]) sort.value='delta';
    render();
  }).catch(() => {status.textContent='暫時無法載入榜單，請稍後重新整理。';});
})();
