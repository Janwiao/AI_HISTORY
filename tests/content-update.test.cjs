const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
function bootAgents(url='https://janwiao.github.io/AI_HISTORY/agents.html'){
 const {JSDOM}=require('jsdom');
 const dom=new JSDOM(read('agents.html'),{runScripts:'outside-only',url});
 dom.window.eval(read('assets/catalog.js'));
 return dom;
}
function selectCategory(d,category){
 const select=d.getElementById('catalog-category');
 select.value=category;
 select.dispatchEvent(new d.defaultView.Event('change'));
}
test('Agent product stays separate, carries preview scope and safe source link',()=>{
 const page=read('agents.html');
 assert.equal((page.match(/<article class="[^"]*\bcard\b[^"]*"/g)||[]).length,17);
 for(const name of ['dots','Hermes Agent','OpenClaw','Jev','Codex','Claude Code','Claude Duet']) assert.ok(page.includes(name));
 assert.match(page,/id="claude-duet" data-checked-at="2026-12-17"/);
 assert.match(page,/美國 Pro／Max 使用者候補申請/);
 assert.match(page,/href="https:\/\/claude.com\/resources\/articles\/claude-duet" target="_blank" rel="noopener noreferrer"/);
 const duet=page.match(/id="claude-duet"[\s\S]*?<\/article>/)?.[0] || '';
 assert.match(duet,/2026-10-21[\s\S]*2026-12-10/);
 assert.match(duet,/台灣在支援名單內/);
 assert.match(duet,/不計入五小時額度/);
 assert.ok(duet.includes('https://claude.com/changelog/claude-duet-out-of-research-preview'));
 assert.ok(duet.includes('https://support.claude.com/en/articles/17631495-get-started-with-claude-duet'));
});
test('changed runtime and manifest URLs use fresh cache revisions',()=>{
 const page=read('timeline.html');
 assert.ok(page.includes('assets/data.js?v=20261230-specialists'));
 assert.ok(page.includes('assets/brand-data.js?v=20261230-specialists'));
 assert.ok(page.includes('assets/explorer.js?v=20261230-specialists'));
 assert.ok(read('assets/explorer.js').includes('data/updates.json?v=20261230-specialists'));
});


test('dots texting stays a US Pro beta product event, preserving original cards',()=>{
 const page=read('agents.html');
 assert.match(page,/data-product="openai-dots" data-checked-at="2026-12-03"/);
 assert.match(page,/2026-10-28 · Texting beta/);assert.match(page,/美國 Pro/);assert.match(page,/iMessage 或 RCS/);
 assert.match(page,/不是新模型或全球全面開放/);
 assert.equal((page.match(/<article class="[^"]*\bcard\b[^"]*"/g)||[]).length,17);
});



test('new Agent cards are dated product events with scoped previews and safe sources',()=>{
 const dom=bootAgents();const d=dom.window.document;
 try{
  assert.equal(d.querySelectorAll('article.card').length,17);
  const studio=d.getElementById('mistral-studio'),muse=d.getElementById('meta-muse');
  for(const card of [studio,muse]){
   assert.equal(card.dataset.k,'agent');assert.equal(card.dataset.checkedAt,card.id==='meta-muse'?'2026-12-26':'2026-11-06');
   assert.ok(card.querySelector('time[datetime="2026-11-05"]'));
   assert.ok([...card.querySelectorAll('a')].every(a=>a.protocol==='https:'&&a.rel.includes('noopener')&&a.rel.includes('noreferrer')));
  }
  assert.match(studio.textContent,/公開預覽/);assert.match(studio.textContent,/私人預覽/);assert.match(studio.textContent,/不將公告日視為產品首次推出/);
  assert.match(muse.textContent,/美國/);assert.match(muse.textContent,/即將推出/);assert.match(muse.textContent,/不另增模型節點/);
  for(const filter of ['coding','decision','agent','all']){
   selectCategory(d,filter);
   for(const card of [studio,muse])assert.equal(card.hidden,!['agent','all'].includes(filter));
  }
 }finally{dom.window.close()}
});

test('Hermes security and Meta specialization are dated events in existing Agent cards',()=>{
 const dom=bootAgents();const d=dom.window.document;
 try{
  const hermes=d.getElementById('hermes-agent'),muse=d.getElementById('meta-muse');
  assert.equal(d.querySelectorAll('article.card').length,17);
  for(const card of [hermes,muse]){
   assert.equal(card.dataset.k,'agent');assert.equal(card.dataset.checkedAt,card===hermes?'2026-11-29':'2026-12-26');
   assert.ok([...card.querySelectorAll('a')].every(a=>a.protocol==='https:'&&a.rel.includes('noopener')&&a.rel.includes('noreferrer')));
  }
  assert.ok(hermes.querySelector('time[datetime="2026-11-08"]'));
  assert.match(hermes.textContent,/不等於安全沙箱/);assert.match(hermes.textContent,/不是新模型/);assert.match(hermes.textContent,/Desktop 預設關閉/);
  assert.ok(muse.querySelector('time[datetime="2026-11-05"]'));assert.ok(muse.querySelector('time[datetime="2026-11-06"]'));
  assert.ok(muse.querySelector('time[datetime="2026-12-10"]'));
  assert.match(muse.textContent,/免費用量每週更新/);assert.match(muse.textContent,/在地合作服務陸續推出/);
  assert.match(muse.textContent,/Active Memory 與 Active Focus/);assert.match(muse.textContent,/未公布新模型型號、API 或開放權重/);
  for(const filter of ['coding','decision','agent','all']){
   selectCategory(d,filter);
   for(const card of [hermes,muse])assert.equal(card.hidden,!['agent','all'].includes(filter));
  }
 }finally{dom.window.close()}
});

