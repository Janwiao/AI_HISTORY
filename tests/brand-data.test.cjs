const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const D = require('../assets/data.js');
const B = require('../assets/brand-data.js');
const updates = require('../data/updates.json');

// The archived snapshot has simple text-only SVG labels. Keep this fixture
// reader dependency-free; the application uses DOMParser for the actual file.
function baseline() {
  const html = fs.readFileSync(path.join(__dirname, '../archive/2026-10-01-base.html'), 'utf8');
  const decode = text => text.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  const out = [];
  let vendor;
  for (const match of html.matchAll(/<text\b[^>]*class="vendor"[^>]*>([^<]*)<\/text>|<a\b[^>]*>([\s\S]*?)<\/a>/g)) {
    if (match[1] !== undefined) { vendor = decode(match[1]).trim(); continue; }
    const read = type => new RegExp(`<text\\b[^>]*class="${type}"[^>]*>([^<]*)<\\/text>`).exec(match[2]);
    const model = read('model'), date = read('date'), tags = read('tag');
    if (vendor && model && date) out.push({ vendor, model: decode(model[1]).trim(), date: date[1].trim(), tags: tags ? tags[1].trim() : '', category: '歷史節點' });
  }
  return out;
}
const records = D.merge(baseline(), updates.additions).rows;
const classify = (vendor, model, extra = {}) => B.family({ vendor, model, ...extra });
test('Mistral dated revision keeps its family while EmbeddingGemma has a specialized lane',()=>{
 for(const model of ['Mistral Large 4','Mistral Large 4 (October 29)'])assert.equal(classify('Mistral AI',model).id,'mistral');
 const row=updates.additions.find(r=>r.model==='EmbeddingGemma 2');
 assert.equal(B.family(row).id,'embedding-gemma');
 assert.notEqual(B.family(row).id,classify('Google','Gemma 3').id);
 assert.equal(classify('Mistral AI','Mistral Large 4 + product').id,'other');
});
test('new model brands have conservative named lanes and Kimi retains its existing family',()=>{
 for(const [vendor,model,id] of [['Kakao','Kanana-2-v-decide','kanana-decide'],['SenseTime','SenseNova 6.8 Flash','sensenova'],['Thinking Machines Lab','Inkling 2 Small','inkling'],['Thinking Machines Lab','Inkling 2 Mini','inkling'],['Tencent','WeMM-Video-35B-A3B','wemm-video'],['Tencent','WeVisForensics','wevis-forensics'],['Meituan','LongCat-Video-Avatar 1.6','longcat-avatar'],['Moonshot AI','Kimi K3.1 Pro','kimi']]){
  assert.equal(classify(vendor,model).id,id);
 }
 assert.equal(classify('Kakao','Unknown').id,'other');
});

test('UMD exposes the same small API in a browser without dependencies', () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../assets/brand-data.js'), 'utf8'), context);
  assert.equal(typeof context.window.BrandEvolutionData.family, 'function');
  assert.equal(typeof context.window.BrandEvolutionData.group, 'function');
  assert.equal(context.window.BrandEvolutionData.family({ vendor: 'OpenAI', model: 'GPT-4' }).id, 'gpt');
});

test('all 587 merged nodes are retained exactly once with no product injection', () => {
  assert.equal(baseline().length, 208);
  assert.equal(records.length, 587);
  assert.equal(new Set(records.map(D.key)).size, 587);
  const all = [];
  for (const vendor of new Set(records.map(row => row.vendor))) {
    const lanes = B.group(records, vendor);
    assert.ok(lanes.length > 0, vendor);
    assert.equal(new Set(lanes.map(lane => lane.id)).size, lanes.length, vendor);
    assert.ok(lanes.every(lane => lane.rows.length > 0), vendor);
    all.push(...lanes.flatMap(lane => lane.rows));
  }
  assert.equal(all.length, records.length);
  assert.equal(new Set(all).size, records.length);
  assert.deepEqual(all.map(D.key).sort(), records.map(D.key).sort());
  assert.ok(all.every(row => records.includes(row)));
  assert.ok(!all.some(row => /^(dots?|ChatGPT|Codex CLI|Agents? & Tools)$/i.test(row.model)));
});

