const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {JSDOM} = require('jsdom');
const read = f => readFileSync(path.join(__dirname,'..',f),'utf8');
const base = 'https://www.nori-labs.com/AI_HISTORY/';
const routes = ['index.html','qwen3-vl.html','timeline.html','agents.html','skills.html','saas.html','benchmarks.html','features.html'];

test('root canonical and verification tag remain; seven pages share theme switch and sitemap', () => {
  for (const file of routes) {
    const d = new JSDOM(read(file)).window.document;
    const canonical = base + (file === 'index.html' ? '' : file);
    assert.equal(d.querySelector('link[rel=canonical]').href, canonical);
    assert.ok(read('sitemap.xml').includes(canonical + '</loc>'));
    const toggle = d.querySelector('button[data-theme-picker]');
    assert.equal(toggle.getAttribute('aria-label'), '深色模式');
    assert.equal(toggle.textContent.trim(), '');
    assert.equal(toggle.querySelectorAll('svg[aria-hidden=true]').length, 2);
    assert.equal(!!d.querySelector('[name=google-site-verification]'), file === 'index.html');
  }
});

test('legacy root keeps filter query and exact escaped fragment', () => {
  function legacy(suffix, entry = '') {
    let output;
    const url = base + entry + suffix;
    vm.runInNewContext(read('assets/legacy-route.js'), {URL, location:{href:url,hash:new URL(url).hash,replace: v => {output = v;}}});
    return output;
  }
  const suffix = '?q=Qwen+VL&brand=Alibaba&year=2025&view=list#model=Alibaba%7CQwen3-VL-4B-Instruct';
  assert.equal(legacy(suffix),base+'timeline.html'+suffix);
  assert.equal(legacy('#brand=Google','index.html'),base+'timeline.html#brand=Google');
  assert.equal(legacy('?search=Qwen#catalog'),undefined);
});

test('theme starts from system, stores manual preference and reacts to cross-tab changes', () => {
  const dom = new JSDOM(read('index.html'),{url:base,runScripts:'outside-only'});
  const w = dom.window, picker = w.document.querySelector('[data-theme-picker]');
  const media = {matches:true,addEventListener(){}};w.matchMedia = () => media;
  w.eval(read('assets/theme.js'));
  assert.equal(w.document.documentElement.dataset.theme,'dark');
  assert.equal(picker.getAttribute('aria-pressed'),'true');
  picker.click();
  assert.equal(w.localStorage.getItem('nori-ai-note-theme'),'light');
  assert.equal(w.document.documentElement.dataset.theme,'light');
  assert.equal(picker.getAttribute('aria-pressed'),'false');
  picker.click();
  assert.equal(w.localStorage.getItem('nori-ai-note-theme'),'dark');
  w.dispatchEvent(new w.StorageEvent('storage',{key:'nori-ai-note-theme',newValue:'system'}));
  assert.equal(picker.getAttribute('aria-pressed'),'true');
  assert.equal(w.document.documentElement.dataset.theme,'dark');
  w.close();
});

test('home searches historical models and catalog cards through current source documents', async () => {
  const dom = new JSDOM(read('index.html'),{url:base+'?search=Qwen3-VL',runScripts:'outside-only'});
  const w=dom.window,d=w.document;
  w.fetch=async url => {
    const data=read(String(url).replace(/^\.\//,'').split('?')[0]);
    return {ok:true,text:async()=>data,json:async()=>JSON.parse(data)};
  };
  w.eval(read('assets/data.js'));w.eval(read('assets/note-search.js'));
  async function find(predicate) {
    for(let i=0;i<20;i++) { if (predicate()) return; await new Promise(r=>setTimeout(r,15)); }
    assert.ok(predicate(),'search result not rendered');
  }
  await find(()=>!!d.querySelector('#matches a[href="./qwen3-vl.html"]'));
  assert.ok(d.querySelector('#matches a[href*="timeline.html?view=list#model="]'));
  const form=d.querySelector('.search');
  for (const [q, url] of [['GitHub Copilot','agents.html?q=GitHub%20Copilot#github-copilot'],['Terminal-Bench','benchmarks.html?q='],['Skydive','features.html?q=Skydive#skydive']]) {
    form.elements.q.value=q;form.dispatchEvent(new w.Event('submit',{cancelable:true}));
    await find(()=>[...d.querySelectorAll('#matches a')].some(x=>x.getAttribute('href').includes(url)));
  }
  d.getElementById('reset').click();
  assert.equal(d.getElementById('results').hidden,true);
  assert.equal(new URL(w.location.href).searchParams.has('search'),false);
  w.close();
});

test('home retries a failed model manifest without losing catalog results or refetching a successful manifest', async () => {
  const {window:w} = new JSDOM(read('index.html'), {url:base+'?search=GitHub+Copilot',runScripts:'outside-only'});
  const d = w.document, form = d.querySelector('.search');
  let manifestCalls = 0;
  w.fetch = async url => {
    const file = String(url).replace(/^\.\//,'').split('?')[0];
    if (file === 'data/updates.json' && ++manifestCalls === 1) return {ok:false};
    const data = read(file);
    return {ok:true,text:async()=>data,json:async()=>JSON.parse(data)};
  };
  const status = d.querySelector('#results [role=status]');
  const submit = q => {
    form.elements.q.value = q;
    form.dispatchEvent(new w.Event('submit', {cancelable:true}));
  };
  function rendered() {
    return new Promise(resolve => {
      const watch = new w.MutationObserver(() => {
        if (!status.textContent.startsWith('正在搜尋')) {watch.disconnect(); resolve();}
      });
      watch.observe(status,{childList:true});
    });
  }
  try {
    const first = rendered();
    w.eval(read('assets/data.js'));
    w.eval(read('assets/note-search.js'));
    await first;
    assert.match(status.textContent,/部分資料載入失敗/);
    assert.ok(d.querySelector('#matches a[href*="#github-copilot"]'));
    assert.equal(manifestCalls,1);
    const retry = rendered();
    submit('Qwen3-VL-4B-Instruct');
    await retry;
    assert.equal(manifestCalls,2);
    assert.doesNotMatch(status.textContent,/部分資料載入失敗/);
    assert.ok(d.querySelector('#matches a[href*="timeline.html"][href$="Qwen3-VL-4B-Instruct"]'));
    assert.match(d.getElementById('latest-checked').textContent,/最近查核 \d{4}-\d{2}-\d{2}/);
    const next = rendered();
    submit('Terminal-Bench');
    await next;
    assert.equal(manifestCalls,2);
    assert.ok(d.querySelector('#matches a[href*="benchmarks.html"]'));
  } finally {
    w.close();
  }
});
