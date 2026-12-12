const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const {JSDOM} = require('jsdom');

const root = path.join(__dirname, '..');
const home = 'https://www.nori-labs.com/AI_HISTORY/';
const board = new URL('github.html', home).href;

test('Every public AI Note route links to the GitHub rankings in the primary navigation', () => {
  const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
  const xml = new JSDOM(sitemap, {contentType:'text/xml'});
  const urls = [...xml.window.document.querySelectorAll('loc')].map(el => el.textContent.trim());
  assert(urls.includes(home));
  assert(urls.includes(board));
  xml.window.close();

  for (const url of urls) {
    assert(url.startsWith(home), url);
    const file = url.slice(home.length) || 'index.html';
    const doc = new JSDOM(fs.readFileSync(path.join(root, file), 'utf8'), {url});
    const links = [...doc.window.document.querySelectorAll('.site-nav .site-links a')].filter(a => a.href === board);
    assert.equal(links.length, 1, file + ': expected exactly one ranking link');
    assert.equal(links[0].textContent.trim(), 'GitHub 熱門', file);
    assert.equal(links[0].getAttribute('aria-current'), url === board ? 'page' : null, file);
    doc.window.close();
  }
});

test('Community models have a distinct directory and do not enter the timeline', () => {
  const source = fs.readFileSync(path.join(root, 'community-models.html'), 'utf8');
  const xml = new JSDOM(fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8'), {contentType:'text/xml'});
  const urls = [...xml.window.document.querySelectorAll('loc')].map(el => el.textContent.trim());
  xml.window.close();
  const community = new URL('community-models.html', home).href;
  assert(urls.includes(community));
  for (const url of urls) {
    const file = url.slice(home.length) || 'index.html';
    const doc = new JSDOM(fs.readFileSync(path.join(root, file), 'utf8'), {url});
    const links = [...doc.window.document.querySelectorAll('.site-nav .site-links a')].filter(a => a.href === community);
    assert.equal(links.length, 1, file);
    assert.equal(links[0].getAttribute('aria-current'), url === community ? 'page' : null, file);
    doc.window.close();
  }
  const view = new JSDOM(source, {url:community, runScripts:'outside-only'});
  try {
    const d = view.window.document;
    assert.equal(d.querySelector('link[rel=canonical]').href, community);
    assert.equal(d.querySelectorAll('.entry').length, 1);
    assert.match(d.querySelector('.entry').textContent, /Ceis The Slug/);
    assert.ok(d.querySelector('.entry a[href^="https://huggingface.co/Ceistheslug/"]'));
    view.window.eval(fs.readFileSync(path.join(root, 'assets/catalog.js'), 'utf8'));
    d.querySelector('#catalog-tags [data-tag="gguf"]').click();
    assert.equal(d.querySelectorAll('.entry:not([hidden])').length, 1);
    const field=d.getElementById('catalog-query');
    field.value='不存在的模型';
    field.dispatchEvent(new view.window.Event('input'));
    assert.equal(d.querySelectorAll('.entry:not([hidden])').length, 0);
    d.getElementById('catalog-reset').click();
    assert.equal(d.querySelectorAll('.entry:not([hidden])').length, 1);
  } finally {view.window.close();}
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'data/updates.json'), 'utf8'));
  assert.ok(!manifest.additions.some(row => /Taiwan RP NSFW/i.test(row.model)));
});