test('OpenAI GPT, each o-series, Codex, Live, and named GPT branches stay separate', () => {
  const expected = {
    'GPT-4': 'gpt', 'GPT-4o': 'gpt', 'GPT-4.1 mini': 'gpt', 'GPT-5.3 Instant': 'gpt',
    'o1': 'o1', 'o1-preview': 'o1', 'o1-mini': 'o1', 'o3': 'o3', 'o3-mini': 'o3', 'o4-mini': 'o4',
    'GPT-5-Codex': 'codex', 'GPT-5.1-Codex-Max': 'codex', 'GPT-5.3-Codex': 'codex',
    'GPT-Live-1': 'gpt-live', 'GPT-5.6 Sol Preview': 'gpt-sol', 'GPT-5.6 Sol': 'gpt-sol',
    'GPT-6 Sol': 'gpt-sol', 'GPT-6.1 Sol': 'gpt-sol', 'GPT-5.6 Luna': 'gpt-luna',
    'GPT-6 Luna': 'gpt-luna', 'GPT-5.6 Terra': 'gpt-terra', 'GPT-6 Astra': 'gpt-astra'
  };
  for (const [model, id] of Object.entries(expected)) assert.equal(classify('OpenAI', model).id, id, model);
  assert.equal(classify('OpenAI', 'GPT-5', { tags: 'R/A/MM', category: '通用／程式／Agent' }).id, 'gpt');
  assert.equal(classify('OpenAI', 'GPT-Live-1', { category: '即時語音／全雙工' }).id, 'gpt-live');
});

test('explicit image, voice, embedding, and translation names keep their own lanes', () => {
  const examples = [
    ['Alibaba', 'Qwen-Image-2.1', 'qwen-image'],
    ['Alibaba', 'Qwen3.8-LiveTranslate', 'qwen-translation'],
    ['Alibaba', 'Qwen3.8-Omni-Flash', 'qwen-omni'],
    ['Google', 'Gemini 3.8 Flash TTS', 'gemini-tts'],
    ['Google', 'Gemini 3.8 Flash-Lite TTS', 'gemini-tts'],
    ['Google', 'Gemini 3.8 Live with Live Avatar', 'gemini-live'],
    ['Cohere', 'Command A Translate', 'cohere-translation'],
    ['Cohere', 'North Small Translate 1.0', 'cohere-translation'],
    ['Cohere', 'Embed 5 Pro', 'cohere-embedding'],
    ['Cohere', 'Embed 5 Fast', 'cohere-embedding']
  ];
  for (const [vendor, model, id] of examples) assert.equal(classify(vendor, model).id, id, model);
  // An explicitly named translation branch wins over its voice category.
  assert.equal(classify('Alibaba', 'Qwen3.8-LiveTranslate', { category: '即時翻譯／語音' }).id, 'qwen-translation');
  assert.equal(classify('OpenAI', 'GPT-4o', { category: '語音' }).id, 'gpt-voice');
  assert.equal(classify('Google', 'Gemini 3.8 Flash', { category: '影像生成' }).id, 'gemini-image');
});

test('unknown names and vendors use a retained fallback without cross-vendor guessing', () => {
  for (const row of [
    { vendor: 'Unknown', model: 'GPT-4', category: '語音' },
    { vendor: 'OpenAI', model: 'Mystery', category: '影像生成' },
    { vendor: 'Anthropic', model: 'GPT-4' },
    { vendor: 'OpenAI partner', model: 'GPT-4' },
    { vendor: 'constructor', model: 'GPT-4' },
    { vendor: 'OpenAI', model: 'ChatGPT' },
    { vendor: 'OpenAI', model: 'Codex CLI' },
    { vendor: 'OpenAI', model: 'dots' },
    { vendor: 'OpenAI', model: 'GPT-4 + unrelated product' },
    {}
  ]) assert.deepEqual(B.family(row), { id: 'other', label: '其他／未分類' });
  const row = { vendor: 'OpenAI', model: 'Mystery', time: 123 };
  assert.strictEqual(B.group([row], 'OpenAI')[0].rows[0], row);
  assert.deepEqual(B.group([row], 'Missing'), []);
  assert.deepEqual(B.group([], 'OpenAI'), []);
});

