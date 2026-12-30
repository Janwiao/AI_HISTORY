const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const {JSDOM} = require('jsdom');
const read = p => fs.readFileSync(path.join(__dirname, '..', p), 'utf8');
const home = 'https://www.nori-labs.com/AI_HISTORY/';
test('product features are linked on all public pages and do not enter the model data', () => {
  const xml = new JSDOM(read('sitemap.xml'), {contentType:'text/xml'});
  const urls = [...xml.window.document.querySelectorAll('loc')].map(x => x.textContent);
  assert.ok(urls.includes(home + 'features.html'));
  for (const url of urls) {
    const file = url.slice(home.length) || 'index.html';
    const view = new JSDOM(read(file), {url});
    const matches = [...view.window.document.querySelectorAll('.site-links a')].filter(a => a.href === home + 'features.html');
    assert.equal(matches.length, 1, file);
    assert.equal(matches[0].getAttribute('aria-current'), file === 'features.html' ? 'page' : null, file);
    view.window.close();
  }
  xml.window.close();
  assert.doesNotMatch(read('assets/data.js'), /model:\s*['"]Skydive/);
});
test('feature index supports combined use and brand filters, direct search, reset and stable links', () => {
  const {window:w} = new JSDOM(read('features.html'), {url:home+'features.html?category=operate&tag=openai',runScripts:'outside-only'});
  const d = w.document;
  const all = [...d.querySelectorAll('article.entry')];
  const visible = () => [...d.querySelectorAll('.entry:not([hidden])')].map(x => x.id);
  assert.equal(new Set(all.map(x => x.id)).size, all.length);
  assert.equal(new Set(all.map(x => x.querySelector('[data-tag]').dataset.tag)).size, 8);
  assert.ok(all.every(x => /^https:\/\//.test(x.querySelector('.links a').href)));
  w.eval(read('assets/catalog.js'));
  assert.deepEqual(visible(), ['skydive']);
  d.getElementById('catalog-reset').click();
  assert.equal(visible().length, all.length);
  const category = d.getElementById('catalog-category');
  category.value = 'research';
  category.dispatchEvent(new w.Event('change'));
  assert.equal(visible().length, 4);
  d.querySelector('#catalog-tags [data-tag="google"]').click();
  assert.deepEqual(visible(), ['gemini-deep-research']);
  assert.equal(new URL(w.location.href).searchParams.get('tag'), 'google');
  const field = d.getElementById('catalog-query');
  field.value = 'not-a-feature';
  field.dispatchEvent(new w.Event('input'));
  assert.equal(d.getElementById('catalog-empty').hidden, false);
  w.close();
});

test('live cards describe different capabilities in the feature index', () => {
  const {window:w} = new JSDOM(read('features.html'));
  const d=w.document;
  assert.equal(d.querySelectorAll('.entry').length,27);
  const voice=d.getElementById('chatgpt-voice');
  const gemini=d.getElementById('gemini-live');
  assert.equal(voice.dataset.category,'voice');
  assert.equal(gemini.dataset.category,'voice');
  assert.match(voice.textContent,/GPT-Live-1\.2.*iOS／Android.*Quip/);
  assert.match(gemini.textContent,/通話結束後.*Google 服務/);
  assert.match(gemini.textContent,/不等於替你點按電腦/);
  w.close();
});

test('Claude computer use platforms and 3D Builds are scoped product features',()=>{
 const {window:w}=new JSDOM(read('features.html'));const d=w.document;
 const use=d.getElementById('claude-computer-use');assert.match(use.textContent,/macOS／Windows/);assert.match(use.textContent,/CLI/);
 const builds=d.getElementById('claude-3d-builds');assert.equal(builds.dataset.category,'create');assert.match(builds.textContent,/STL、3MF、STEP/);assert.match(builds.textContent,/Beta/);w.close();
});

test('cross-project collaboration, Tower and API credits are scoped product features',()=>{
 const {window:w}=new JSDOM(read('features.html'), {url:home+'features.html?category=organize&tag=moonshot',runScripts:'outside-only'});
 const d=w.document;
 const cross=d.getElementById('claude-project-messaging');
 const tower=d.getElementById('kimi-code-tower');
 const credits=d.getElementById('openai-developers-api-credits');
 for(const card of [cross,tower,credits]){
  assert.equal(card.dataset.category,'organize');
  assert.ok([...card.querySelectorAll('.links a')].every(a=>a.protocol==='https:'&&a.rel.includes('noopener')&&a.rel.includes('noreferrer')));
 }
 assert.match(cross.textContent,/2026-12-22.*Pro／Max／Ultra.*需允許/);
 assert.match(tower.textContent,/2026-08-27.*實驗功能.*不逐項詢問權限/);
 assert.match(credits.textContent,/2026-10-28.*首期按比例.*不支援 Codex API 金鑰用量/);
 const modelNames=require('../data/updates.json').additions.map(row=>row.model);
 assert.ok(!modelNames.some(name=>/Claude Projects|Kimi Code Tower|OpenAI Developers/.test(name)));
 w.eval(read('assets/catalog.js'));
 assert.deepEqual([...d.querySelectorAll('.entry:not([hidden])')].map(card=>card.id),['kimi-code-tower']);
 assert.equal(d.getElementById('catalog-count').textContent,'1 / 27 筆收錄');
 d.getElementById('catalog-reset').click();
 assert.equal(d.getElementById('catalog-count').textContent,'27 / 27 筆收錄');
 w.close();
});

test('Codex Cloud iOS preview does not promise native installation',()=>{
 const {window:w}=new JSDOM(read('features.html'),{url:home+'features.html?tag=openai&category=create',runScripts:'outside-only'});
 const d=w.document,card=d.getElementById('codex-cloud-ios-preview');
 assert.equal(card.dataset.category,'create');
 assert.match(card.textContent,/Plus／Pro／Business.*不支援 Android／Apple Watch.*正式建置、簽署與安裝仍需 Mac 和 Xcode/);
 assert.ok([...card.querySelectorAll('a')].every(a=>a.protocol==='https:'&&a.rel.includes('noopener')));
 w.eval(read('assets/catalog.js'));assert.equal(card.hidden,false);
 w.close();
});
