const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const {JSDOM} = require('jsdom');
const read = path => fs.readFileSync(path,'utf8');
const html = read('github.html');
const script = read('assets/github-trends.js');
const base = {day:'2026-12-09',recent_since:'2026-11-09',history:{},
  repos:[
    {id:1,name:'example/alpha',description:'<img onerror=evil>',stars:100,created:'2026-10-01',topics:['llm']},
    {id:2,name:'example/beta',description:'agent',stars:80,created:'2026-12-01',topics:['coding-agent']},
    {id:3,name:'example/new',description:'agent',stars:200,created:'2026-12-01',topics:['coding-agent']},
    {id:4,name:'https://invalid',description:'bad link',stars:2000,created:'2026-12-01',topics:[]}
  ]};
async function mount(data, ok=true){
  const d = new JSDOM(html,{runScripts:'outside-only',url:'https://example.test/github.html'});
  d.window.fetch=async()=>({ok,json:async()=>data});
  d.window.eval(script);
  await new Promise(resolve=>setImmediate(resolve));
  return d;
}
const names=d=>[...d.window.document.querySelectorAll('#repo-list a')].map(a=>a.textContent);
function change(d,id,value){
  const e=d.window.document.getElementById(id);
  e.value=value;
  e.dispatchEvent(new d.window.Event('input'));
}
test('GitHub totals, search and 30-day filter render safely',async()=>{
  const d=await mount(base);
  assert.deepEqual(names(d),['example/new','example/alpha','example/beta']);
  assert.equal(d.window.document.querySelector('#repo-list img'),null);
  change(d,'repo-sort','new');
  assert.deepEqual(names(d),['example/new','example/beta']);
  change(d,'repo-search','beta');
  assert.deepEqual(names(d),['example/beta']);
  change(d,'repo-topic','llm');
  assert.deepEqual(names(d),[]);
  d.window.close();
});
test('weekly deltas exclude missing baselines and never invent scores',async()=>{
  let d=await mount(base); change(d,'repo-sort','delta');
  assert.match(d.window.document.getElementById('repo-status').textContent,/還沒有/);
  d.window.close();
  d=await mount({...base,history:{'2026-12-02':{1:90,2:30}}});
  assert.deepEqual(names(d),['example/beta','example/alpha']);
  assert.deepEqual([...d.window.document.querySelectorAll('.repo-score-value')].map(el=>el.textContent),['+50','+10']);
  d.window.close();
});
test('GitHub page explains data failure',async()=>{
  const d=await mount(base,false);
  assert.match(d.window.document.getElementById('repo-status').textContent,/無法載入/);
  d.window.close();
});
test('main repo type is independent of GitHub discovery topic; chips filter and reset',async()=>{
  const d=await mount({...base,repos:[
    {id:1,name:'affaan-m/ECC',stars:100,created:'2026-10-01',topics:['llm','mcp']},
    {id:2,name:'ollama/ollama',stars:80,created:'2026-12-01',topics:['llm']},
    {id:3,name:'example/new',stars:70,created:'2026-12-01',topics:['mcp']}
  ]});
  const doc=d.window.document;
  assert.deepEqual([...doc.querySelectorAll('.repo-type')].map(el=>el.textContent),['開發工具','地端推理／訓練','類型待確認']);
  doc.querySelector('.repo-type').click();
  assert.deepEqual(names(d),['affaan-m/ECC']);
  assert.equal(doc.querySelector('.repo-star').textContent,'★');
  doc.querySelector('#repo-reset').click();
  assert.equal(names(d).length,3);
  d.window.close();
});