test('group does not mutate rows, preserves month precision, and sorts ties stably', () => {
  const time = Date.UTC(2026, 4, 1);
  const a = Object.freeze({ vendor: 'OpenAI', model: 'GPT-4', time, date: '2026-05', precision: 'month', mark: 'first' });
  const b = Object.freeze({ vendor: 'OpenAI', model: 'GPT-4', time, date: '2026-05-01', precision: 'day', mark: 'second' });
  const z = Object.freeze({ vendor: 'OpenAI', model: 'GPT-5', time, date: '2026-05-01', precision: 'day' });
  const early = Object.freeze({ vendor: 'OpenAI', model: 'GPT-5.5', time: time - 1 });
  const input = Object.freeze([z, a, early, b]);
  const grouped = B.group(input, 'OpenAI');
  assert.deepEqual(grouped[0].rows, [early, a, b, z]);
  assert.deepEqual(input, [z, a, early, b]);
  assert.equal(grouped[0].rows[1].precision, 'month');
  assert.equal(grouped[0].rows[1].date, '2026-05');
  assert.notStrictEqual(grouped[0].rows, input);
  grouped[0].rows.pop();
  assert.equal(input.length, 4);
});

test('every archived and updated model has an explicit name-based grouping', () => {
  assert.deepEqual(records.filter(row => B.family(row).id === 'other').map(D.key), []);
  for (const vendor of new Set(records.map(row => row.vendor))) {
    for (const lane of B.group(records, vendor)) {
      assert.deepEqual(lane.rows, lane.rows.slice().sort((a, b) => a.time - b.time || a.model.localeCompare(b.model)));
    }
  }
});

test('October additions use explicit lanes without claiming genetic ancestry',()=>{
  const expected=[['OpenAI','GPT-6.1 Terra','gpt-terra'],['Anthropic','Claude Haiku 5.5','claude-haiku'],['DeepSeek','DeepSeek-V4.1-Flash-1017','deepseek-v'],['xAI','Grok Voice 3.0','grok-voice'],['Cohere','Rerank 5 Pro','cohere-rerank'],['Cohere','Rerank 5 Fast','cohere-rerank'],['Z.ai / Zhipu','GLM-Legal','glm-legal']];
  for(const [vendor,model,id] of expected) assert.equal(classify(vendor,model).id,id);
});




test('November 9 brands have conservative independent name lanes',()=>{
 for(const [vendor,model,id] of [['Nous Research','Arete-27B','arete'],['humans&','Ampersand v0.1','ampersand'],['Ricursive Intelligence','Ripple-65B Preview','ripple']]){
  const row=updates.additions.find(r=>r.model===model);assert.equal(row.vendor,vendor);
  assert.equal(B.family(row).id,id);
 }
});

test('Fable and Mythos 5.2 retain separate existing named family lanes',()=>{
 assert.equal(classify('Anthropic','Claude Fable 5.2').id,'claude-fable');
 assert.equal(classify('Anthropic','Claude Mythos 5.2').id,'claude-mythos');
});

test('Ember and Seedream have conservative family lanes, not Llama or Seed',()=>{
 assert.equal(classify('Meta','Muse Ember 1.0').id,'muse-ember');
 assert.equal(classify('Meta','Llama 4').id,'llama');
 assert.equal(classify('ByteDance','Seedream 5.5').id,'seedream');
 assert.equal(classify('ByteDance','Seed2.1').id,'seed');
 assert.equal(classify('Meta','Muse unknown').id,'other');
});

test('Qwen preview retains Qwen family while Decision and Scribe have distinct specialized lanes',()=>{
 for(const [name,id] of [['Qwen4-Max-Preview','qwen'],['Gemini Decision 1','gemini-decision'],['Scribe v3','scribe'],['Scribe v3 Live','scribe']]){
  const row=updates.additions.find(r=>r.model===name);assert.equal(B.family(row).id,id);
 }
 assert.equal(new Set(records.map(r=>r.vendor)).size,68);
 assert.deepEqual(B.group(records,'ElevenLabs').map(l=>l.rows.length).sort(),[1,2,2]);
});

test('Huawei and Perplexity new models have scoped name lanes and original event dates',()=>{
 for(const [vendor,model,id,date] of [['Huawei','openPangu-2.1-Pro','openpangu','2026-11-15'],['Perplexity','Decider v1.3','pplx-decider','2026-11-12'],['Perplexity','Decider Flash v1.3','pplx-decider','2026-11-12']]){
  const row=updates.additions.find(r=>r.vendor===vendor&&r.model===model);
  assert.equal(row.date,date);assert.equal(B.family(row).id,id);assert.ok(row.sources.length>=2);
 }
});

