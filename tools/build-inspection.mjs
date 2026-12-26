// Run from the repository root after building the photo stories.
import {readFile, writeFile, mkdir} from 'node:fs/promises';
const read = path => readFile(path, 'utf8');
const render = (id, story, home, copy, additions) => {
  const escape = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const prefix = id === 'en' ? '' : id.toLowerCase() + '/';
  const path = prefix + 'department-of-small-projects/';
  const url = 'https://catnamed.dog/' + path;
  const [dept, title, credit, desc, alt, caption] =
    [copy.dept, copy.title, copy.credit, copy.desc, copy.alt, copy.caption].map(escape);
  const main = story.indexOf('<main ');
  const foot = story.indexOf('<footer class="cnd-footer">');
  if (main < 0 || foot < main) throw Error('Check the story template for ' + id);
  let head = story.slice(0, main).replace(/<details class="cnd-lang cnd-language-picker"[\s\S]*?<\/details>/, menu => {
    if ((menu.match(/<li\b/g) || []).length === 10) menu = menu.replace('</ul>', additions + '</ul>');
    if ((menu.match(/<li\b/g) || []).length !== 20) throw Error('Missing language links for ' + id);
    return menu;
  }).replaceAll('whats-in-a-name/', 'department-of-small-projects/')
    .replace('/field/name.css', '/field/inspection.css')
    .replace('/field/name.js', '/field/inspection.js')
    .replace('class="name-page"', 'class="inspection-page"')
    .replace(/<title>.*?<\/title>/, () => '<title>' + title + ' | ' + dept + ' | catnamed.dog</title>');
  const tags = {'description':desc,'og:title':dept + ' | ' + title,'og:description':desc,
    'og:url':url,'og:image':'https://catnamed.dog/field/dog-crane.png','og:image:alt':alt};
  head = head.replace(/<meta (name|property)="([^"]+)" content="[^"]*">/g, (tag, key, name) =>
    Object.hasOwn(tags, name) ? '<meta ' + key + '="' + name + '" content="' + tags[name] + '">' : tag);
  head = head.replace('</head>', '<meta property="article:published_time" content="2026-12-26">' +
    '<meta property="og:image:width" content="1672"><meta property="og:image:height" content="941">' +
    '<meta name="twitter:card" content="summary_large_image"></head>');
  if (!head.includes('rel="canonical" href="' + url + '"') || head.includes('kitten.webp')) throw Error('Check metadata for ' + id);
  const lines = copy.paragraphs.map(line => {
    if (line.startsWith('#')) return '<h2>' + escape(line.slice(1)) + '</h2>';
    if (line.startsWith('~')) return '<p class="signature">' + escape(line.slice(1)) + '</p>';
    return '<p>' + escape(line) + '</p>';
  }).join('\n');
  const page = head + '<main class="inspection" id="main-content" tabindex="-1"><article>\n' +
    '<header><p class="office">' + dept + '</p><h1>' + title + '</h1><p class="credit">' + credit + '</p></header>\n' +
    '<figure><img src="/field/dog-crane.png" width="1672" height="941" fetchpriority="high" alt="' + alt + '">' +
    '<figcaption>' + caption + '</figcaption></figure>\n<div class="report">\n' + lines +
    '\n</div></article></main>' + story.slice(foot);
  const ribbon = /<!-- name-ribbon -->[\s\S]*?<!-- \/name-ribbon -->/;
  const original = home.match(ribbon)?.[0].match(/<a class="name-ribbon"[\s\S]*?<\/a>/)?.[0];
  if (!original) throw Error('Missing story link for ' + id);
  const pair = '<!-- name-ribbon --><div class="story-pair">' + original +
    '<a class="inspection-ribbon" href="' + url + '"><span><strong>' + title + '</strong><span>' + dept +
    '</span></span><span aria-hidden="true" class="turn-arrow">→</span></a></div><!-- /name-ribbon -->';
  return {page, home:home.replace(ribbon, () => pair), path:path + 'index.html'};
};

const data = JSON.parse(await read('tools/inspection.json'));
const additions = (await read('whats-in-a-name/index.html')).match(/<!-- editions:start -->[\s\S]*?<!-- editions:end -->/)[0];
for (const [id, copy] of Object.entries(data)) {
  const prefix = id === 'en' ? '' : id.toLowerCase() + '/';
  const home = prefix + 'index.html';
  const story = await read(prefix + 'whats-in-a-name/index.html');
  const result = render(id, story, await read(home), copy, additions);
  await mkdir(prefix + 'department-of-small-projects', {recursive:true});
  await writeFile(result.path, result.page);
  await writeFile(home, result.home);
}