test('Google Jules and Antigravity preserve separate milestones and Coding filter',()=>{
 const dom=bootAgents('https://janwiao.github.io/AI_HISTORY/agents.html#google-jules');
 try{
  const d=dom.window.document;
  const cards=['google-jules','google-antigravity'].map(id=>d.getElementById(id));
  const dates=card=>[...card.querySelectorAll('time')].map(el=>el.dateTime);
  assert.deepEqual(dates(cards[0]),['2024-12-11','2025-05-20','2025-08-06','2026-10-29']);
  assert.deepEqual(dates(cards[1]),['2025-11-18','2026-05-19','2026-06-18','2026-11-06','2026-11-09','2026-12-02']);
  for(const card of cards) assert.ok([...card.querySelectorAll('a')].every(a=>a.protocol==='https:'&&a.rel.includes('noopener')&&a.rel.includes('noreferrer')));
  for(const filter of ['coding','agent','decision','all']){
   selectCategory(d,filter);
   for(const card of cards) assert.equal(card.hidden,!['coding','all'].includes(filter));
  }
 }finally{dom.window.close()}
});

test('Hermes and OpenClaw milestones retain Agent classification, dates and sources',()=>{
 const dom=bootAgents();
 try{
  const d=dom.window.document;
  for(const [id,dates] of [['hermes-agent',['2026-02-25','2026-11-08','2026-11-28']],['openclaw',['2025-11-24','2026-11-25']]]){
   const card=d.getElementById(id);
   assert.equal(card.dataset.k,'agent');
   assert.deepEqual([...card.querySelectorAll('.event time')].map(el=>el.dateTime),dates);
   assert.ok([...card.querySelectorAll('a')].every(a=>a.protocol==='https:'&&a.rel.includes('noopener')&&a.rel.includes('noreferrer')));
   for(const filter of ['coding','agent','all']){
    selectCategory(d,filter);
    assert.equal(card.hidden,filter==='coding');
   }
  }
  assert.equal(d.querySelectorAll('article.card').length,17);
 }finally{dom.window.close()}
});

test('Kiro Crew product and latest dots availability retain categories and dated milestones',()=>{
 const dom=bootAgents();
 try{
  const d=dom.window.document, kiro=d.getElementById('kiro-crew'), dots=d.getElementById('openai-dots');
  assert.deepEqual([...kiro.querySelectorAll('time')].map(x=>x.dateTime),['2026-11-05','2026-11-30']);
  assert.ok(dots.querySelector('time[datetime="2026-12-02"]'));
  assert.match(dots.textContent,/不是模型發布或用量重置/);
  selectCategory(d,'coding');
  assert.equal(kiro.hidden,false);assert.equal(dots.hidden,true);
 }finally{dom.window.close()}
});

test('December 9 separates model dates, modalities and deployment aliases',()=>{
 const rows=require('../data/updates.json').additions;
 const D=require('../assets/data.js');
 const names=['Nano Banana 3','Muse Ember 1.1','Cohere Transcribe 2','Cohere Transcribe 2 Nano','HappyWan','HappyWan Prime'];
 const kinds=['image','multimodal','voice','voice','video','video'];
 for(const [i,name] of names.entries()){
  const matching=rows.filter(r=>r.model===name);
  assert.equal(matching.length,1);
  assert.equal(matching[0].date,i<2?'2026-12-08':'2026-12-07');
  assert.ok(D.types(matching[0]).includes(kinds[i]),name);
  assert.ok(matching[0].sources.every(s=>s.startsWith('https://')));
 }
 assert.equal(rows.filter(r=>/happywan-prime-us/i.test(r.model)).length,0);
});

test('Perplexity Engineering is a coding tool with platform boundaries',()=>{
 const p=read('agents.html');
 const card=p.match(/<article[^>]*id="perplexity-engineering"[\s\S]*?<\/article>/)?.[0];
 assert.ok(card);
 assert.match(card,/data-category="coding"/);
 assert.match(card,/2026-12-17/);
 assert.match(card,/macOS／Linux CLI/);
 assert.match(card,/Computer 額度/);
});

test('Muse Network is a dated collaboration event rather than a new model or agent card',()=>{
 const dom=bootAgents();
 try{
  const d=dom.window.document,card=d.getElementById('meta-muse');
  assert.equal(d.querySelectorAll('article.card').length,17);
  assert.ok(card.querySelector('time[datetime="2026-12-21"]'));
  assert.match(card.textContent,/WhatsApp 接入另為後續計畫/);
  assert.match(card.textContent,/不表示跨品牌 Agent 互通/);
  assert.ok(card.querySelector('a[href="https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/"]'));
 }finally{dom.window.close()}
});
