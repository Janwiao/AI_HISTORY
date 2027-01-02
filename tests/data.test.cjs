const { test } = require('node:test');
const assert = require('node:assert/strict');
const D = require('../assets/data.js');
const updates = require('../data/updates.json');
test('November 8 backfill distinguishes Mistral preview from improved open-weight revision',()=>{
 const preview=updates.additions.find(r=>r.model==='Mistral Large 4');
 const release=updates.additions.find(r=>r.model==='Mistral Large 4 (October 29)');
 assert.equal(preview.vendor,'Mistral AI');assert.equal(preview.date,'2026-10-06');
 assert.equal(release.vendor,'Mistral AI');assert.equal(release.date,'2026-10-29');
 assert.ok(!D.tags(preview).includes('OW'));assert.ok(D.tags(release).includes('OW'));
 assert.match(preview.note,/公開預覽/);assert.match(preview.note,/權重仍是/);
 assert.match(release.note,/本站/);assert.match(release.note,/不是官方新型號/);
 assert.match(release.note,/Model-as-a-Service/);assert.match(release.note,/另取得商用授權/);
 assert.equal(release.sources[0],'https://mistral.ai/news/mistral-large-4-oss/');
 for(const row of [preview,release])assert.ok(D.types(row).includes('general'));
 assert.ok(!updates.additions.some(r=>r.model==='Le Chonk'||r.model==='Mistral Studio'));
});
test('EmbeddingGemma 2 is an open multimodal embedder rather than a generative or audio model',()=>{
 const row=updates.additions.find(r=>r.model==='EmbeddingGemma 2');
 assert.equal(row.vendor,'Google');assert.equal(row.date,'2026-10-06');
 assert.deepEqual(D.types(row),['multimodal','embedding']);
 assert.ok(D.tags(row).includes('OW'));assert.match(row.note,/Apache 2.0/);
 assert.match(row.note,/Model Garden.*後續計畫/);
 assert.ok(row.sources.includes('https://ai.google.dev/gemma/docs/embeddinggemma/model_card_2'));
});
test('November 7 additions use verified announcement dates without duplicating products or Highspeed',()=>{
 const expected={'Kimi K3.1 Pro':['Moonshot AI','2026-10-24'],'SenseNova 6.8 Flash':['SenseTime','2026-11-02'],'Inkling 2 Small':['Thinking Machines Lab','2026-11-05'],'Kanana-2-v-decide':['Kakao','2026-11-06']};
 for(const [name,[vendor,date]] of Object.entries(expected)){
  const rows=updates.additions.filter(r=>r.model===name);assert.equal(rows.length,1);
  assert.equal(rows[0].vendor,vendor);assert.equal(rows[0].date,date);
  assert.ok(rows[0].sources.every(s=>new URL(s).protocol==='https:'));
 }
 assert.ok(!updates.additions.some(r=>/Highspeed|^Tinker$/.test(r.model)));
 const sense=updates.additions.find(r=>r.model==='SenseNova 6.8 Flash');
 assert.match(sense.note,/內部研發版/);assert.match(sense.sources[0],/20261103/);
});
test('Inkling and Kimi distinguish hosted availability from promised and observed weights',()=>{
 const ink=updates.additions.find(r=>r.model==='Inkling 2 Small');
 assert.ok(D.tags(ink).includes('OW'));assert.match(ink.note,/11\/5.*封閉權重/);assert.match(ink.note,/11\/12.*Apache 2\.0/);
 const kimi=updates.additions.find(r=>r.model==='Kimi K3.1 Pro');
 assert.match(kimi.note,/首次公開日期未核實/);assert.match(kimi.note,/不推論不同權重/);
 assert.ok(kimi.sources.includes('https://www.moonshot.ai/'));
});
test('Kanana decisions are multimodal classification rather than general generation or Agent product',()=>{
 const row=updates.additions.find(r=>r.model==='Kanana-2-v-decide');
 assert.deepEqual(D.types(row),['decision','multimodal']);
 assert.equal(D.matches(row,{type:'decision'}),true);assert.equal(D.matches(row,{type:'general'}),false);
 assert.match(row.note,/機率、選項或分數/);assert.match(row.note,/Jev/);
});
test('strict UTC dates preserve month precision and reject invalid rollover', () => {
  assert.deepEqual(D.parseDate('2026-05'), { time: Date.UTC(2026,4,1), precision:'month', year:2026 });
  assert.equal(D.parseDate('2024-02-29').time, Date.UTC(2024,1,29));
  for (const date of ['2026-02-29','2026-13-01','2026-04-31','2026-00','not-a-date','2026-2-1','']) assert.equal(D.parseDate(date),null,date);
});
test('merge preserves replacement semantics and reports bad records', () => {
  const base = [{vendor:'A',model:'One',date:'2024-01'},{vendor:'B',model:'Two',date:'2026-02-30'}];
  const result = D.merge(base,[{vendor:'A',model:'One',date:'2024-01-12'},{vendor:'New',model:'Three',date:'2026-10-01'}]);
  assert.equal(result.rows.length,2); assert.equal(result.invalid.length,1); assert.equal(result.mergedCount,1);
  assert.equal(result.rows[0].isUpdated,true); assert.equal(result.rows[1].vendor,'New');
});
test('multiword search, vendor aliases, year and capability intersection', () => {
  const row = D.merge([],updates.additions).rows.find(r => r.model === 'Qwen-Image-2.1');
  assert.equal(D.matches(row,{query:'QWEN Image',brand:'Alibaba',year:'2026',type:'image'}),true);
  assert.equal(D.matches(row,{query:'阿里',type:'voice'}),false);
  assert.equal(D.matches(row,{query:'通義千問'}),true);
  assert.equal(D.matches(row,{year:'2025'}),false);
  assert.ok(!D.types({tags:'VOICE'}).includes('reasoning'));
  assert.ok(D.types({tags:'R/A/MM/OW'}).includes('reasoning'));
});
test('Qwen sources use canonical announcements and disclose Image license', () => {
  const image = updates.additions.find(r=>r.model==='Qwen-Image-2.1');
  const omni = updates.additions.find(r=>r.model==='Qwen3.8-Omni-Flash');
  assert.equal(image.sources[0],'https://qwen.ai/blog?id=qwen-image-2.1');
  assert.ok(image.sources[1].endsWith('/LICENSE')); assert.match(image.note,/商用需另行/);
  assert.equal(omni.sources[0],'https://qwen.ai/blog?id=qwen3.8-omni-flash');
  assert.equal(omni.date,'2026-09-18'); assert.equal(image.date,'2026-09-20');
});

test('October update dates and sources are explicit; revision and product identities stay separate', () => {
  assert.equal(updates.checkedAt,'2027-01-02');
  assert.equal(updates.additions.length,388);
  assert.equal(new Set(updates.additions.map(D.key)).size,388);
  const dates = {'GPT-6.1 Terra':'2026-10-26','Claude Haiku 5.5':'2026-10-07','DeepSeek-V4.1-Flash-1017':'2026-10-17','Grok Voice 3.0':'2026-10-14','Rerank 5 Pro':'2026-10-21','Rerank 5 Fast':'2026-10-21','GLM-Legal':'2026-10-13','North Small Translate 1.0':'2026-09-09','GLM-5.3-Flash':'2026-08-27'};
  for (const [model,date] of Object.entries(dates)) {
    const row=updates.additions.find(r=>r.model===model);
    assert.equal(row.date,date); assert.ok(D.parseDate(date).time<=D.parseDate(updates.checkedAt).time);
    assert.ok(row.sources.length>0 && row.sources.every(s=>new URL(s).protocol==='https:'));
  }
  assert.ok(updates.additions.some(r=>r.model==='DeepSeek-V4.1-Flash'));
  assert.ok(!updates.additions.some(r=>r.model==='Claude Duet'));
});
test('Rerank is a retrieval ranking capability, not embedding or general generation',()=>{
  for (const row of updates.additions.filter(r=>r.tags==='RERANK')) {
    assert.deepEqual(D.types(row),['rerank']);
    assert.equal(D.matches(row,{type:'rerank'}),true);
    assert.equal(D.matches(row,{type:'embedding'}),false);
  }
  assert.ok(D.types({tags:'EMBED',category:'Embedding／檢索'}).includes('embedding'));
});


test('Genie 4 is a dated world model with a later rollout, not Gemini flagship',()=>{
 const row=updates.additions.find(r=>r.model==='Genie 4');
 assert.equal(row.date,'2026-10-27'); assert.equal(row.vendor,'Google');
 assert.match(row.note,/可信測試者/); assert.match(row.note,/11\/18.*Ultra/);assert.match(row.note,/11\/19.*Interactions API/); assert.equal(updates.additions.filter(r=>r.model==='Genie 4').length,1);
 assert.equal(row.sources[0],'https://deepmind.google/blog/genie-4-a-new-generation-of-world-simulation/');
 assert.ok(D.types(row).includes('world')); assert.ok(!D.types(row).includes('general'));
 assert.equal(require('../assets/brand-data.js').family(row).id,'genie');
});

