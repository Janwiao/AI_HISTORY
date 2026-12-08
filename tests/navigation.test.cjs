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