test('MAGI versions share a video lane while hosted and open weights remain distinct',()=>{
 const magi=B.group(records,'Sand.ai');
 assert.equal(magi.length,1);assert.equal(magi[0].rows.length,3);
 for(const [model,date,open] of [['MAGI-2 Preview','2026-08-05',true],['MAGI-2','2026-11-24',true],['MAGI-2.5','2026-12-28',false]]){
  const row=records.find(r=>r.model===model);
  assert.equal(row.date,date);assert.equal(B.family(row).id,'magi');
  assert.ok(D.types(row).includes('video'));assert.equal(row.tags.split('/').includes('OW'),open);
 }
 const bonsai=records.find(r=>r.model==='Ternary Bonsai 2.5 27B');
 assert.equal(bonsai.date,'2026-11-24');assert.equal(B.family(bonsai).id,'ternary-bonsai');
 assert.ok(D.types(bonsai).includes('coding'));assert.match(bonsai.note,/Apache 2\.0/);
});


test('new specialist models use distinct named brand lanes',()=>{
 for (const [vendor,model,id] of [
  ['IBM','Granite Docling V2 500M','granite-docling'],
  ['IBM','Granite Vision 5.0 4B','granite-vision'],
  ['IBM','Granite Embedding 748M Vision R2','granite-embedding-vision'],
  ['Mistral AI','Mistral Multimodal Embed (Clipstral)','clipstral'],
  ['Ai2','Olmicro 2.7B Base','olmicro']
 ]){
  const row=records.find(r=>r.vendor===vendor&&r.model===model);
  assert.ok(row);
  assert.equal(B.family(row).id,id);
 }
});

test('bulk backfill puts distinct releases and specialist sizes into the expected lanes',()=>{
  const checks=[
    ['Alibaba','Qwen3-Embedding-0.6B','qwen-embedding','embedding'],
    ['Alibaba','Qwen3-Reranker-8B','qwen-rerank','rerank'],
    ['Alibaba','Qwen3-Coder-480B-A35B-Instruct','qwen-coder','coding'],
    ['Google','TranslateGemma 12B','translate-gemma','translation'],
    ['Google','Gemma 3n E2B','gemma','multimodal'],
    ['Meta','Llama 3.2 90B Vision','llama','multimodal'],
    ['DeepSeek','DeepSeek-R1-Distill-Qwen-1.5B','deepseek-r','reasoning'],
    ['Mistral AI','Ministral 3 8B','ministral','multimodal'],
    ['Microsoft','Phi-4-mini-reasoning','phi','reasoning']
  ];
  for(const [vendor,model,id,type] of checks){
    const [row]=records.filter(r=>r.vendor===vendor && r.model===model);
    assert.ok(row,model);assert.equal(B.family(row).id,id,model);
    assert.ok(D.types(row).includes(type),model);
    assert.equal(row.sources.length,2,model);
  }
});

test('specialist backfill keeps code generation, image inputs, and transcription distinct',()=>{
  const checks=[
    ['Qwen2.5-Coder-7B','qwen-coder','coding','2024-09-19'],
    ['Qwen2.5-VL-32B','qwen-vl','multimodal','2025-03-24'],
    ['Qwen3-VL-30B-A3B-Thinking','qwen-vl','reasoning','2025-10-04'],
    ['Devstral 2','devstral','coding','2025-12-09'],
    ['Pixtral 12B','pixtral','multimodal','2024-09-11'],
    ['Codestral Embed','codestral-embed','embedding','2025-05-28'],
    ['Voxtral Realtime','voxtral','voice','2026-02-04']
  ];
  for(const [model,lane,type,date] of checks){
    const found=records.filter(x=>x.model===model);
    assert.equal(found.length,1,model);
    const [row]=found;
    assert.equal(row.date,date);assert.equal(B.family(row).id,lane);
    assert.ok(D.types(row).includes(type));assert.ok(row.sources.every(x=>new URL(x).protocol==='https:'));
  }
  const get=model=>records.find(x=>x.model===model);
  assert.ok(!D.tags(get('Voxtral Mini Transcribe V2')).includes('OW'));
  assert.ok(D.tags(get('Voxtral Realtime')).includes('OW'));
  assert.ok(!D.types(get('Pixtral Large')).includes('image'));
  assert.match(get('Voxtral TTS').note,/CC BY-NC/);
});

test('PixVerse V7 and Clef 2 retain primary dates, source URLs and distinct model lanes', () => {
  for (const [model,date,lane,type,source] of [
    ['PixVerse V7','2026-12-15','pixverse-video','video','https://pixverse.ai/en/blog/pixverse-unveils-v7'],
    ['Clef 2','2026-12-11','clef-decision','decision','https://developers.cloudflare.com/changelog/post/2026-12-11-clef-2-workers-ai/']
  ]) {
    const matches=records.filter(r=>r.model===model);
    assert.equal(matches.length,1,model);
    const [row]=matches;
    assert.equal(row.date,date);
    assert.equal(row.sources[0],source);
    assert.equal(B.family(row).id,lane);
    assert.ok(D.types(row).includes(type));
    assert.ok(!D.types(row).includes('general'));
  }
});

