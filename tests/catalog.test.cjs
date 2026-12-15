const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');
const read = p => fs.readFileSync(path.join(__dirname, '..', p), 'utf8');

test('all five pages provide relative navigation and their own current state', () => {
  const hrefs = ['./','./agents.html','./skills.html','./saas.html','./benchmarks.html'];
  for (const [idx, file] of ['index.html','agents.html','skills.html','saas.html','benchmarks.html'].entries()) {
    const dom = new JSDOM(read(file));
    const nav = dom.window.document.querySelector('nav');
    for (const href of hrefs) assert.ok(nav.querySelector(`a[href="${href}"]`), file+href);
    assert.equal(nav.querySelectorAll('[aria-current="page"]').length,1);
    assert.equal(nav.querySelector('[aria-current="page"]').getAttribute('href'),hrefs[idx]);
    dom.window.close();
  }
});

test('Catalogs are browsable without JS and filter by title and category with JS', () => {
  const scenarios = [
    ['skills.html',10,'github-copilot-skills','platform','ＧｉｔＨｕｂ Copilot'],
    ['saas.html',12,'unity-devops','games','Unity'],
    ['saas.html',12,'pcloud-mcp','office','pCloud MCP'],
    ['benchmarks.html',5,'terminal-bench','coding','Claude Code'],
    ['benchmarks.html',5,'arena','preference','WebDev'],
  ];
  for (const [file, size, id, category, query] of scenarios) {
    const dom = new JSDOM(read(file),{runScripts:'outside-only'});
    try {
      const w=dom.window, d=w.document;
      assert.equal(d.querySelectorAll('article.entry:not([hidden])').length,size);
      assert.equal(d.querySelector('#catalog-count').textContent.trim(),`${size} 筆收錄`);
      for (const card of d.querySelectorAll('article.entry')) {
        assert.ok(card.querySelector('a[href^="https://"]'));
        assert.ok(card.querySelector(file==='benchmarks.html' ? 'time[datetime="2026-12-08"]' : card.id==='pcloud-mcp' ? 'time[datetime="2026-12-06"]' : 'time[datetime="2026-12-04"]'));
      }
      w.eval(read('assets/catalog.js'));
      const field=d.querySelector('#catalog-query'), select=d.querySelector('#catalog-category');
      field.value=query;
      field.dispatchEvent(new w.Event('input'));
      select.value=category;
      select.dispatchEvent(new w.Event('change'));
      assert.deepEqual([...d.querySelectorAll('.entry:not([hidden])')].map(c=>c.id),[id]);
      assert.match(d.querySelector('[role="status"]').textContent,/^1 \/ /);
      field.value='不存在的例子';
      field.dispatchEvent(new w.Event('input'));
      assert.equal(d.querySelector('#catalog-empty').hidden,false);
      assert.equal(d.querySelectorAll('.entry:not([hidden])').length,0);
      field.value='';
      select.value='all';
      select.dispatchEvent(new w.Event('change'));
      assert.equal(d.querySelectorAll('.entry:not([hidden])').length,size);
    } finally {dom.window.close();}
  }
});

test('Copilot and Doubao product cards are separate from model nodes', () => {
  const dom = new JSDOM(read('agents.html'),{runScripts:'outside-only'});
  try {
    const w=dom.window,d=w.document;
    w.eval(read('assets/catalog.js'));
    const select=d.querySelector('#catalog-category');
    const choose=kind=>{select.value=kind;select.dispatchEvent(new w.Event('change'));};
    choose('assistant');
    assert.deepEqual([...d.querySelectorAll('.card:not([hidden])')].map(c=>c.id),['microsoft-copilot','doubao-app','chatgpt']);
    choose('coding');
    assert.equal(d.getElementById('github-copilot').hidden,false);
    assert.equal(d.getElementById('microsoft-copilot').hidden,true);
    const rows=JSON.parse(read('data/updates.json')).additions;
    for(const name of ['豆包通用模型 Pro','豆包通用模型 Lite','Seed1.5','Seed1.8','Seed2.0','Seed2.1']){
      assert.equal(rows.filter(x=>x.vendor==='ByteDance'&&x.model===name).length,1);
    }
    assert.ok(!rows.some(x=>/^(GitHub Copilot|Microsoft Copilot|豆包 Doubao)$/i.test(x.model)));
  } finally {dom.window.close();}
});

test('Fusion is a milestone inside the existing GitHub Copilot card',()=>{
 const dom=new JSDOM(read('agents.html'));
 try{
   const card=dom.window.document.querySelector('#github-copilot');
   assert.equal(card.querySelectorAll('.event time[datetime="2026-10-28"]').length,1);
   assert.match(card.textContent,/Standard 每次任務只選一個模型/);
   assert.ok(card.querySelector('a[href^="https://blog.github.com/changelog/2026-10-28-"]'));
 }finally{dom.window.close();}
});