test('Carbon and Live additions preserve announcement dates and restricted rollout scope',()=>{
 const carbon=updates.additions.find(r=>r.model==='Gemini 4 Carbon');
 assert.equal(carbon.date,'2026-10-28'); assert.match(carbon.note,/部分資安防禦者/); assert.match(carbon.note,/仍待推出/);
 assert.equal(carbon.sources[0],'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/');
 for(const name of ['GPT-Live-1.1','GPT-Live-1.1 Quip']){
  const row=updates.additions.find(r=>r.model===name);
  assert.equal(row.date,'2026-10-15'); assert.ok(D.types(row).includes('voice'));
  assert.equal(row.sources[0],'https://deploymentsafety.openai.com/gpt-live-1-1/');
 }
});

test('Luna dated revision uses body date, not URL date or an invented 6.1 name',()=>{
 const row=updates.additions.find(r=>r.model==='GPT-6 Luna (October 29)');
 assert.equal(row.date,'2026-10-29'); assert.match(row.note,/ChatGPT/); assert.match(row.note,/不是 GPT-6.1 Luna/);
 assert.ok(updates.additions.some(r=>r.model==='GPT-6 Luna'&&r.date==='2026-09-22'));
 assert.equal(row.sources[0],'https://deploymentsafety.openai.com/gpt-6-luna-october-28-2026-addendum');
});

test('dated Luna revision stays in named Luna lane',()=>{assert.equal(require('../assets/brand-data.js').family({vendor:'OpenAI',model:'GPT-6 Luna (October 29)'}).id,'gpt-luna');});

test('Legal availability follow-up preserves beta date and does not infer identity or API rollout',()=>{
 const row=updates.additions.find(r=>r.model==='GLM-Legal');
 assert.equal(row.date,'2026-10-13');assert.equal(updates.additions.length,388);
 assert.match(row.note,/10\/29/);assert.match(row.note,/GLM-5.3-flashX-Legal/);
 assert.match(row.note,/未明說/);assert.match(row.note,/不推論 API 已全面開放/);
 assert.ok(row.sources.includes('https://autoclaw.z.ai/blog/model/GLM-5.3-flashX-Legal/'));
 assert.equal(updates.additions.filter(r=>/Legal/.test(r.model)).length,1);
});

test('Rosalind is a restricted research deployment, not new base weights or general successor',()=>{
 const row=updates.additions.find(r=>r.model==='GPT-6 Rosalind Research');
 assert.equal(row.date,'2026-10-30');assert.match(row.note,/相同權重/);assert.match(row.note,/有限推出/);assert.match(row.note,/不在 Chat/);
 assert.ok(D.types(row).includes('science'));assert.ok(!D.types(row).includes('general'));
 assert.equal(require('../assets/brand-data.js').family(row).id,'gpt-rosalind');
});
test('Argon retains announcement date and records later scoped availability without duplicate',()=>{
 const rows=updates.additions.filter(r=>r.model==='Gemini 4 Argon');assert.equal(rows.length,1);
 assert.equal(rows[0].date,'2026-09-30');assert.match(rows[0].note,/10\/13/);assert.match(rows[0].note,/指定/);
 assert.ok(rows[0].sources.some(s=>s.endsWith('/introducing-gemini-4-argon/')));
});

test('LongCat formal API release preserves distinct article and preview dates',()=>{
 const row=updates.additions.find(r=>r.model==='LongCat-2.5');assert.equal(row.vendor,'Meituan');assert.equal(row.date,'2026-11-02');
 assert.match(row.note,/11\/1/);assert.match(row.note,/LongCat-2.5-Preview/);assert.match(row.note,/不據此宣稱權重已開放/);
 assert.equal(updates.additions.filter(r=>r.model==='LongCat-2.5').length,1);
 assert.equal(require('../assets/brand-data.js').family(row).id,'longcat');
 assert.ok(D.types(row).includes('multimodal'));assert.ok(!row.tags.includes('OW'));
});

test('Images 2.6 keeps two named API models in the image branch',()=>{
 const B=require('../assets/brand-data.js');
 const rows=updates.additions.filter(r=>/^GPT-Image-2\.6 /.test(r.model));
 assert.equal(rows.length,2);
 for(const variant of ['Sunburst','Flare']) {
  const row=rows.find(r=>r.model===`GPT-Image-2.6 ${variant}`);
  assert.equal(row.vendor,'OpenAI');assert.equal(row.date,'2026-11-04');
  assert.deepEqual(D.types(row),['image']);assert.equal(B.family(row).id,'openai-image');
  assert.match(row.note,/不推論底層權重是否不同/);
  assert.ok(row.sources.includes(`https://developers.openai.com/api/docs/models/gpt-image-2.6-${variant.toLowerCase()}`));
 }
});
test('Cohere OpenRouter expansion preserves four original model release dates',()=>{
 for(const name of ['Embed 5 Pro','Embed 5 Fast','Rerank 5 Pro','Rerank 5 Fast']) {
  const rows=updates.additions.filter(r=>r.vendor==='Cohere'&&r.model===name);
  assert.equal(rows.length,1);const row=rows[0];
  assert.equal(row.date,name.startsWith('Embed')?'2026-09-30':'2026-10-21');
  assert.match(row.note,/11\/4/);assert.match(row.note,/OpenRouter/);assert.match(row.note,/不另計新模型/);
  assert.ok(row.sources.includes('https://docs.cohere.com/v2/changelog/embed-rerank-v5-openrouter'));
 }
});

test('November 6 model additions retain exact availability and specialized branches',()=>{
 const B=require('../assets/brand-data.js');
 const cyber=updates.additions.find(r=>r.model==='GPT-6 Cyber');
 assert.equal(cyber.date,'2026-11-05');assert.equal(cyber.vendor,'OpenAI');
 assert.deepEqual(D.types(cyber),['cyber']);assert.equal(B.family(cyber).id,'gpt-cyber');
 assert.match(cyber.note,/部分已核准/);assert.match(cyber.note,/仍待推出/);assert.ok(!D.types(cyber).includes('general'));
 const omni=updates.additions.find(r=>r.model==='Gemini Omni 1.2 Flash');
 assert.equal(omni.date,'2026-11-05');assert.equal(omni.vendor,'Google');
 assert.deepEqual(D.types(omni),['video']);assert.equal(B.family(omni).id,'gemini-omni');
 assert.match(omni.note,/15 秒/);assert.match(omni.note,/一般可用/);assert.match(omni.note,/AI Ultra/);assert.match(omni.note,/分批/);
 const hy=updates.additions.find(r=>r.model==='Hy4');
 assert.equal(hy.date,'2026-11-04');assert.equal(hy.vendor,'Tencent');
 assert.equal(B.family(hy).id,'tencent-hy');assert.ok(D.types(hy).includes('multimodal'));
 assert.match(hy.note,/11\/20.*Instruct 權重.*Tencent Hy License 1.0/);assert.match(hy.note,/Hy4 Preview/);assert.match(hy.note,/Hy4 flash 另立節點/);assert.ok(hy.tags.includes('OW'));
 for(const row of [cyber,omni,hy])assert.equal(updates.additions.filter(r=>D.key(r)===D.key(row)).length,1);
 assert.ok(!updates.additions.some(r=>/Mistral Studio|Meta Muse/.test(r.model)));
});

test('November 9 backfill uses first-party dates and keeps derivative models distinct from products',()=>{
 const expected={'Arete-27B':['Nous Research','2026-11-06'],'Ampersand v0.1':['humans&','2026-10-20'],'Ripple-65B Preview':['Ricursive Intelligence','2026-11-04']};
 for(const [model,[vendor,date]] of Object.entries(expected)){
  const rows=updates.additions.filter(r=>r.model===model);assert.equal(rows.length,1);
  assert.equal(rows[0].vendor,vendor);assert.equal(rows[0].date,date);
  assert.ok(D.types(rows[0]).includes('general'));
  assert.ok(rows[0].sources.every(s=>new URL(s).protocol==='https:'));
 }
 const arete=updates.additions.find(r=>r.model==='Arete-27B');
 assert.match(arete.note,/Qwen3.8-27B/);assert.match(arete.note,/監督式微調/);assert.match(arete.note,/開發者自述/);
 assert.ok(D.tags(arete).includes('OW'));assert.ok(!D.types(arete).includes('multimodal'));
 const amp=updates.additions.find(r=>r.model==='Ampersand v0.1');
 assert.match(amp.note,/GLM 5.3/);assert.match(amp.note,/Agents API/);assert.ok(!D.tags(amp).includes('OW'));
 const ripple=updates.additions.find(r=>r.model==='Ripple-65B Preview');
 assert.match(ripple.note,/Apache 2.0/);assert.match(ripple.note,/BF16／NVFP4.*不重複計數/);assert.match(ripple.note,/Fireworks.*計畫/);
 assert.ok(D.tags(ripple).includes('OW'));assert.ok(D.types(ripple).includes('coding'));
 assert.ok(!updates.additions.some(r=>/hermes-security|^Meta Muse$|^Agents API$/.test(r.model)));
});

