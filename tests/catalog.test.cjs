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
  const dom = new JSDOM(read('agents.html'),{runScripts:'dangerously'});
  try {
    const d=dom.window.document;
    d.querySelector('[data-f="assistant"]').click();
    assert.deepEqual([...d.querySelectorAll('.card:not([hidden])')].map(c=>c.id),['microsoft-copilot','doubao-app']);
    d.querySelector('[data-f="coding"]').click();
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
