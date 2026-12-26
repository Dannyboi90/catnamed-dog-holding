// Keep the editor fragment and language query on archived links.
(() => {
  const target = new URL(document.getElementById('next').href);
  target.search = location.search;
  target.hash = location.hash;
  location.replace(target.href);
})();
