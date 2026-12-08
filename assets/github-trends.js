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

  const types = {
    agent:'AI Agent', coding:'開發工具', runtime:'地端推理／訓練', models:'模型／模型庫',
    media:'影像／影音', integration:'工具整合', skill:'Skills／提示詞', workflow:'工作流平台',
    apps:'AI 應用', learning:'教學／資源', review:'相關性待核', pending:'類型待確認'
  };
  const groupNames = {
    agent: ["agentes-chat/agentes-chat", "career-ops-hq/career-ops", "hkuds/nanobot", "khoj-ai/khoj", "nousresearch/hermes-agent", "sarvarbekabdupattoyev/dictator-win", "significant-gravitas/autogpt", "simplexai-labs/linger", "w01fb0ss/pibot", "zhayujie/cowagent"],
    coding: ["1jehuang/jcode", "affaan-m/ecc", "allswebtech/hoprig", "andrewngcanton-gif/mcp-superassistant-g", "ccch1mneyyy/dsh-go", "codewhale-hq/codewhale", "farion1231/cc-switch", "ink-q/agy-fast", "microsoft/freehand", "morluto/rea", "nanmicoder/cc-haha", "nexu-io/opengame", "openinterpreter/openinterpreter", "pierridotite/mobile-agent-testers", "qwenlm/qwen-code"],
    runtime: ["alesha-pro/llm.asm", "huawei-csl/macaq", "mudler/localai", "ollama/ollama", "opensetlabs/openset-llm", "unslothai/unsloth"],
    models: ["carol-lyh/jeveration", "huggingface/diffusers", "huggingface/transformers", "junyanz/pytorch-cyclegan-and-pix2pix", "minimax-ai/minimax-h3-image"],
    media: ["ath-maas/pixelle-video", "automatic1111/stable-diffusion-webui", "invoke-ai/invokeai", "lemomo-ai/lemo-animi", "openmontageinc/openmontage", "rotejin/keshin2d", "wrong-nebula/sculta"],
    integration: ["browser-use/browser-use", "firecrawl/firecrawl", "graphify-labs/graphify", "panniantong/agent-reach"],
    skill: ["dietrichgebert/ponytail", "el4cteo/fast-anything", "erkamyaman/rust-anything", "op7418/guizang-ppt-skill", "othmanadi/planning-with-files", "sybil-solutions/inference-optimisation-skill"],
    workflow: ["langgenius/dify", "n8n-io/n8n", "nocobase/nocobase"],
    apps: ["hkuds/game-anything", "hugohe3/ppt-master", "open-webui/open-webui", "openartifactsai/open-artifacts", "xinatian/mroffice", "zhulinsen/daily_stock_analysis"],
    learning: ["bojieli/ai-agent-book", "f/prompts.chat", "hesreallyhim/awesome-claude-code", "shareai-lab/learn-claude-code", "snailclimb/javaguide", "thedaviddias/front-end-checklist"],
    review: ["quietbig/image-line-sytrus"],
  };
  const typeByName = new Map(Object.entries(groupNames).flatMap(([type,names]) => names.map(name => [name,type])));
  const typeOf = r => typeByName.get(r.name.toLowerCase()) || 'pending';
  const typeTags = document.querySelector('#repo-types');
  const reset = document.querySelector('#repo-reset');
  let activeType = '';
  let defaultMode = 'total';

  function selectType(type) {
    activeType = activeType === type ? '' : type;
    render();
    typeTags.querySelector('[aria-pressed="true"]')?.focus();
  }

  function drawTypes(repos) {
    const counts = new Map();
    for (const r of repos) counts.set(typeOf(r),(counts.get(typeOf(r)) || 0)+1);
    typeTags.replaceChildren();
    for (const [type,label] of [['','全部類型'], ...Object.entries(types)]) {
      const count = type ? counts.get(type) : repos.length;
      if (!count) continue;
      const b = text('button',label,'tag-chip');
      b.type = 'button';
      b.setAttribute('aria-pressed',String(activeType === type));
      b.append(text('span',String(count),'tag-count'));
      b.addEventListener('click',()=>selectType(type));
      typeTags.append(b);
    }
  }

  function render() {
    if (!snapshot) return;
    const {day, recent_since: since, repos, history} = snapshot;
    const baselineDay = new Date(Date.parse(day) - 604800000).toISOString().slice(0, 10);
    const baseline = history[baselineDay];
    const mode = sort.value;
    const term = input.value.trim().toLowerCase();
    list.replaceChildren();
    reset.disabled = !activeType && !term && !topic.value && mode === defaultMode;
    drawTypes(repos);
    if (mode === 'delta' && !baseline) {
      status.textContent = `資料截至 ${day}（台灣時間）。還沒有相隔七天的快照，暫不排名。`;
      return;
    }
    const score = r => mode === 'delta' ? r.stars - baseline[r.id] : r.stars;
    const rows = repos.filter(r => /^[\w.-]+\/[\w.-]+$/.test(r.name))
      .filter(r => (!activeType || typeOf(r) === activeType) && (!topic.value || r.topics.includes(topic.value))
        && (mode !== 'new' || r.created >= since)
        && (mode !== 'delta' || (Object.hasOwn(baseline, r.id) && score(r) > 0))
        && (!term || [r.name, r.description, r.language, ...r.topics.map(tag),types[typeOf(r)]]
          .join(' ').toLowerCase().includes(term)))
      .sort((a,b) => score(b) - score(a) || b.stars - a.stars || a.name.localeCompare(b.name));
    status.textContent = `資料截至 ${day}（台灣時間）｜${rows.length ? rows.length + ' 個專案' : '沒有符合的專案'}`
      + (mode === 'delta' ? `｜與 ${baselineDay} 比較` : '');
    const cards = rows.map((r,i) => {
      const row = text('li', '', 'entry repo-row');
      const top = text('div','','repo-top');
      const rank = text('span', '#' + (i+1), 'repo-rank');
      const scorePill = text('span','','repo-score');
      const star = text('span','★','repo-star');
      star.setAttribute('aria-hidden','true');
      scorePill.setAttribute('aria-label',mode === 'delta' ? '近七天淨增星' : '累積星數');
      scorePill.append(star,text('span',(mode === 'delta' ? '+' : '') + number.format(score(r)),'repo-score-value'));
      top.append(rank,scorePill);
      const heading = text('h2','');
      const link = text('a',r.name);
      link.href = 'https://github.com/' + r.name;
      heading.append(link);
      const tags = text('div','','tag-list entry-tags');
      tags.setAttribute('aria-label','專案類型與收錄主題');
      const type = typeOf(r);
      const typeButton = text('button',types[type],'tag-chip repo-type');
      typeButton.type='button';
      typeButton.setAttribute('aria-label','篩選類型：' + types[type]);
      typeButton.addEventListener('click',()=>selectType(type));
      tags.append(typeButton);
      for (const name of r.topics) tags.append(text('span',tag(name),'pill repo-topic'));
      row.append(top,heading,tags);
      if (r.description) row.append(text('p',r.description));
      const meta = text('div','','entry-meta');
      if (r.language) meta.append(text('span',r.language));
      meta.append(text('time','建立 '+r.created));
      if (mode === 'delta') meta.append(text('span','總星數 '+number.format(r.stars)));
      row.append(meta);
      return row;
    });
    list.append(...cards);
  }
  reset.addEventListener('click',()=>{
    activeType = '';
    sort.value = defaultMode;
    topic.value = input.value = '';
    render();
    input.focus();
  });
  for (const el of [sort, topic, input]) el.addEventListener('input',render);
  fetch('./data/github-trends.json',{cache:'no-cache'}).then(r => {
    if (!r.ok) throw Error('snapshot unavailable');
    return r.json();
  }).then(data => {
    snapshot = data;
    if (data.history[new Date(Date.parse(data.day)-604800000).toISOString().slice(0,10)]) sort.value=defaultMode='delta';
    render();
  }).catch(() => {status.textContent='暫時無法載入榜單，請稍後重新整理。';});
})();