test('December 17 catalog preserves release, rollout and deprecation distinctions', () => {
  const get = name => {
    const rows = records.filter(row => row.model === name);
    assert.equal(rows.length, 1, name);
    return rows[0];
  };
  for (const [name,date,lane,type] of [
    ['Gemini Live 1','2026-12-16','gemini-live','voice'],
    ['Gemini Live Duplex 1','2026-12-16','gemini-live','voice'],
    ['Gemini Decision 2','2026-12-15','gemini-decision','decision'],
    ['Lyria 4','2026-12-15','lyria','music'],
    ['Nemotron 3.5 Decision 8B','2026-12-15','nemotron-decision','decision']
  ]) {
    const row=get(name);
    assert.equal(row.date,date);
    assert.equal(B.family(row).id,lane);
    assert.ok(D.matches(row,{type}));
    assert.ok(!D.types(row).includes('general'));
  }
  assert.match(get('Gemini Live Duplex 1').note,/v1beta/);
  assert.match(get('Lyria 4').note,/付費層/);
  assert.match(get('Nemotron 3.5 Decision 8B').note,/OpenMDW 1\.1/);
  assert.equal(get('Gemini 4 Argon').date,'2026-09-30');
  assert.match(get('Gemini 4 Argon').note,/12\/15 已從 AI Studio/);
});

test('Kling entries preserve launch dates and separate video, Omni, Flash and images',()=>{
 const rows=records.filter(r=>r.vendor==='Kling AI');
 assert.equal(rows.length,7);
 for(const [name,date,type,id] of [
  ['Kling Video 3.0','2026-02-05','video','kling-video'],
  ['Kling Video 3.0 Omni','2026-02-05','video','kling-video-omni'],
  ['Kling Image 3.0','2026-02-05','image','kling-image'],
  ['Kling 4.0 Flash','2026-09-28','video','kling-video-flash'],
  ['Kling 4.0','2026-10-15','video','kling-video'],
  ['Kling Image 4.0','2026-11-17','image','kling-image'],
  ['Kling 4.5 Preview','2026-12-14','video','kling-video']
 ]){
  const row=rows.find(r=>r.model===name);
  assert.equal(row.date,date);
  assert.ok(D.types(row).includes(type));
  assert.ok(!D.types(row).includes(type==='video'?'image':'video'));
  assert.equal(B.family(row).id,id);
  assert.ok(row.sources.every(s=>/^https:\/\/(kling\.ai|ir\.kuaishou\.com)\//.test(s)));
  assert.ok(D.matches(row,{query:'可靈'}));
 }
});

test('Eleven v4 standard and Turbo share the TTS lane, separate from effects and transcription',()=>{
 assert.equal(classify('ElevenLabs','Eleven v4').id,'eleven-tts');
 assert.equal(classify('ElevenLabs','Eleven v4 Turbo').id,'eleven-tts');
 assert.equal(classify('ElevenLabs','ElevenLabs SFX v3').id,'eleven-sfx');
 assert.equal(classify('Moonshot AI','Kimi K3.2 Flash').id,'kimi');
});

test('Glimmer, Cascade, Dory and INTELLECT use explicit family lanes',()=>{
 for (const [vendor,name,family] of [
 ['Meta','Muse Glimmer 30B','muse-glimmer'],
 ['Meta','Muse Glimmer 1.5 30B','muse-glimmer'],
 ['NVIDIA','Nemotron-Labs Cascade-3-30B-A3B','nemotron-labs-cascade'],
 ['NVIDIA','Nemotron-Labs Dory2.0-4B','nemotron-labs-dory'],
 ['Prime Intellect','INTELLECT-4','intellect']
 ]) {
  const row=records.find(r=>r.vendor===vendor&&r.model===name);
  assert.ok(row);assert.equal(B.family(row).id,family);
 }
});

test('December 25 specialist models stay on named family lanes',()=>{
 for(const [name,id] of [['EmbeddingGemma for Biomedicine','embedding-gemma'],['Muse Realtime Voice','muse-realtime-voice'],['Granite Switch 4.2 8B Preview','granite-switch']]){
  const row=updates.additions.find(r=>r.model===name);
  assert.equal(B.family(row).id,id);
 }
});