test('all directory pages share the stylesheet, script and visible static chips', () => {
  for (const file of ['agents.html','skills.html','saas.html','benchmarks.html']) {
    const dom = new JSDOM(read(file));
    try {
      const d=dom.window.document;
      assert.ok(d.querySelector('link[href="./assets/catalog.css?v=20261208-wiki1"]'),file);
      assert.ok(d.querySelector('script[src="./assets/catalog.js?v=20261208-wiki1"]'),file);
      assert.equal(d.querySelectorAll('style,script:not([src])').length,0);
      assert.equal(d.getElementById('catalog-controls').hidden,true);
      for (const card of d.querySelectorAll('.entry')) {
        assert.ok(card.id);
        assert.ok(card.querySelector('.entry-tags span.tag-chip[data-tag]')?.textContent.trim(),card.id);
        assert.equal(card.hidden,false);
      }
    } finally {dom.window.close();}
  }
});

test('chips from the filter or record intersect with category and text, and restore from the URL', () => {
  const scenarios = [
    ['agents.html','mcp','coding','Claude Code','claude-code',['hermes-agent','claude-code']],
    ['skills.html','document','example','XLSX','anthropic-xlsx',['anthropic-pdf','anthropic-xlsx']],
    ['saas.html','built-in-ai','office','Notion','notion-ai',['canva-ai','shopify-sidekick','intuit-assist','microsoft-365-copilot','notion-ai']],
    ['benchmarks.html','agent-test','coding','Terminal','terminal-bench',['terminal-bench','swe-bench-pro','metr']],
  ];
  for (const [file, key, kind, query, hit, tagMatches] of scenarios) {
    const dom = new JSDOM(read(file), {runScripts:'outside-only', url:`https://example.test/AI_HISTORY/${file}?ref=share#${hit}`});
    try {
      const w=dom.window,d=w.document;
      w.eval(read('assets/catalog.js'));
      const queryInput=d.getElementById('catalog-query'), category=d.getElementById('catalog-category');
      const filterTag=d.querySelector(`#catalog-tags [data-tag="${key}"]`);
      const cardTag=d.querySelector(`#${hit} .entry-tags button[data-tag="${key}"]`);
      const visible=()=>[...d.querySelectorAll('.entry:not([hidden])')].map(card=>card.id);
      const total=visible().length;
      assert.ok(cardTag);
      cardTag.click();
      assert.deepEqual(visible(),tagMatches);
      assert.equal(cardTag.getAttribute('aria-pressed'),'true');
      assert.equal(filterTag.getAttribute('aria-pressed'),'true');
      assert.equal(new URL(w.location.href).searchParams.get('tag'),key);
      category.value=kind;
      category.dispatchEvent(new w.Event('change'));
      queryInput.value=query;
      queryInput.dispatchEvent(new w.Event('input'));
      assert.deepEqual(visible(),[hit]);
      assert.match(d.getElementById('catalog-count').textContent,/^1 \/ /);
      const filtered=w.location.href;
      d.getElementById('catalog-reset').click();
      assert.equal(visible().length,total);
      assert.equal(w.location.hash,`#${hit}`);
      assert.equal(w.location.search,'?ref=share');
      assert.equal(filterTag.getAttribute('aria-pressed'),'false');
      w.history.replaceState(null,'',filtered);
      w.dispatchEvent(new w.PopStateEvent('popstate'));
      assert.deepEqual(visible(),[hit]);
      assert.equal(filterTag.getAttribute('aria-pressed'),'true');
      queryInput.value='';
      queryInput.dispatchEvent(new w.Event('input'));
      category.value='all';
      category.dispatchEvent(new w.Event('change'));
      filterTag.click();
      assert.equal(filterTag.getAttribute('aria-pressed'),'false');
      assert.equal(visible().length,total);
    } finally {dom.window.close();}
  }
});

test('ChatGPT integration is a dated product event with Codex still separate', () => {
 const dom=new JSDOM(read('agents.html'));
 try {
  const d=dom.window.document,c=d.querySelector('#chatgpt');
  assert.equal(c.dataset.category,'assistant');
  assert.equal(c.querySelector('.event time').dateTime,'2026-12-14');
  assert.match(c.querySelector('.event').textContent,/分批推出/);
  assert.ok(c.querySelector('a[href$="20001733-bringing-chat-and-work-together-in-chatgpt"]'));
  assert.ok(d.querySelector('#codex'));
 } finally {dom.window.close();}
});