test('Fable and Mythos 5.2 are dated named versions with shared underlying model and scoped access',()=>{
 const names=['Claude Fable 5.2','Claude Mythos 5.2'];
 for(const name of names){
  const rows=updates.additions.filter(r=>r.model===name);assert.equal(rows.length,1);
  const row=rows[0];assert.equal(row.vendor,'Anthropic');assert.equal(row.date,'2026-11-09');
  assert.match(row.note,/相同底層模型/);assert.match(row.note,/不代表兩組不同權重/);
  assert.match(row.note,/fast mode 不另計模型/);assert.ok(!D.tags(row).includes('OW'));
  assert.ok(row.sources.includes('https://platform.claude.com/docs/en/release-notes/overview'));
 }
 assert.match(updates.additions.find(r=>r.model===names[0]).note,/一般提供/);
 assert.match(updates.additions.find(r=>r.model===names[1]).note,/受限存取/);
 assert.ok(!updates.additions.some(r=>/5.2.*fast/i.test(r.model)));
});

test('November 11 additions use primary dates and distinguish model modalities and future Pro',()=>{
 const image=updates.additions.find(r=>r.model==='Seedream 5.5'),ember=updates.additions.find(r=>r.model==='Muse Ember 1.0');
 for(const row of [image,ember]){
  assert.equal(row.date,'2026-11-09');assert.equal(updates.additions.filter(r=>D.key(r)===D.key(row)).length,1);
  assert.ok(!D.tags(row).includes('OW'));assert.ok(row.sources.every(s=>s.startsWith('https://')));
 }
 assert.equal(image.vendor,'ByteDance');assert.deepEqual(D.types(image),['image']);assert.match(image.note,/Pro 版本將後續推出/);
 assert.ok(!updates.additions.some(r=>r.model==='Seedream 5.5 Pro'));
 assert.equal(ember.vendor,'Meta');assert.ok(D.types(ember).includes('general'));assert.ok(D.types(ember).includes('multimodal'));
 assert.ok(!D.types(ember).includes('voice'));assert.ok(!D.types(ember).includes('video'));assert.match(ember.note,/輸出文字/);
 assert.match(ember.note,/muse-ember-1.0/);
});
test('Carbon GA supplements rather than replaces initial restricted announcement',()=>{
 const rows=updates.additions.filter(r=>r.model==='Gemini 4 Carbon');assert.equal(rows.length,1);
 const r=rows[0];assert.equal(r.date,'2026-10-28');assert.match(r.note,/2026-11-10/);assert.match(r.note,/一般可用（GA）/);
 assert.match(r.note,/Ultra/);assert.match(r.note,/分批推出/);assert.match(r.note,/不把 11\/10 擴大可用另計新模型/);
 assert.ok(r.sources.includes('https://aistudio.google.com/docs/changelog'));
});

test('November 12 additions preserve primary dates, distinct modalities and preview access',()=>{
 const expected={'Qwen4-Max-Preview':['Alibaba','2026-11-11'],'Gemini Decision 1':['Google','2026-11-11'],'Scribe v3':['ElevenLabs','2026-11-10'],'Scribe v3 Live':['ElevenLabs','2026-11-10']};
 for(const [name,[vendor,date]] of Object.entries(expected)){
  const rows=updates.additions.filter(r=>r.model===name);assert.equal(rows.length,1);
  assert.equal(rows[0].vendor,vendor);assert.equal(rows[0].date,date);assert.ok(!D.tags(rows[0]).includes('OW'));
  assert.ok(rows[0].sources.length&&rows[0].sources.every(s=>new URL(s).protocol==='https:'));
 }
 const qwen=updates.additions.find(r=>r.model==='Qwen4-Max-Preview');
 assert.ok(D.types(qwen).includes('general'));assert.ok(D.types(qwen).includes('multimodal'));
 assert.ok(!D.types(qwen).includes('video'));assert.match(qwen.note,/僅限 Token Plan/);assert.match(qwen.note,/不支援按量付費/);
 assert.match(qwen.note,/11\/25 10:00（UTC\+8）/);assert.match(qwen.note,/退場/);
 const decision=updates.additions.find(r=>r.model==='Gemini Decision 1');
 assert.deepEqual(D.types(decision),['decision','multimodal']);assert.match(decision.note,/Google Cloud.*後續計畫/);
 for(const name of ['Scribe v3','Scribe v3 Live']){
  const row=updates.additions.find(r=>r.model===name);assert.deepEqual(D.types(row),['voice']);assert.match(row.note,/ElevenAPI/);
 }
 assert.ok(!updates.additions.some(r=>['Decisions API','ElevenAgents'].includes(r.model)));
});

test('Hydrogen is a November 12 GA model, not an Orchestrator product node',()=>{
 const r=updates.additions.find(r=>r.model==='Gemini 4 Hydrogen');assert.equal(r.date,'2026-11-12');assert.equal(r.vendor,'Google');
 assert.ok(D.types(r).includes('general'));assert.ok(D.types(r).includes('multimodal'));assert.ok(!D.tags(r).includes('OW'));
 assert.match(r.note,/一般可用/);assert.match(r.note,/分批推出/);assert.match(r.note,/免費用戶透過自動選模/);
 assert.equal(require('../assets/brand-data.js').family(r).id,'gemini');assert.ok(!updates.additions.some(r=>r.model==='Orchestrator'));
});

test('SOV is non-streaming ASR with primary date and open weights',()=>{const r=updates.additions.find(r=>r.model==='SOV-Transcribe-1');assert.equal(r.date,'2026-11-12');assert.deepEqual(D.types(r),['voice']);assert.ok(D.tags(r).includes('OW'));assert.match(r.note,/非串流/);assert.match(r.note,/Apache 2.0/);assert.equal(require('../assets/brand-data.js').family(r).id,'sov-transcribe-voice');});

test('LLMON and Duo preserve preview scope and distinct dates',()=>{for(const n of [3,8]){const r=updates.additions.find(x=>x.model===`Granite-4.1-${n}B-LLMON-preview`);assert.equal(r.date,'2026-11-12');assert.match(r.note,/不是.*安全保證/);assert.ok(D.types(r).includes('general'));assert.ok(D.tags(r).includes('OW'));}for(const v of ['1.0','1.2']){const r=updates.additions.find(x=>x.model===`Duo-${v}`);assert.equal(r.date,'2026-11-13');assert.ok(D.types(r).includes('world'));assert.match(r.note,/研究預覽/);assert.match(r.note,/Duo v2.*預告/);}assert.ok(!updates.additions.some(x=>x.model==='LLMON'||x.model==='Duo-2.0'));});

test('November 17 update preserves four separate model records and weights/access evidence',()=>{
 const B=require('../assets/brand-data.js');
 for(const [vendor,model,date,family] of [
  ['Alibaba','Qwen4-Max','2026-11-16','qwen'],
  ['Baidu','ERNIE 5.5 Flash Base','2026-11-05','ernie-flash'],
  ['Baidu','ERNIE 5.5 Flash Preview','2026-11-11','ernie-flash'],
  ['MiniMax','MiniMax H3-Image','2026-11-11','minimax-h-image']
 ]){
  const rows=updates.additions.filter(r=>r.vendor===vendor&&r.model===model);
  assert.equal(rows.length,1);assert.equal(rows[0].date,date);assert.equal(B.family(rows[0]).id,family);
  assert.ok(rows[0].sources.every(s=>new URL(s).protocol==='https:'));
 }
 const get=name=>updates.additions.find(r=>r.model===name);
 const base=get('ERNIE 5.5 Flash Base'), preview=get('ERNIE 5.5 Flash Preview');
 assert.ok(D.tags(base).includes('OW'));assert.ok(D.tags(preview).includes('OW'));
 assert.match(base.note,/非|不是 Apache 2.0/);assert.match(preview.note,/千帆 API 已開放/);
 assert.match(preview.note,/後訓練權重已依 Apache 2.0 提供/);assert.ok(!D.types(preview).includes('multimodal'));
 const img=get('MiniMax H3-Image');assert.deepEqual(D.types(img),['image']);
 assert.match(img.note,/11\/10.*Community License/);assert.ok(D.tags(img).includes('OW'));
 const qwen=get('Qwen4-Max');assert.match(qwen.note,/新加坡區域／國際部署/);
 assert.ok(D.types(qwen).includes('multimodal'));assert.ok(!D.types(qwen).includes('video'));
 assert.equal(get('Qwen4-Max-Preview').date,'2026-11-11');
});

