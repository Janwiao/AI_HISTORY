/* Keep old shared links to the timeline alive. Homepage uses ?search= instead. */
(() => {
  'use strict';
  const url = new URL(location.href);
  const legacy = ['q', 'brand', 'year', 'type', 'view'].some(key => url.searchParams.has(key));
  if (!legacy && !/^#(?:model|brand)=/.test(url.hash)) return;
  const target = new URL('./timeline.html', url);
  target.search = url.search;
  target.hash = url.hash;
  location.replace(target.href);
})();
