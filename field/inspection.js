// Keep full translations on their own routes when Language Lab refreshes the menu.
// Playful readings and script studies still use the usual interactive links.
(() => {
  const menu = document.querySelector('.cnd-language-picker ul');
  if (!menu) return;
  const routes = new Map(Array.from(document.querySelectorAll('link[rel="alternate"][hreflang]'),
    link => [link.hreflang, link.href]));
  function sync() {
    for (const link of menu.querySelectorAll('a[data-reading]')) {
      const url = routes.get(link.dataset.reading);
      if (url && link.href !== url) link.href = url;
    }
  }
  new MutationObserver(sync).observe(menu, {subtree:true, childList:true, attributes:true, attributeFilter:['href']});
  sync();
})();