test('Nov 18 records keep separate model identities, capability lanes and first-party access dates',()=>{
 const B=require('../assets/brand-data.js');
 const expected=[
  ['OpenAI','GPT-6.2 Astra','2026-11-17','gpt-astra','general'],
  ['OpenAI','GPT-6.2 Sol','2026-11-17','gpt-sol','general'],
  ['Microsoft','MAI Code 2','2026-11-17','mai-code','coding'],
  ['Microsoft','MAI Code 2 Flash','2026-11-17','mai-code','coding'],
  ['Microsoft','MAI Image 2.7','2026-10-27','mai-image','image'],
  ['Microsoft','MAI Image 2.7 Flash','2026-11-17','mai-image','image'],
  ['Microsoft','Microsoft-Decision-1.1','2026-11-17','microsoft-decision','decision'],
  ['Liquid AI','d1.2','2026-11-16','liquid-decision','decision'],
  ['Liquid AI','d1.2-ultra','2026-11-16','liquid-decision','decision'],
 ];
 const get=name=>updates.additions.find(row=>row.model===name);
 for(const [vendor,name,date,family,type] of expected){
  const rows=updates.additions.filter(r=>r.vendor===vendor&&r.model===name);
  assert.equal(rows.length,1);const row=rows[0];
  assert.equal(row.date,date);assert.equal(B.family(row).id,family);assert.ok(D.types(row).includes(type));
  assert.ok(row.sources.length&&row.sources.every(source=>new URL(source).protocol==='https:'));
  assert.ok(!D.tags(row).includes('OW'));
  if(type==='decision') assert.deepEqual(D.types(row),['decision','multimodal']);
 }
 assert.match(get('MAI Image 2.7').note,/10\/27.*11\/17.*不視為正式版/);
 assert.match(get('MAI Code 2 Flash').note,/Copilot 已一般可用.*Foundry 則為限量存取預覽/);
 assert.match(get('GPT-6.2 Astra').note,/gpt-6\.2-astra.*ChatGPT Work 與 Codex/);
 assert.match(get('GPT-6.2 Sol').note,/Ultrafast 是執行選項/);
 assert.match(get('d1.2').note,/OpenRouter 與 Vercel 是後續計畫/);
 assert.ok(!updates.additions.some(r=>/^(?:Canvas|Copilot Fusion|Ultrafast|MAI Realtime 1)$/.test(r.model)));
});

test('Nov 19 additions distinguish API rollout, hosted release and open weights',()=>{
 const B=require('../assets/brand-data.js');
 const find=(vendor,model)=>updates.additions.find(r=>r.vendor===vendor&&r.model===model);
 const neon=find('Google','Gemini 4 Neon'), flash=find('Tencent','Hy4 flash'), rose=find('RadixArk','DaisyRose-27B');
 assert.equal(neon.date,'2026-11-18');assert.match(neon.note,/付費.*GA/);assert.equal(B.family(neon).id,'gemini');
 assert.equal(flash.date,'2026-11-16');assert.match(flash.note,/Tencent Hy License/);assert.ok(D.tags(flash).includes('OW'));assert.equal(B.family(flash).id,'tencent-hy');
 assert.equal(rose.date,'2026-11-18');assert.match(rose.note,/Qwen3\.8-27B/);assert.match(rose.note,/Apache 2\.0/);assert.equal(B.family(rose).id,'daisyrose');
});

test('Sage and Olala records distinguish capabilities and announcement, API and weight dates', () => {
  const find=(vendor,model)=>updates.additions.find(r=>r.vendor===vendor&&r.model===model);
  const sage=find('Shanghai AI Lab','Sage-S2.1-Flash');
  const mini=find('OVHcloud','Olala-v1.0-mini-7A1B');
  const mt=find('OVHcloud','Olala-v1.0-translate');
  const sum=find('OVHcloud','Olala-v1.0-summarize');
  assert.equal(sage.date,'2026-11-16');
  assert.ok(D.types(sage).includes('science'));
  assert.ok(!D.types(sage).includes('general'));
  assert.deepEqual([mini.date,mt.date,sum.date],Array(3).fill('2026-11-18'));
  assert.match(mini.note,/11\/17.*11\/18.*11\/19/);
  assert.deepEqual(D.types(mt),['translation']);
  assert.ok(D.types(sum).includes('reasoning'));
  for (const row of [sage,mini,mt,sum]) assert.ok(row.sources.every(url=>new URL(url).protocol==='https:'));
});

test('November 21 separates primary releases from API milestones and packaging',()=>{
 const pick=name=>updates.additions.find(r=>r.model===name);
 const aion=pick('Aion-1.0-Instruct-2.3B'), ideo=pick('Ideogram 4.6'), loop=pick('SenseNova-Loop-9B'), live=pick('GPT-Live-1.1');
 assert.equal(aion.date,'2026-11-19');assert.match(aion.note,/MIT.*origin trial.*開發者預覽/);
 assert.equal(ideo.date,'2026-11-19');assert.ok(D.types(ideo).includes('image'));assert.match(ideo.note,/未確認 4.6 有公開權重/);
 assert.equal(loop.date,'2026-11-17');assert.ok(D.types(loop).includes('multimodal'));assert.match(loop.note,/Apache 2.0.*同意分享帳號資訊/);
 assert.equal(live.date,'2026-10-15');assert.match(live.note,/11\/19.*gpt-live-1\.1.*不代表 Quip/);
 assert.equal(updates.additions.filter(r=>r.model.startsWith('GPT-Live-1.1')).length,2);
});

test('November 22 distinguishes released weights, video understanding, forensics, and avatar generation', () => {
 const pick=m=>updates.additions.find(r=>r.model===m);
 const mini=pick('Inkling 2 Mini');
 assert.equal(mini.date,'2026-11-20');
 assert.deepEqual(D.tags(mini),['R','A','MM','OW']);
 assert.match(mini.note,/26\.4B.*3\.4B.*5\.4B/);
 const family=updates.additions.filter(r=>r.model.startsWith('WeMM-Video-'));
 assert.deepEqual(family.map(r=>r.model),['WeMM-Video-2B','WeMM-Video-4B','WeMM-Video-9B','WeMM-Video-35B-A3B']);
 for(const r of family){
  assert.equal(r.date,'2026-11-20');
  assert.match(r.note,/不生成影片/);
  assert.equal(D.matches(r,{type:'multimodal'}),true);
  assert.equal(D.matches(r,{type:'video'}),false);
 }
 const forensics=pick('WeVisForensics'), avatar=pick('LongCat-Video-Avatar 1.6');
 assert.equal(forensics.date,'2026-11-19');
 assert.match(forensics.note,/五個角色 LoRA.*不是完整獨立基座權重/);
 assert.equal(avatar.date,'2026-11-13');
 assert.match(avatar.note,/模型卡標 MIT/);
 assert.equal(D.matches(avatar,{type:'video'}),true);
});

test('November 23 keeps model releases distinct from hosting and weights milestones',()=>{
 const row=(vendor,model)=>updates.additions.find(r=>r.vendor===vendor&&r.model===model);
 const mac=row('Mind Lab','Macaron-V1.1');
 assert.equal(mac.date,'2026-09-22'); assert.ok(D.tags(mac).includes('OW')); assert.ok(!D.types(mac).includes('multimodal'));
 assert.match(mac.note,/11\/16.*11\/20.*未驗證 Pro 另有獨立權重/);
 for(const model of ['bison-1','groundhog-1']){
   const decision=row('Baseten',model);assert.equal(decision.date,'2026-11-20');
   assert.deepEqual(D.types(decision),['decision','multimodal']);assert.ok(D.tags(decision).includes('OW'));
 }
 const flash=row('Reson8','Rumble-2-Flash'),full=row('Reson8','Rumble-2');
 assert.equal(flash.date,'2026-11-03');assert.match(flash.note,/11\/18.*Apache 2\.0/);
 assert.equal(full.date,'2026-11-10');assert.ok(!D.tags(full).includes('OW'));
 assert.ok(D.types(flash).includes('voice')&&D.types(full).includes('voice'));
 assert.equal(updates.additions.filter(r=>/Venti/.test(r.model)).length,0);
});

test('Nov 24 distinguishes public access, regional/product rollout and native modalities',()=>{
 const B=require('../assets/brand-data.js');
 const up=updates.additions;
 const by=m=>up.find(r=>r.model===m);
 const glm=by('GLM-5.4'), sol=by('GPT-6.2 Sol');
 assert.equal(glm.date,'2026-11-23');assert.match(glm.note,/公共 API 尚未推出/);assert.ok(D.tags(glm).includes('OW'));
 assert.equal(sol.date,'2026-11-17');assert.match(sol.note,/11\/23.*Chat 分頁.*不改 Work／Codex 模型/);
 for(const m of ['LingSante-3.1-flash','LingSante-3.1-air-VL']){
   const r=by(m);assert.equal(r.date,'2026-11-23');assert.ok(D.types(r).includes('science'));assert.ok(D.tags(r).includes('OW'));assert.equal(B.family(r).id,'lingsante');
 }
 assert.ok(!D.types(by('LingSante-3.1-flash')).includes('multimodal'));
 assert.ok(D.types(by('LingSante-3.1-air-VL')).includes('multimodal'));
 assert.equal(B.family(by('Ming-3.0-tts-0.5B')).id,'ming-tts-voice');
 for(const r of up.filter(x=>/^WePocketModel|^WeMM-Ecom/.test(x.model))){
   assert.equal(r.date,'2026-11-23');assert.ok(D.tags(r).includes('OW'));assert.ok(!D.types(r).includes('video'));
   assert.equal(B.family(r).id,r.model.startsWith('WePocket')?'wepocket':'wemm-ecom');
 }
 assert.equal(up.filter(x=>/^WePocketModel|^WeMM-Ecom/.test(x.model)).length,7);
});

test('Nov 25 adds distinct Hy-MT3 sizes and U1.6 image model without counting formats',()=>{
 const B=require('../assets/brand-data.js');
 const group=updates.additions.filter(r=>r.model.startsWith('Hy-MT3-'));
 assert.deepEqual(group.map(r=>r.model),['Hy-MT3-1.8B','Hy-MT3-7B','Hy-MT3-30B-A3B']);
 for(const r of group){
  assert.equal(r.vendor,'Tencent');assert.equal(r.date,'2026-11-24');
  assert.deepEqual(D.types(r),['translation']);assert.equal(B.family(r).id,'hy-mt-translation');
  assert.ok(D.tags(r).includes('OW'));assert.match(r.note,/Apache 2.0/);
 }
 const images=updates.additions.filter(r=>r.model.startsWith('SenseNova-U1.6'));
 assert.equal(images.length,1);
 assert.equal(images[0].date,'2026-11-24');
 assert.ok(D.types(images[0]).includes('image'));assert.equal(B.family(images[0]).id,'sensenova-u-image');
});

test('Alibaba stable decision model is a specialist; retired Qwen preview preserves the original date',()=>{
 const manifest=JSON.parse(require('node:fs').readFileSync(require('node:path').join(__dirname,'../data/updates.json'),'utf8'));
 const stable=manifest.additions.filter(row=>row.vendor==='Alibaba'&&row.model==='decision-model');
 assert.equal(stable.length,1);
 assert.equal(stable[0].date,'2026-11-25');
 assert.match(stable[0].tags,/DECISION/);
 assert.match(stable[0].note,/新加坡/);
 assert.match(stable[0].note,/不等於通用結構化輸出/);
 const preview=manifest.additions.find(row=>row.model==='Qwen4-Max-Preview');
 assert.equal(preview.date,'2026-11-11');
 assert.match(preview.note,/11\/25 10:00（UTC\+8）退場/);
 assert.match(preview.note,/轉送 qwen4-max/);
 assert.equal(manifest.additions.find(row=>row.model==='Qwen4-Max').date,'2026-11-16');
 assert.ok(!manifest.additions.some(row=>/Jules|Antigravity/i.test(row.model)));
});

test('November 28 adds two image models and leaves the separate Layer preview out of the model count',()=>{
 const manifest=require('../data/updates.json');
 const niji=manifest.additions.filter(row=>row.model==='Niji 8');
 const ming=manifest.additions.filter(row=>row.model==='Ming-Image-0.2-Design');
 assert.equal(niji.length,1);assert.equal(ming.length,1);
 assert.deepEqual([niji[0].date,ming[0].date],['2026-11-24','2026-11-26']);
 assert.equal(niji[0].tags,'IMAGE');assert.equal(ming[0].tags,'IMAGE/OW');
 assert.match(niji[0].note,/Discord/);assert.match(ming[0].note,/MIT/);
 assert.ok(!manifest.additions.some(row=>row.model==='Ming-Image-0.2-Design-Layer'));
});

test('November 29 retains distinct model licenses and dates without adding Agent versions',()=>{
 const rows=require('../data/updates.json').additions;
 const names=['GigaChat4-708B-A41B','GigaChat4-37B-A4B','Nemotron-Labs-Image-30B-A3B','Ling-3.2-air'];
 const added=names.map(name=>rows.filter(r=>r.model===name));
 assert.deepEqual(added.map(matches=>matches.length),[1,1,1,1]);
 const [sber708,sber37,nv,ling]=added.map(([row])=>row);
 assert.deepEqual([sber708.date,sber37.date,nv.date,ling.date],['2026-11-26','2026-11-26','2026-11-24','2026-11-23']);
 assert.match(sber708.note,/此版本權重採 MIT/);
 assert.match(sber37.note,/個人非商業授權/);
 assert.match(nv.note,/限非商業研究及評估/);
 assert.match(ling.note,/FP8 權重採 MIT/);
 assert.ok(!rows.some(r=>/Hermes Agent v|OpenClaw v/i.test(r.model)));
});

test('MemT variants preserve separate backbones, release dates, weights licenses and brand family',()=>{
 const rows=updates.additions.filter(r=>r.vendor==='MemTensor');
 assert.deepEqual(rows.map(r=>r.model),['MemT-1.0-Nano','MemT-1.0-Flash','MemT-1.0-Pro']);
 assert.deepEqual(rows.map(r=>r.date),['2026-10-20','2026-10-20','2026-11-23']);
 for(const [i,license] of ['Apache 2.0','MIT','OpenMDW-1.1'].entries()){
  assert.ok(rows[i].note.includes(license));assert.equal(rows[i].tags,'OW');
  assert.equal(require('../assets/brand-data.js').family(rows[i]).id,'memt');
  assert.ok(rows[i].sources.includes('https://huggingface.co/MemTensor/'+rows[i].model));
 }
 assert.match(rows[2].note,/UTC 為 11\/24/);
});

test('Nemotron document models retain primary weight dates, distinct roles and license',()=>{
 const rows=updates.additions.filter(r=>r.vendor==='NVIDIA'&&/^Nemotron-3\.5-(?:Parse|Embed-|Rerank-)/.test(r.model));
 assert.deepEqual(rows.map(r=>r.date),['2026-10-17','2026-10-20','2026-10-20','2026-10-20','2026-11-30']);
 for(const row of rows){
  assert.ok(row.sources.includes('https://huggingface.co/nvidia/'+row.model));
  assert.match(row.note,/OpenMDW-1\.1/);
  const type=D.types(row);
  assert.ok(type.includes('multimodal'));
  assert.equal(type.includes('embedding'),row.model.includes('-Embed-'));
  assert.equal(type.includes('rerank'),row.model.includes('-Rerank-'));
 }
});


test('Granite, Clipstral and Olmicro use final open-weight identities and announcement date',()=>{
 const rows=updates.additions.filter(r=>/^(Granite Docling V2|Granite Vision 5|Granite Embedding 748M Vision R2|Mistral Multimodal Embed|Olmicro )/.test(r.model));
 assert.equal(rows.length,10);
 for(const row of rows){
  assert.equal(row.date,'2026-11-30');
  assert.match(row.note,/Apache 2\.0/);
  assert.ok(row.sources.some(url=>url.startsWith('https://huggingface.co/')));
 }
 assert.deepEqual(rows.filter(r=>D.types(r).includes('embedding')).map(r=>r.model),['Granite Embedding 748M Vision R2','Mistral Multimodal Embed (Clipstral)']);
 assert.equal(rows.filter(r=>r.vendor==='Ai2'&&r.model.endsWith(' Base')).length,5);
});

test('Ergo is one Amazon model with December 1 launch and its own weights license',()=>{
 const rows=updates.additions.filter(r=>r.model==='Amazon Ergo-1.0');
 assert.equal(rows.length,1);
 const row=rows[0];
 assert.equal(row.vendor,'Amazon');
 assert.equal(row.date,'2026-12-01');
 assert.match(row.note,/Amazon Ergo Open-Weights License，不是 Apache 2\.0/);
 assert.ok(row.sources.includes('https://huggingface.co/Amazon-FMR/Ergo'));
 assert.ok(!updates.additions.some(r=>r.model==='Kiro Crew'));
});

test('December 4 records keep two Google audio IDs and separate final releases from previews',()=>{
 const byName=name=>updates.additions.find(r=>r.model===name);
 for(const [name,date,id] of [['Gemini 4 Live','2026-12-02','gemini-4-live'],['Gemini 4 Live Translate','2026-12-02','gemini-4-live-translate'],['Step 5','2026-12-01','step-5'],['Solar Mini 4.5','2026-12-03','solar-mini-4-5']]){
  const row=byName(name);assert.equal(row.date,date);assert.ok(row.sources.some(url=>url.endsWith('/'+id)));
 }
 assert.equal(byName('Gemini 4 Argon').date,'2026-09-30');
 assert.match(byName('Gemini 4 Argon').note,/12\/15.*gemini-4-carbon/);
 assert.ok(!byName('Step 5').tags.includes('OW'));
});

test('M4 API is available without claiming open weights; Ai2 checkpoints do not duplicate released models',()=>{
 const m4=updates.additions.find(r=>r.model==='MiniMax M4');
 assert.equal(m4.date,'2026-12-04'); assert.match(m4.note,/公開權重仍是計畫/); assert.ok(!D.tags(m4).includes('OW'));
 const entries=updates.additions.filter(r=>r.vendor==='Ai2' && /^(?:Molmo|DR Tulu)/.test(r.model));
 assert.equal(entries.length,6);
 const B=require('../assets/brand-data.js');
 for(const r of entries){
  assert.ok(D.tags(r).includes('OW'));
  const [family,date]=r.model.startsWith('MolmoWeb')?['molmoweb','02']:r.model.startsWith('Molmo')?['molmo','03']:['dr-tulu','01'];
  assert.equal(B.family(r).id,family);
  assert.equal(r.date,'2026-12-'+date);
  assert.ok(r.sources.some(s=>s.startsWith('https://huggingface.co/allenai/')));
 }
});

test('Qwen and Salesforce open-weight releases use the publisher dates and separate speech from synthesis',()=>{
 const q=updates.additions.find(r=>r.model==='Qwen4-35B-A3B');
 const s=updates.additions.find(r=>r.model==='SOV-Omni-1-Mini');
 const B=require('../assets/brand-data.js');
 assert.equal(q.date,'2026-12-04');assert.equal(B.family(q).id,'qwen');assert.ok(D.tags(q).includes('OW'));
 assert.equal(s.date,'2026-12-03');assert.equal(B.family(s).id,'sov-omni-voice');assert.ok(D.types(s).includes('voice'));
 assert.match(s.note,/文字或工具呼叫/);assert.match(s.note,/並非內建語音合成/);
 assert.ok(!updates.additions.some(r=>['Copilot Fusion','pCloud MCP'].includes(r.model)));
});

test('Qwen active parameter count and Salesforce speech availability stay scoped', () => {
  const qwen=updates.additions.find(r=>r.model==='Qwen4-35B-A3B');
  const sov=updates.additions.find(r=>r.model==='SOV-Omni-1-Mini');
  assert.match(qwen.note,/35B、每次啟用 3B.*20B n-gram.*2B MTP/);
  assert.match(qwen.note,/3B 不是下載大小/);
  assert.match(sov.note,/語音輸入限英文，多語權重是後續計畫/);
});

test('December 8 records preserve actual dates and distinguish medical and general models',()=>{
  const groups = [
    ['2026-03-02', ['Qwen3.5-0.8B','Qwen3.5-2B','Qwen3.5-4B','Qwen3.5-9B']],
    ['2026-06-03', ['Gemma 4 12B']],
    ['2026-12-03', ['MedGemma 2 E4B','MedGemma 2 26B A4B']]
  ];
  for (const [date, names] of groups) for (const model of names) {
    const matches = updates.additions.filter(r=>r.model===model);
    assert.equal(matches.length,1);
    const [row]=matches;
    assert.equal(row.date,date);
    assert.ok(D.tags(row).includes('OW'));
    assert.ok(row.sources.some(url=>url.startsWith('https://huggingface.co/')));
    if (model.startsWith('MedGemma')) {
      assert.match(row.category,/醫療/);
      assert.match(row.note,/HAI-DEF/);
    } else {
      assert.match(row.note,/Apache 2\.0/);
    }
  }
});

test('December 10 additions keep release date and count Bolt quantizations once', () => {
 const rows=JSON.parse(require('node:fs').readFileSync(require('node:path').join(__dirname,'../data/updates.json'),'utf8')).additions;
 assert.equal(rows.find(r=>r.model==='MAI Transcribe 2.5').date,'2026-12-03');
 const bolt=rows.filter(r=>r.model.includes('Bolt-E2B'));
 assert.equal(bolt.length,1);
 assert.equal(bolt[0].date,'2026-12-04');
 assert.equal(bolt[0].sources.length,2);
 assert.match(bolt[0].note,/4\.09 GB/);
 assert.match(bolt[0].sources[1],/tree\/main$/);
});

test('December ASR entries distinguish hosted file/live APIs from European-only local weights',()=>{
 const B=require('../assets/brand-data.js');
 for (const [name,vendor,lane,open] of [
  ['Gemini Transcribe 1','Google','gemini-transcribe',false],
  ['Gemini Transcribe Live 1','Google','gemini-transcribe',false],
  ['TranscribePsy2-0.6B','Tether','transcribepsy',true],
  ['TranscribePsy2-250M-EU-sub','Tether','transcribepsy',true]
 ]) {
  const rows=updates.additions.filter(row=>row.model===name);
  assert.equal(rows.length,1);const [row]=rows;
  assert.equal(row.vendor,vendor);assert.equal(row.date,'2026-12-10');
  assert.deepEqual(D.types(row),['voice']);assert.equal(B.family(row).id,lane);
  assert.equal(D.tags(row).includes('OW'),open);
  if(open)assert.match(row.note,/不含華語/);
 }
});

test('Dec 11 GPT-6.3 Astra has one flagship entry and official provenance',()=>{
 const astra=updates.additions.filter(row=>row.vendor==='OpenAI'&&row.model==='GPT-6.3 Astra');
 assert.equal(astra.length,1);
 const [row]=astra;
 assert.equal(row.date,'2026-12-11');
 assert.equal(require('../assets/brand-data.js').family(row).id,'gpt-astra');
 assert.ok(D.types(row).includes('general'));
 assert.ok(D.types(row).includes('multimodal'));
 assert.match(row.note,/gpt-6\.3-astra/);
 assert.ok(row.sources.includes('https://openai.com/index/introducing-gpt-6-3-astra/'));
});

test('December additions retain original release and access distinctions', () => {
  const expected = [
    ['Black Forest Labs', 'FLUX 3.1 Image', '2026-12-03', 'image', 'flux-image-image', 'https://bfl.ai/blog/flux-3-1/'],
    ['Black Forest Labs', 'FLUX 3.1 Video', '2026-12-09', 'video', 'flux-video', 'https://bfl.ai/blog/flux-3-1-video'],
    ['AssemblyAI', 'AssemblyAI-TTS-1.1', '2026-12-09', 'voice', 'assemblyai-tts-voice', 'https://www.assemblyai.com/blog/introducing-assemblyai-tts-1-1'],
    ['Thinking Machines Lab', 'Inkling 2 Mini Base', '2026-12-11', 'multimodal', 'inkling', 'https://thinkingmachines.ai/model-card/inkling-2-mini-base/']
  ];
  const B = require('../assets/brand-data.js');
  for(const [vendor, model, date, type, family, source] of expected) {
    const rows = updates.additions.filter(r => r.vendor === vendor && r.model === model);
    assert.equal(rows.length, 1);
    const [row] = rows;
    assert.equal(row.date, date);
    assert.ok(D.types(row).includes(type));
    assert.equal(B.family(row).id, family);
    assert.ok(row.sources.includes(source));
    assert.equal(D.tags(row).includes('OW'), model === 'Inkling 2 Mini Base');
  }
});

test('Kakao omni and AssemblyAI speech backfill keep unique releases and API roles', () => {
 const B=require('../assets/brand-data.js');
 const rows=updates.additions.filter(r=>r.vendor==='AssemblyAI');
 assert.equal(rows.length,5);
 const tts=rows.find(r=>r.model==='AssemblyAI-TTS-1');
 assert.equal(tts.date,'2026-10-27');assert.match(tts.note,/10\/28/);
 assert.equal(B.family(tts).id,B.family(rows.find(r=>r.model==='AssemblyAI-TTS-1.1')).id);
 const stt=rows.filter(r=>r.model.startsWith('AssemblyAI-STT-'));
 assert.equal(stt.length,3);
 for(const r of stt){
   assert.equal(r.date,'2026-11-18');assert.ok(D.types(r).includes('voice'));
   assert.match(B.family(r).id,/^assemblyai-stt/);
   assert.ok(r.note.includes(r.model.toLowerCase().replace('3.7','3-7')));
 }
 const omni=updates.additions.find(r=>r.model==='Kanana-2-o-1.3b');
 assert.equal(omni.date,'2026-12-11');assert.ok(D.tags(omni).includes('OW'));
 assert.ok(D.types(omni).includes('multimodal'));assert.equal(B.family(omni).id,'kanana-omni');
});

test('DeepSeek Flash 1214 is a dated open-weight revision, not a new API alias', () => {
 const rows=updates.additions;
 const latest=rows.find(r=>r.model==='DeepSeek-V4.1-Flash-1214');
 const prev=rows.find(r=>r.model==='DeepSeek-V4.1-Flash-1017');
 assert.equal(latest.date,'2026-12-14');
 assert.equal(prev.date,'2026-10-17');
 assert.ok(D.tags(latest).includes('OW'));
 assert.match(latest.note,/deepseek-flash/);
 assert.equal(require('../assets/brand-data.js').family(latest).id,'deepseek-v');
 assert.ok(!rows.some(r=>r.model==='ChatGPT'));
});

test('December 18 Tencent additions retain official dates and distinct capabilities',()=>{
 const B=require("../assets/brand-data.js");
 const expected=[
   ['Hy3D 3.6','2026-11-30','3d','hy-3d'],
   ['Hy3D 3.6 flash','2026-12-15','3d','hy-3d'],
   ['Hy Image 3.5','2026-12-16','image','hy-image-image']
 ];
 for(const [model,date,capability,family] of expected){
  const rows=updates.additions.filter(r=>r.vendor==='Tencent'&&r.model===model);
  assert.equal(rows.length,1);
  const [row]=rows;
  assert.equal(row.date,date);
  assert.deepEqual(D.types(row),[capability]);
  assert.equal(B.family(row).id,family);
  assert.ok(row.sources.every(s=>new URL(s).protocol==='https:'));
 }
 const image=updates.additions.find(r=>r.model==='Hy Image 3.5');
 assert.match(image.note,/12\/17.*社群公告/);
 assert.match(image.note,/hy-image-v3\.5/);
});

test('December 19 batch uses vendor dates and separates Voice and 3D model families',()=>{
 const B=require('../assets/brand-data.js');
 for(const [name,date,type,family] of [
  ['GPT-Live-1.2','2026-12-18','voice','gpt-live'],
  ['GPT-Live-1.2 Quip','2026-12-18','voice','gpt-live'],
  ['Hy3D PolyGen 3.0','2026-11-27','3d','hy-3d'],
  ['Hy3D PolyGen Flash 3.0','2026-12-02','3d','hy-3d']
 ]){
   const rows=updates.additions.filter(x=>x.model===name);
   assert.equal(rows.length,1);
   const [row]=rows;
   assert.equal(row.date,date);
   assert.ok(D.types(row).includes(type));
   assert.ok(!D.types(row).includes('video'));
   assert.equal(B.family(row).id,family);
 }
});

test('December 20 entries preserve original dates, capabilities and series',()=>{
 const B=require('../assets/brand-data.js');
 for(const [model,date,type,family] of [
  ['Muse Image 2','2026-12-15','image','muse-image-image'],
  ['Muse Video 2','2026-12-15','video','muse-video-voice'],
  ['Mistral 5 Nano','2026-12-17','multimodal','mistral-5'],
  ['Mistral 5 Flash','2026-12-17','multimodal','mistral-5'],
  ['Gemini Helium','2026-12-18','multimodal','gemini']
 ]){
  const matches=updates.additions.filter(x=>x.model===model);
  assert.equal(matches.length,1);
  const [row]=matches;
  assert.equal(row.date,date);
  assert.ok(D.types(row).includes(type));
  assert.equal(B.family(row).id,family);
 }
 assert.ok(!updates.additions.some(x=>x.model==='Perplexity for Engineering'||x.model==='Skydive'));
});

test('creative coverage keeps mesh, video and world model types and Tripo month precision distinct', () => {
  const row = model => updates.additions.find(r => r.model === model);
  for (const model of ['Seed3D 3.0','Meshy 7.5','Meshy T3 Preview','Tripo P2.0','Tripo H3.5 Preview','Rodin Gen-2.5']) assert.ok(D.types(row(model)).includes('3d'), model);
  for (const model of ['Seedance 2.6','Seedance 2.6 Flash','Vidu S3 Avatar Pro','Vidu S3 Avatar Mini','Vidu S3 Editing Pro','Vidu S3 Editing Mini']) assert.ok(D.types(row(model)).includes('video'), model);
  assert.deepEqual(D.types(row('Seed-World 1.0 Preview')),['world']);
  assert.equal(D.parseDate(row('Tripo P2.0').date).precision,'month');
  assert.equal(D.parseDate(row('Tripo H3.5 Preview').date).precision,'month');
  assert.ok(!row('Seedance 3.0') && !row('Vidu S3 Game') && !row('Meshy 7.5 Add Low-Poly'));
});

test('December 22 uses original launch dates and separates Voyager from GPT-Ada',()=>{
 const r=Object.fromEntries(updates.additions.map(x=>[x.model,x]));
 for(const n of ['Claude Opus 5.6','Claude Sonnet 5.6','GPT-Ada']) assert.equal(r[n].date,'2026-12-21');
 assert.match(r['GPT-Ada'].note,/企業預覽/);
 assert.equal(r['OpenAI Voyager'],undefined);
 assert.equal(r['Suno v6-mini'].date,'2026-09-09');
 assert.equal(r['Suno v6.1-wild'].date,'2026-12-14');
 assert.equal(r['Stable Audio 3.0 Small SFX'].date,'2026-05-20');
 assert.deepEqual(D.types(r['ElevenLabs SFX v3']),['sfx']);
 assert.equal(r['ElevenLabs SFX v3'].date,'2026-10-29');
});

test('Kimi Flash and Eleven v4 retain model dates, capability and release scope',()=>{
 const map=Object.fromEntries(updates.additions.map(r=>[r.model,r]));
 const kimi=map['Kimi K3.2 Flash'];assert.equal(kimi.date,'2026-12-22');assert.match(kimi.note,/12\/21/);assert.match(kimi.note,/後續計畫/);assert.match(kimi.note,/12\/25 OpenRouter 已上架/);assert.ok(!D.types(kimi).includes('video'));assert.ok(D.types(kimi).includes('multimodal'));
 for(const name of ['Eleven v4','Eleven v4 Turbo']){assert.equal(map[name].date,'2026-09-28');assert.deepEqual(D.types(map[name]),['voice']);}
 assert.ok(!map['Claude 3D Builds']);
});

test('December 24 local agent models preserve dates, original publishers and weights formats',()=>{
 const records=updates.additions;
 const expected=[
 ['Muse Glimmer 30B','2026-08-10','Apache 2.0'],
 ['Muse Glimmer 1.5 30B','2026-12-18','Apache 2.0'],
 ['Nemotron-Labs Cascade-3-30B-A3B','2026-12-18','OpenMDW 1.1'],
 ['Nemotron-Labs Dory2.0-4B','2026-12-22','OpenMDW 1.1'],
 ['INTELLECT-4','2026-12-18','MIT']
 ];
 for(const [name,date,license] of expected){
  const found=records.filter(r=>r.model===name);
  assert.equal(found.length,1,name);
  assert.equal(found[0].date,date);
  assert.ok(found[0].note.includes(license));
  assert.ok(found[0].tags.includes('OW'));
  assert.ok(found[0].sources.every(s=>s.startsWith('https://')));
 }
 assert.equal(records.filter(r=>r.model.includes('Dory2.0')).length,1);
});

test('December 25 specialist backfill uses original dates and distinct deployment states',()=>{
 const embedding=updates.additions.find(r=>r.model==='EmbeddingGemma for Biomedicine');
 const voice=updates.additions.find(r=>r.model==='Muse Realtime Voice');
 const granite=updates.additions.find(r=>r.model==='Granite Switch 4.2 8B Preview');
 for(const r of [embedding,voice,granite]){
  assert.equal(r.date,'2026-12-17');
  assert.equal(updates.additions.filter(x=>D.key(x)===D.key(r)).length,1);
  assert.ok(r.sources.every(s=>new URL(s).protocol==='https:'));
 }
 assert.deepEqual(D.types(embedding),['multimodal','embedding']);
 assert.ok(D.tags(embedding).includes('OW')); assert.match(embedding.note,/Health AI Developer Foundations/);
 assert.deepEqual(D.types(voice),['voice']);assert.ok(!D.tags(voice).includes('OW'));assert.match(voice.note,/API 發布/);
 assert.deepEqual(D.types(granite),['decision','reasoning']);assert.match(granite.note,/Apache 2.0.*預覽 checkpoint/);
});

test('December 26 official model additions preserve dates, access boundaries and named families',()=>{
 const D=require('../assets/data.js'), B=require('../assets/brand-data.js');
 const hy=updates.additions.filter(r=>r.vendor==='Tencent'&&r.model==='Hy4.1 flash');
 assert.equal(hy.length,1);assert.equal(hy[0].date,'2026-12-24');
 assert.ok(D.tags(hy[0]).includes('OW'));assert.ok(D.types(hy[0]).includes('multimodal'));
 assert.equal(B.family(hy[0]).id,'tencent-hy');
 assert.match(hy[0].note,/INT4 量化權重/);assert.ok(hy[0].sources.includes('https://huggingface.co/tencent/Hy4.1-flash'));
 assert.equal(updates.additions.filter(r=>/Hy4\.1 flash-INT4/i.test(r.model)).length,0);
 const act=updates.additions.filter(r=>r.vendor==='Actively AI'&&r.model==='ACT-1');
 assert.equal(act.length,1);assert.equal(act[0].date,'2026-12-22');
 assert.equal(B.family(act[0]).id,'act');assert.match(act[0].note,/不視為 API 已全面可用/);
 assert.ok(act[0].sources.includes('https://research.actively.ai/act-1'));
 assert.equal(updates.additions.filter(r=>r.model==='Muse Network').length,0);
});

test('December 27 additions and weight correction keep original dates, types and provenance',()=>{
 const ling=updates.additions.filter(r=>r.vendor==='InclusionAI'&&r.model==='Ling-3.3-flash');
 assert.equal(ling.length,1);assert.equal(ling[0].date,'2026-12-26');
 assert.ok(D.tags(ling[0]).includes('OW'));assert.ok(D.types(ling[0]).includes('multimodal'));
 assert.match(ling[0].note,/MIT FP8/);assert.ok(ling[0].sources.includes('https://huggingface.co/inclusionAI/Ling-3.3-flash'));
 assert.ok(!D.types(ling[0]).includes('video'));
 const old=updates.additions.filter(r=>r.vendor==='InclusionAI'&&r.model==='Ling-3.2-flash');
 assert.equal(old.length,1);assert.equal(old[0].date,'2026-11-05');assert.ok(D.tags(old[0]).includes('OW'));
 const robot=updates.additions.filter(r=>r.vendor==='Light Origins'&&r.model==='LightManip-0');
 assert.equal(robot.length,1);assert.equal(robot[0].date,'2026-12-24');
 assert.ok(!D.tags(robot[0]).includes('OW'));assert.match(robot[0].note,/早期測試/);
 assert.equal(require('../assets/brand-data.js').family(robot[0]).id,'lightmanip');
 assert.equal(require('../assets/brand-data.js').family(ling[0]).id,'ant-ling');
});


test('December 28 music, compact vision and world-model records preserve release scope',()=>{
 const B=require('../assets/brand-data.js');
 for(const [name,date,types,id] of [
 ['HappyShrimp 2.0','2026-12-25',['music'],'happyshrimp'],
 ['VisionPsy2-850M','2026-12-03',['multimodal','general'],'visionpsy'],
 ['VisionPsy2-490M','2026-12-03',['multimodal','general'],'visionpsy'],
 ['Hy World 3','2026-12-21',['world','multimodal','3d'],'hy-world']]){
  const matches=updates.additions.filter(r=>r.model===name);
  assert.equal(matches.length,1);const r=matches[0];assert.equal(r.date,date);
  assert.deepEqual(D.types(r),types);assert.equal(B.family(r).id,id);
  assert.ok(r.sources.every(s=>new URL(s).protocol==='https:'));
  assert.equal(D.tags(r).includes('OW'),name.startsWith('VisionPsy2'));
 }
 assert.match(updates.additions.find(r=>r.model==='Hy World 3').note,/研究里程碑/);
 assert.match(updates.additions.find(r=>r.model==='HappyShrimp 2.0').note,/北京區域/);
 });

test('December 29 new models and access corrections retain release identity and provenance',()=>{
 const B=require('../assets/brand-data.js');
 const row=name=>updates.additions.find(r=>r.model===name);
 for(const [name,date,family,open] of [
  ['HappyOyster 1.5 Adventure','2026-12-22','happyoyster',false],
  ['DT-OCR-1.0','2026-12-21','dt-ocr',true],
  ['Lento 1.0','2026-12-23','lento',true]]){
   assert.equal(updates.additions.filter(r=>r.model===name).length,1);
   const r=row(name);assert.equal(r.date,date);assert.equal(B.family(r).id,family);
   assert.equal(D.tags(r).includes('OW'),open);
   assert.ok(r.sources.length>=2 && r.sources.every(s=>new URL(s).protocol==='https:'));
 }
 assert.deepEqual(D.types(row('HappyOyster 1.5 Adventure')),['world','multimodal']);
 assert.match(row('DT-OCR-1.0').note,/12\/28.*公開權重/);
 assert.match(row('Lento 1.0').note,/12\/11/);
 assert.match(row('VisionPsy2-490M').note,/非拉丁多語言用途建議選 850M/);
 assert.match(row('GLM-5.4').note,/12\/23.*開放權重.*非 MIT/);
 assert.match(row('MAGI-2').note,/482B.*非商用.*書面授權/);
 assert.equal(row('MAGI-2').date,'2026-11-24');
 assert.equal(row('Duo-1.2').date,'2026-11-13');
 assert.match(row('Duo-1.2').note,/12\/28.*MiniMax H3 Community License/);
 assert.ok(!updates.additions.some(r=>/GLM-5\.4-BF16|Duo-1\.2-distill/.test(r.model)));
});

test('December 30 preserves dates and separates speech, video and API follow-ups',()=>{
 const B=require('../assets/brand-data.js');
 for(const [name,date,type,family] of [['ZONOS3-Mini','2026-11-09','voice','zonos3'],['ZONOS3-Small','2026-12-22','voice','zonos3'],['Firegoat 1.0','2026-12-23','video','firegoat'],['Firegoat 1.0 Turbo','2026-12-23','video','firegoat']]){
  const matches=updates.additions.filter(r=>r.model===name);
  assert.equal(matches.length,1);const row=matches[0];
  assert.equal(row.date,date);assert.ok(D.types(row).includes(type));assert.equal(B.family(row).id,family);
  assert.ok(row.sources.every(s=>s.startsWith('https://')));
 }
 const kimi=updates.additions.find(r=>r.model==='Kimi K3.2 Flash');
 assert.equal(kimi.date,'2026-12-22');assert.match(kimi.note,/12\/29 原廠價格指南.*開放平台/);assert.match(kimi.note,/未核實首個 API 上線時刻與開放權重/);
 const ideogram=updates.additions.find(r=>r.model==='Ideogram 4.6');
 assert.equal(ideogram.date,'2026-11-19');assert.match(ideogram.note,/Layerize.*不重複計數/);
 assert.ok(!updates.additions.some(r=>r.model.includes('Codex Cloud')));
});

test('12/31 additions preserve release milestones, hosted scopes and open weights',()=>{
 const rows=updates.additions;
 const expected=[
  ['OpenBMB','MiniCPM-o 5.5','2026-12-23','voice',true,'minicpm-o'],
  ['Sand.ai','MAGI-2.5','2026-12-28','video',false,'magi'],
  ['Alibaba','Qwen-Image-3.5','2026-12-30','image',false,'qwen-image'],
  ...['ASR','ASR-Streaming','TTS','Live'].map(v=>['Alibaba','Qwen-Audio-4-'+v,'2026-12-30','voice',false,'qwen-audio'])
 ];
 const B=require('../assets/brand-data.js');
 for (const [vendor,model,date,type,open,family] of expected) {
  const row=rows.find(r=>r.vendor===vendor && r.model===model);
  assert.ok(row,model);assert.equal(row.date,date);assert.ok(D.types(row).includes(type));assert.equal(row.tags.split('/').includes('OW'),open);assert.equal(B.family(row).id,family);
  assert.ok(row.sources.every(s=>new URL(s).protocol==='https:'));
 }
 assert.match(rows.find(r=>r.model==='MiniCPM-o 5.5').note,/12\/23.*12\/29.*Apache 2\.0/);
 assert.match(rows.find(r=>r.model==='Qwen-Image-3.5').note,/RGBA/);
 assert.ok(!rows.some(r=>r.model==='CPM-o Desktop'));
});

test('January 1 model additions preserve dates, access conditions and family identities',()=>{
 const B=require('../assets/brand-data.js');
 const rows=updates.additions;
 const row=name=>rows.find(r=>r.model===name);
 for(const [name,date,lane] of [
  ['River-1-Base','2026-12-31','river-base'],
  ['Agnes 3.1 Flash','2026-12-31','agnes'],
  ['Agnes 3.1 Pro','2026-12-31','agnes'],
  ['Xing4.1-Flash','2026-12-30','xing'],
  ['LLaDA3.0-Air-Preview','2026-12-30','llada'],
  ['LLaDA3.0-Live','2026-12-28','llada-live-voice']
 ]){
  const r=row(name);assert.equal(rows.filter(x=>x.model===name).length,1);
  assert.equal(r.date,date);assert.ok(D.tags(r).includes('OW'));assert.equal(B.family(r).id,lane);
  assert.ok(r.sources.length>=2 && r.sources.every(s=>new URL(s).protocol==='https:'));
 }
 assert.match(row('Agnes 3.1 Flash').note,/Apache 2\.0/);
 assert.match(row('Agnes 3.1 Pro').note,/Qwen Community License/);
 assert.ok(D.types(row('LLaDA3.0-Live')).includes('voice'));
 assert.equal(row('Seed-World 1.0 Preview').date,'2026-12-16');
 assert.match(row('Seed-World 1.0 Preview').note,/12\/29.*受邀企業/);
 assert.match(row('Qwen-Image-3.5').note,/consistent_edit.*force_rgba.*互斥/);
 assert.ok(!rows.some(r=>r.model.includes('Knowledge Work')));
});

test('January 2 adds two Neo base models and a distinct restricted Cyber model',()=>{
 const B=require('../assets/brand-data.js');
 for(const [name,params] of [['Neo-Flash-Base','426B'],['Neo-Lite-Base','206B']]){
  const row=updates.additions.find(r=>r.model===name);
  assert.equal(row.vendor,'Arcee AI');assert.equal(row.date,'2027-01-01');
  assert.equal(B.family(row).id,'arcee-neo');assert.ok(row.tags.includes('OW'));
  assert.ok(row.note.includes(params));assert.match(row.note,/OpenMDW-1\.1/);
  assert.equal(row.sources.length,3);
 }
 const cyber=updates.additions.find(r=>r.model==='GPT-6.2 Cyber');
 assert.equal(cyber.date,'2026-12-21');assert.deepEqual(D.types(cyber),['cyber']);
 assert.equal(B.family(cyber).id,'gpt-cyber');assert.match(cyber.note,/Daybreak Red.*非一般 Pro/);
 assert.equal(updates.additions.filter(r=>r.model==='GPT-6 Cyber').length,1);
});
