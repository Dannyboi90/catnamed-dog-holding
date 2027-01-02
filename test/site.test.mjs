import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const locales = ['ar', 'cs', 'es', 'fr', 'hi', 'it', 'pt', 'ru', 'ur'];
const editions = ['en', ...locales];
// The ten newer languages. Most of their pages are the English ones read through the language script;
// the pages that ship as their own files (home, the notebook, The Anatomy of One Dog and others) are tested by name.
const newerLocales = ['tr', 'de', 'fa', 'ko', 'ja', 'zh-hans', 'zh-hant', 'eo', 'la', 'tok'];
const allEditions = [...editions, ...newerLocales];
const rtlLocales = new Set(['ar', 'ur', 'fa']);
// Browser runs leave copies of saved pages in the last two. They aren't part of the site.
const skippedFolders = new Set(['.git', 'node_modules', 'test-results', 'playwright-report']);
const sourceExtensions = new Set(['.css', '.html', '.js', '.mjs', '.cjs']);

const protectedHashes = new Map([
  ['paw/play.js', '944114123a56e319e6fb402ae012859982220978193ae6d0d7897d0e44fa39d1'],
  ['paw/play.css', '1f5908016bb8afd159e5657d2ec196db401d2687ed2e79cafe4c9b4ab345cfe2'],
  ['inside-dogs-head/data.js', '6c3d6209186ac04234b0c4f61d6ec26e50e36010e29b65f61f6170774f970071'],
  ['inside-dogs-head/math/math.js', '0d11e5cfae5880bea4a7234e5242c5cc2550608538c29e46bab44959e189213c']
]);

const mathTemplateHashes = new Map([
  ['en', 'dd50dfeed41ad7082df38b4e586f84e3788f6e013876a50090edc74da37187aa'],
  ['ar', '1e77cb701268116636ccf3829316f664a0427b53975a8818f80ee23588053bbe'],
  ['cs', '4f1bd198dd1319e80d894d586030440dc95136abe85bd65db36e569fa5aa7e41'],
  ['es', '377c6aada81e26ee071f736b985d0d0202cc4f1c67374dbfcafc47e2f8d8f028'],
  ['fr', '08e913b4d2f1d0b2057be24eede0303c0b7f62596de99d6f4f25dd2edab93832'],
  ['hi', 'de81fce2e6251bc714e42724e4e0c89e7e65eb548045fb96b09926014033ebd4'],
  ['it', '09c18763c55ac5eced413e7fd7945cafacfaec0ccc7c0d284a3c9389b56455b5'],
  ['pt', 'f6e9d3e2fcd650ae85825f8db4a4affc940f28b232ad57d8ac6f21d5849363c8'],
  ['ru', '667767aa2cec41910e9f486766a4cf3f30c2d4b40db3eac0eca510f50c7128d2'],
  ['ur', '8460dcb333257a75dcd739882a7c52f93123cff50d9f5f7a82d9d5409948dd28']
]);

function meetPath(locale) {
  return locale === 'en' ? 'dog/index.html' : `${locale}/dog/index.html`;
}

// The old Vitruvian Dog address. Since 29 December 2026 it holds a forwarding page to The Measure of Dog.
function vitruvianPath(locale) {
  return locale === 'en' ? 'dog/vitruvian/index.html' : `${locale}/dog/vitruvian/index.html`;
}

function notebookPath(locale) {
  return locale === 'en' ? 'dog/vitruvian/measure/index.html' : `${locale}/dog/vitruvian/measure/index.html`;
}

function anatomyPath(locale) {
  return locale === 'en' ? 'dog/anatomy/index.html' : `${locale}/dog/anatomy/index.html`;
}

function labPath(locale) {
  return locale === 'en' ? 'inside-dogs-head/index.html' : `inside-dogs-head/${locale}/index.html`;
}

function mathPath(locale) {
  return locale === 'en' ? 'inside-dogs-head/math/index.html' : `inside-dogs-head/math/${locale}/index.html`;
}

async function allFiles(directory = root, prefix = '') {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (skippedFolders.has(entry.name)) continue;
    const relative = path.posix.join(prefix, entry.name);
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await allFiles(absolute, relative));
    else files.push(relative);
  }
  return files;
}

async function text(relative) {
  return readFile(path.join(root, relative), 'utf8');
}

function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

function templateHash(source) {
  const match = source.match(/<template id="copy">(.*?)<\/template>/s);
  assert.ok(match, 'Math page has one copy template');
  return sha256(match[1]);
}

function resolveLocalReference(file, reference) {
  const clean = reference.split(/[?#]/, 1)[0];
  if (!clean || clean.startsWith('#')) return null;
  if (/^(?:https?:|mailto:|tel:|data:|javascript:)/i.test(clean)) return null;
  const target = clean.startsWith('/')
    ? path.join(root, clean.slice(1))
    : path.resolve(root, path.dirname(file), clean);
  return clean.endsWith('/') || target.endsWith(path.sep)
    ? path.join(target, 'index.html')
    : target;
}

test('all user-facing source is free of forbidden controls', async () => {
  for (const file of await allFiles()) {
    if (!sourceExtensions.has(path.extname(file))) continue;
    const source = await text(file);
    assert.doesNotMatch(source, /[\u0000-\u0008\u000B\u000C\u000E-\u001F]/u, file);
  }
});

test('HTML assets resolve and Math has a local favicon', async () => {
  const files = (await allFiles()).filter(file => file.endsWith('.html'));
  for (const file of files) {
    const source = await text(file);
    for (const match of source.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const resolved = resolveLocalReference(file, match[1]);
      if (resolved) {
        await assert.doesNotReject(() => readFile(resolved), `${file}: ${match[1]}`);
      }
    }
  }
  let companionRoutes = 0;
  for (const file of files) {
    const source = await text(file);
    if (source.includes('/paw/play.js')) {
      companionRoutes++;
      assert.match(source, /href="\/paw\/play\.css"><link rel="stylesheet" href="\/paw\/play-a11y\.css">/, file);
      assert.match(source, /src="\/paw\/play\.js"><\/script><script defer src="\/paw\/play-a11y\.js">/, file);
    }
  }
  // 93 + 20 + 140, minus the ten Vitruvian pages that became forwarding pages, plus The Anatomy of One Dog in twenty editions.
  assert.equal(companionRoutes, 93 + 20 + 140 - 10 + 20 + 20); // plus Building with Dog in twenty languages
  for (const locale of editions) {
    const source = await text(mathPath(locale));
    assert.match(source, /<link rel="icon" type="image\/svg\+xml" href="\/favicon\.svg">/, locale);
  }
});

test('metadata, indexing and locale tags stay complete', async () => {
  for (const locale of editions) {
    for (const file of [meetPath(locale), anatomyPath(locale), labPath(locale), mathPath(locale)]) {
      const source = await text(file);
      assert.equal((source.match(/<title>.*?<\/title>/gs) ?? []).length, 1, file);
      assert.match(source, /<meta name="description" content="[^"]+">/, file);
      assert.match(source, /<meta property="og:title" content="[^"]+">/, file);
      assert.match(source, /<meta property="og:description" content="[^"]+">/, file);
      assert.match(source, /<meta property="og:url" content="https:\/\/catnamed\.dog\/[^"]*">/, file);
      assert.match(source, /<meta property="og:image" content="https:\/\/catnamed\.dog\/[^"]+">/, file);
    }
    const meet = await text(meetPath(locale));
    assert.match(meet, /<meta name="robots" content="index,follow">/, locale);
    assert.doesNotMatch(meet, /noindex,nofollow/, locale);
  }
  for (const locale of newerLocales) {
    const file = anatomyPath(locale);
    const source = await text(file);
    assert.equal((source.match(/<title>.*?<\/title>/gs) ?? []).length, 1, file);
    assert.match(source, /<meta name="description" content="[^"]+">/, file);
    assert.match(source, /<meta property="og:title" content="[^"]+">/, file);
    assert.match(source, /<meta property="og:description" content="[^"]+">/, file);
    assert.match(source, /<meta property="og:image" content="https:\/\/catnamed\.dog\/[^"]+">/, file);
    assert.doesNotMatch(source, /noindex/, file);
  }
  for (const locale of locales) {
    for (const file of [meetPath(locale), vitruvianPath(locale), anatomyPath(locale), labPath(locale), mathPath(locale)]) {
      assert.doesNotMatch(await text(file), /(?:lang|hreflang)="en"/, file);
    }
  }
  for (const locale of editions) {
    assert.doesNotMatch(await text(mathPath(locale)), /<html lang="en"(?=[ >])/, locale);
  }
});

test('locale-aware 404 routing preserves localized copies', async () => {
  const router = await text('site-chrome/404-locale.js');
  const route = pathname => {
    let replacement = null;
    vm.runInNewContext(router, {
      location: { pathname, replace: value => { replacement = value; } }
    });
    return replacement;
  };
  assert.equal(route('/ru/missing-page/'), '/ru/404.html');
  assert.equal(route('/ur/deep/missing/'), '/ur/404.html');
  assert.equal(route('/inside-dogs-head/ru/missing-page/'), '/ru/404.html');
  assert.equal(route('/inside-dogs-head/math/ar/missing-page/'), '/ar/404.html');
  assert.equal(route('/ru/404.html'), null);
  assert.equal(route('/missing-page/'), null);
  assert.equal(route('/zh-hant/missing-page/'), '/404.html?reading=zh-Hant');
  assert.equal(route('/inside-dogs-head/hello/fa/missing-page/'), '/404.html?reading=fa');
  assert.equal(route('/404.html'), null);
  assert.match(await text('404.html'), /src="\/site-chrome\/404-locale\.js"/);
  for (const locale of locales) await text(`${locale}/404.html`);
});

test('Main-site accessibility remediations remain present', async () => {
  // The old Vitruvian page's own checks (its five control groups, the D01 margin note's name, the calipers input)
  // left with the page on 29 December 2026. Its successors are covered by the notebook and Anatomy tests.
  for (const locale of editions) {
    const meet = await text(meetPath(locale));
    const controls = (await text('dog/family-tree.js')).replaceAll('\r\n', '\n');
    const hash = createHash('sha256').update(controls).digest('base64');
    const script = '<script id="family-controls">' + controls + '</script>';
    assert.equal(meet.split(script).length, 2, locale);
    assert.ok(meet.indexOf(script) < meet.indexOf(' data-key="'), locale);
    assert.ok(meet.includes("script-src 'self' 'sha256-" + hash + "';"), locale);
    assert.doesNotMatch(meet, /src="\/dog\/family-tree\.js"/, locale);
    assert.deepEqual(meet.match(/<article class="panel" id="[^"]+">/g),
      ['<article class="panel" id="dog">'], locale);
    assert.equal((meet.match(/<article class="panel" id="[^"]+" hidden>/g) ?? []).length, 5, locale);
    assert.match(meet, /grid-template-columns:minmax\(0,1\.15fr\) minmax\(0,\.85fr\)/, locale);
    assert.match(meet, /overflow-wrap:anywhere/, locale);
  }
  assert.match(await text('dog/family-tree.js'), /target\.focus\(\{ preventScroll: true \}\);/);
  assert.match(await text('dog/family-tree.js'), /target\.scrollIntoView\(\{ block: 'nearest', behavior: 'auto' \}\);/);
  const css = await text('dog/vitruvian/folio.css');
  assert.match(css, /border-inline-start/);
  assert.match(css, /text-align:start/);
  assert.match(css, /overflow-wrap:anywhere/);
  assert.match(css, /font-size:clamp\(2\.65rem,10vw,3\.5rem\)/);
  assert.doesNotMatch(await text('ar/dog/index.html'), /<a class="cnd-wordmark"[^>]+aria-label=/);
});

test('localized behavior and mixed-direction names remain stable', async () => {
  // Breed names stay in each edition's own script. They moved from the old page's scripts into the Anatomy pages.
  assert.match(await text(anatomyPath('hi')), /<button type="button" data-breed="ragdoll" aria-pressed="(?:true|false)">रैगडॉल<\/button>/);
  assert.match(await text(anatomyPath('ur')), /<button type="button" data-breed="ragdoll" aria-pressed="(?:true|false)">ریگ ڈول<\/button>/);
  assert.doesNotMatch(await text(anatomyPath('hi')), /data-breed="ragdoll"[^>]*>Ragdoll</);
  assert.doesNotMatch(await text(anatomyPath('ur')), /data-breed="ragdoll"[^>]*>Ragdoll</);
  assert.match(await text(anatomyPath('hi')), /१९६१/);
  for (const locale of ['ar', 'ur']) {
    assert.match(await text(mathPath(locale)), /<html lang="[^\"]+" dir="rtl">/);
    assert.match(await text(mathPath(locale)), /<div class="formula" dir="ltr">/);
  }
  assert.match(await text(labPath('fr')), /Quel courage/);
  assert.match(await text(labPath('it')), /<span lang="it-IT" dir="ltr">«Che coraggio\.»<\/span>/);
  for (const file of [meetPath('it'), anatomyPath('it'), labPath('it'), mathPath('it'), 'it/index.html', 'it/404.html']) {
    assert.doesNotMatch(await text(file), />Home<\/a>/);
  }
});

test('AI qualifications and source links cover all editions', async () => {
  for (const locale of editions) {
    const source = await text(mathPath(locale));
    assert.match(source, /o200k_base/);
    assert.match(source, /GPT‑4o-family|عائلة GPT‑4o|rodiny GPT‑4o|familia GPT‑4o|famille GPT‑4o|परिवार|famiglia GPT‑4o|família GPT‑4o|семейства GPT‑4o|خاندان/);
    assert.match(source, /922K/);
    assert.match(source, /128K/);
    assert.match(source, /top‑k/);
    assert.match(source, /top‑p/);
    assert.match(source, /KV cache|ذاكرة KV|KV cache|caché KV|cache KV|KV cache|cache KV|KV cache|KV-кэш|KV cache/);
    assert.match(source, /2012\.07805/);
    assert.match(source, /2202\.07646/);
    assert.match(source, /GPT‑6.x/);
    assert.match(source, /Claude Opus/);
    assert.match(source, /help\.openai\.com\/en\/articles\/8590148-memory-in-chatgpt/);
  }
});

test('protected and shared content hashes remain consistent', async () => {
  for (const [file, expected] of protectedHashes) {
    assert.equal(sha256(await text(file)), expected, file);
  }
  for (const locale of editions) {
    const source = await text(mathPath(locale));
    assert.equal(templateHash(source), mathTemplateHashes.get(locale), `${locale} Math template`);
  }
  const folio = await text('dog/vitruvian/folio.css');
  for (const locale of allEditions) {
    const source = await text(anatomyPath(locale));
    assert.match(source, /href="\/dog\/vitruvian\/folio\.css"/, locale);
  }
  assert.ok(folio.length > 10_000);
});

test('translated homepages work before scripts load', async () => {
  const scripts = await text('locale/readings-v1.js');
  const {dict} = JSON.parse(scripts.slice(scripts.indexOf('=')+1).trim().replace(/;$/, ''));
  const english = await text('index.html');
  assert.equal(Object.keys(dict).length, 10);
  for (const [id, strings] of Object.entries(dict)) {
    const url = 'https://catnamed.dog/' + id.toLowerCase() + '/';
    const source = await text(id.toLowerCase() + '/index.html');
    assert.ok(english.includes('hreflang="' + id + '" href="' + url + '"'));
    assert.ok(source.includes('<html lang="' + id + '" dir="' + (id === 'fa' ? 'rtl' : 'ltr') + '"'));
    assert.ok(source.includes('<link rel="canonical" href="' + url + '">'));
    assert.ok(source.includes('href="' + url + '" aria-current="page"'));
    const hero = source.match(/<h1 id="hero-title">(.*?)<\/h1>/s)[1].replace(/<\/?span>/g,'');
    assert.equal(hero, strings[212]);
    assert.equal((source.match(/<li data-edition-link>/g)||[]).length,10);
    const data = source.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1];
    assert.ok(source.includes('sha256-' + createHash('sha256').update(data).digest('base64')));
    assert.ok(source.includes('https://room.catnamed.dog/?reading='+id+'"'));
    assert.ok(source.includes('https://studio.catnamed.dog/?reading='+id+'"'));
  }
});

test('the annual inspection has complete, linked static editions', async () => {
  const data = JSON.parse(await text('tools/inspection.json'));
  const ids = Object.keys(data);
  assert.equal(ids.length, 20);
  const prefix = id => id === 'en' ? '' : id.toLowerCase() + '/';
  const url = id => 'https://catnamed.dog/' + prefix(id) + 'department-of-small-projects/';
  for (const id of ids) {
    const home = await text(prefix(id) + 'index.html');
    const story = await text(prefix(id) + 'department-of-small-projects/index.html');
    assert.ok(home.includes('class="inspection-ribbon" href="' + url(id) + '"'), id);
    assert.ok(home.includes('class="name-ribbon"'), id);
    assert.ok(story.includes('rel="canonical" href="' + url(id) + '"'), id);
    assert.match(story, /<img src="\/field\/dog-crane.png" [^>]*alt="[^"]+">/, id);
    assert.equal((story.match(/<h2>/g) || []).length, 5, id);
    const menu = story.match(/<details class="cnd-lang cnd-language-picker"[\s\S]*?<\/details>/)[0];
    for (const language of ids) {
      assert.ok(story.includes('hreflang="' + language + '" href="' + url(language) + '"'), id);
      assert.ok(menu.includes('href="' + url(language) + '"'), id);
    }
  }
});

test('Field Notes include all seven new modules in all 20 editions, with working series navigation and paintings', async () => {
  const sequence = ['hello', 'numbers', 'basics', '', 'math', 'meaning', 'manners', 'agents', 'pictures'];
  const languages = [...editions, 'zh-hans', 'zh-hant', 'ja', 'ko', 'de', 'tr', 'fa', 'la', 'eo', 'tok'];
  const route = (part, locale) => {
    const base = '/inside-dogs-head/' + (part ? part + '/' : '');
    if (locale === 'en') return base;
    if (['', 'math'].includes(part) && !editions.includes(locale)) return base + '?reading=' + locale.replace('zh-han','zh-Han');
    return base + locale + '/';
  };
  const paintings = new Set();
  for (const locale of languages) {
    for (const [index, part] of sequence.entries()) {
      const current = route(part, locale);
      if (current.includes('?')) continue;
      const html = await readFile(path.join(root, current, 'index.html'), 'utf8');
      const series = html.match(/<nav class="series"[^>]*data-series[^>]*>(.*?)<\/nav>/s)?.[1];
      assert.ok(series, current);
      const links = Array.from(series.matchAll(/href="([^"]+)"/g), match => {
        const url = new URL(match[1], 'https://catnamed.dog' + current);
        return url.pathname + url.search;
      });
      assert.deepEqual(links, sequence.filter((_, i) => Math.abs(i - index) === 1).map(s => route(s, locale)), current);
      const art = Array.from(html.matchAll(/data-art="([^"]+\.webp)"/g), match => match[1]);
      assert.equal(art.length, [5,5,5,0,0,7,8,6,8][index], current);
      for (const name of art) paintings.add(name);
      assert.ok(html.includes('paint-with-dog/') && html.includes('build-with-dog/'), current);
    }
  }
  assert.equal(paintings.size, 44);
  for (const name of paintings) {
    const buffer = await readFile(path.join(root, 'inside-dogs-head', name));
    assert.equal(buffer.toString('ascii', 8, 12), 'WEBP', name);
  }
});

test('field notes keep the math and language examples intact in reading overlays', async () => {
  const data = await text('locale/readings-v1.js');
  const {src, dict} = JSON.parse(data.slice(data.indexOf('=') + 1).trim().replace(/;$/, ''));
  for (const expression of ['L = −ln p', 'pᵢ = exp(zᵢ / T) / Σⱼ exp(zⱼ / T)']) {
    const key = src.indexOf(expression);
    assert.ok(key >= 0, expression);
    for (const [id, values] of Object.entries(dict)) {
      assert.equal(values[key] || src[key], expression, id + ' ' + expression);
    }
  }
  const locales = [...editions, ...Object.keys(dict).map(id => id.toLowerCase())];
  assert.equal(new Set(locales).size, 20);
  for (const id of locales) {
    const prefix = id === 'en' ? '' : id + '/';
    const source = await text('inside-dogs-head/numbers/' + prefix + 'index.html');
    for (const example of ['كلب', '狗']) assert.ok(source.includes('data-sample="' + example + '"'), id);
    const greeting = await text('inside-dogs-head/hello/' + prefix + 'index.html');
    assert.match(greeting, /id="secret"[^>]+placeholder="[^"]+"/);
    assert.match(greeting, /"secret":\s*"[^"]*\{n\}/);
  }
});

// Dog's head is the brand mark. The two wordmarks and the tab icon use the same bytes on all three sites.
const brandHashes = new Map([
  ['field/light.svg', '8bdc579d210ed9020f0dadf9f57fe33c1b1549000f75afbf78d06e6d2c6dfb97'],
  ['field/dark.svg', '286a1b3f2683b41a1cfb36b4408e7da9bfad7aa9167d7307a2216f192ce4110c'],
  ['favicon.svg', '4e82c6212797084ba0e40db66399e0bb35b1596dd8a23fec8bba03f2c537e7a1'],
  ['field/tab.svg', '4e82c6212797084ba0e40db66399e0bb35b1596dd8a23fec8bba03f2c537e7a1']
]);
const obsoleteStarPath = 'M0 -44Q6 -9 41 0Q6 8 0 44Q-8 8 -41 0Q-8 -9 0 -44Z';

test('brand assets are the approved Dog head artwork', async () => {
  for (const [file, expected] of brandHashes) assert.equal(sha256(await text(file)), expected, file);
});

test('no logo, footer or embedded wordmark carries the old star', async () => {
  const files = (await allFiles()).filter(file => /\.(css|html|js|mjs|cjs|py|svg|tpl)$/.test(file) && !/^(test|e2e)\//.test(file));
  let embedded = 0;
  for (const file of files) {
    const source = await text(file);
    assert.ok(!source.includes(obsoleteStarPath), `${file} contains the old star path`);
    assert.doesNotMatch(source, /(?:✦|\\u2726)(?:<\/i>)?\s*catnamed\.dog/, `${file} puts a star beside the site name`);
    for (const [, data] of source.matchAll(/data:image\/svg\+xml;base64,([A-Za-z0-9+/=]+)/g)) {
      embedded += 1;
      assert.equal(sha256(Buffer.from(data, 'base64')), brandHashes.get('field/light.svg'), `${file} embeds an outdated wordmark`);
    }
  }
  assert.equal(embedded, 20, 'every Measure notebook embeds the wordmark once');
});

test('Paint, Build and the learning rooms use the shared wordmark files', async () => {
  const box = await text('box/box.css');
  // The studio header is ivory like every other page since 29 December 2026, so it takes the light wordmark.
  assert.match(box, /header #logo\{[^}]*url\("\/field\/light\.svg"\)/);
  const learning = await text('learning-media/chrome.css');
  assert.match(learning, /\.learning-brand\{[^}]*url\("\/field\/dark\.svg"\)/);
  assert.match(learning, /\.learning-brand--light\{[^}]*url\("\/field\/light\.svg"\)/);
  const files = (await allFiles()).filter(file => file.endsWith('index.html'));
  const logos = files.filter(file => /(?:paint|build)-with-dog\/index\.html$/.test(file));
  assert.equal(logos.length, 40);
  for (const file of logos) {
    const source = await text(file);
    assert.match(source, /<a [^>]*id="logo"[^>]*aria-label="[^"]+catnamed\.dog"[^>]*>catnamed\.dog<\/a>/, file);
    assert.match(source, /Daniel Nader · catnamed\.dog/, file);
  }
  const rooms = files.filter(file => /(?:^|\/)(?:salon|philosophers|negotiation|public-speaking)\/index\.html$/.test(file));
  assert.equal(rooms.length, 80);
  for (const file of rooms) {
    assert.equal((await text(file)).includes('learning-brand--light'), /(?:^|\/)salon\//.test(file), file);
  }
});

test('every page links the Dog head tab icon', async () => {
  for (const file of (await allFiles()).filter(file => file.endsWith('.html'))) {
    const source = await text(file);
    if (source.includes('http-equiv="refresh"')) continue;
    const icons = [...source.matchAll(/<link\b[^>]*rel="(?:shortcut )?icon"[^>]*>/g)];
    assert.equal(icons.length, 1, file);
    assert.match(icons[0][0], /href="(?:(?:\.\.\/)+|\/)(?:favicon|field\/tab)\.svg"/, file);
  }
});

test('The Anatomy of One Dog has twenty complete, linked, script-optional editions', async () => {
  const traits = ['eyes', 'ears', 'coat', 'points', 'mask', 'seal', 'kitten', 'ruff'];
  const breeds = ['ragdoll', 'siamese', 'himalayan', 'fold', 'birman', 'balinese', 'foldlong'];
  const policy = "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self'; media-src 'self'; font-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'; worker-src 'none'";
  const address = locale => `https://catnamed.dog/${locale === 'en' ? '' : `${locale}/`}dog/anatomy/`;
  const count = (source, pattern) => (source.match(pattern) ?? []).length;
  const sitemap = await text('sitemap.xml');

  const headings = new Map();
  for (const locale of allEditions) {
    const file = anatomyPath(locale);
    const source = await text(file);
    const newer = newerLocales.includes(locale);
    const main = source.match(/<main id="content" class="wrap anatomy" tabindex="-1">.*<\/main>/s)?.[0];
    assert.ok(main, `${file}: one main region`);

    // Privacy contract: the strict policy, no inline script, nothing but local files.
    assert.ok(source.includes(`<meta http-equiv="Content-Security-Policy" content="${policy}">`), `${file}: policy`);
    assert.match(source, /<meta name="referrer" content="no-referrer">/, file);
    assert.doesNotMatch(source, /<script(?![^>]*\bsrc="\/)/, `${file}: inline or remote script`);
    assert.equal(count(source, /<script\b/g), 4, `${file}: scripts`);
    assert.ok(source.includes('<script src="/dog/anatomy/anatomy.js" defer></script>'), file);
    assert.doesNotMatch(main, /<(?:img|iframe|form|input|video|audio)\b/, `${file}: unexpected embedded element`);

    // Addresses and editions.
    // The first ten editions keep the opening tag of the page they grew out of (its forwarding page still carries it);
    // the newer ten carry their home page's tag, which also tells the language script that this is a static edition.
    const sibling = newer ? `${locale}/index.html` : vitruvianPath(locale);
    assert.equal(source.match(/<html [^>]*>/)[0], (await text(sibling)).match(/<html [^>]*>/)[0], `${file}: language and direction`);
    if (newer) assert.match(source, new RegExp(`<html lang="[^"]+" dir="(?:ltr|rtl)" data-reading="[^"]+" data-edition-home>`), `${file}: static edition marks`);
    assert.equal(/<html [^>]*dir="rtl"/.test(source), rtlLocales.has(locale), `${file}: direction`);
    assert.ok(source.includes(`<link rel="canonical" href="${address(locale)}">`), `${file}: canonical`);
    assert.ok(source.includes(`<meta property="og:url" content="${address(locale)}">`), `${file}: og:url`);
    assert.equal(count(source, /<link rel="alternate" hreflang="/g), 21, `${file}: alternates`);
    const picker = source.match(/<details class="cnd-lang cnd-language-picker".*?<\/details>/s)?.[0];
    assert.ok(picker, `${file}: language picker`);
    for (const other of allEditions) {
      assert.match(source, new RegExp(`<link rel="alternate" hreflang="[^"]+" href="${address(other)}">`), `${file}: alternate ${other}`);
    }
    // In the page itself the first ten editions list each other (the language script adds the newer ten);
    // the English page and the newer ten list all twenty, so the list is complete before any script runs.
    for (const other of locale === 'en' || newer ? allEditions : editions) {
      assert.match(picker, new RegExp(`<a lang="[^"]+" dir="(?:ltr|rtl|auto)"(?: hreflang="[^"]+")? href="${address(other)}"`), `${file}: picker ${other}`);
    }
    assert.equal(count(picker, /<a /g), locale === 'en' || newer ? 20 : 10, `${file}: picker length`);
    assert.equal(count(picker, /aria-current="page"/g), 1, `${file}: picker marks one language`);
    assert.match(picker, new RegExp(`href="${address(locale)}" aria-current="page"`), `${file}: picker marks this edition`);
    assert.ok(source.includes(`<link rel="alternate" hreflang="x-default" href="${address('en')}">`), `${file}: x-default`);
    assert.ok(sitemap.includes(`<url><loc>${address(locale)}</loc></url>`), `${file}: sitemap`);
    if (!newer) assert.equal(count(await text(meetPath(locale)), new RegExp(`href="/${locale === 'en' ? '' : `${locale}/`}dog/anatomy/"`, 'g')), 1, `${locale}: Meet Dog links here once`);

    // Content: every card is in the page, so it reads without the script.
    assert.equal(count(source, /<h1\b/g), 1, `${file}: one h1`);
    assert.match(main, /<h1 id="title">[^<]*<em>[^<]+<\/em>[^<]*<\/h1>/, `${file}: h1`);
    headings.set(locale, main.match(/<h1 id="title">.*?<\/h1>/)[0]);
    for (const trait of traits) {
      assert.equal(count(main, new RegExp(`<article class="trait-card" id="trait-${trait}" data-trait-card="${trait}"`, 'g')), 1, `${file}: ${trait} card`);
      assert.equal(count(main, new RegExp(`<button type="button" data-trait="${trait}" aria-label="[^"]+" aria-pressed="(?:true|false)">[^<]+</button>`, 'g')), 1, `${file}: ${trait} pin`);
      assert.equal(count(main, new RegExp(`<g class="leader" data-leader="${trait}">`, 'g')), 1, `${file}: ${trait} leader`);
    }
    assert.equal(count(main, /<p class="proof"><strong>[^<]+<\/strong> [^<]+<\/p>/g), 8, `${file}: what each trait does not prove`);
    assert.equal(count(main, /<p class="trait-sources"><a href="https:\/\/[^"]+">[^<]+<\/a>/g), 8, `${file}: trait sources`);
    for (const breed of breeds) {
      assert.equal(count(main, new RegExp(`<article class="breed-card" id="breed-${breed}" data-breed-card="${breed}"`, 'g')), 1, `${file}: ${breed} card`);
      assert.equal(count(main, new RegExp(`<div class="breed-bust" data-portrait="${breed}" role="img" aria-label="[^"]{20,}">`, 'g')), 1, `${file}: ${breed} picture description`);
    }
    assert.equal(count(main, /<table class="trait-table">/g), 7, `${file}: breed tables`);
    assert.equal(count(main, /<table class="trait-table all-table">/g), 1, `${file}: side-by-side table`);
    assert.equal(count(main.match(/<table class="trait-table all-table">.*?<\/table>/s)[0], /<tr>/g), 9, `${file}: side-by-side rows`);
    assert.doesNotMatch(main, /<t[dh][^>]*>\s*<\/t[dh]>/, `${file}: empty table cell`);
    assert.equal(count(main, /<noscript><ul class="copy-plain">(?:<li>.*?<\/li>){3}<\/ul><\/noscript>/gs), 1, `${file}: copies without scripts`);
    for (const reference of [
      'https://vgl.vetmed.ucdavis.edu/test/colorpoint-restriction',
      'https://vgl.vetmed.ucdavis.edu/test/scottish-fold',
      'https://vgl.vetmed.ucdavis.edu/test/long-hair-cat',
      'https://cfa.org/breed/birman/',
      'https://cfa.org/breed/balinese/',
      'https://cfa.org/breed/scottish-fold/',
      'https://pubmed.ncbi.nlm.nih.gov/27063440/',
      'https://scienceforanimalwelfare.org/species/cat/scottish-fold/osteochondrodysplasia/'
    ]) {
      assert.ok(main.includes(`href="${reference}"`), `${file}: ${reference}`);
    }
    // The dated facts survive translation, in whichever digits the edition writes.
    const digitSets = ['0123456789', '٠١٢٣٤٥٦٧٨٩', '۰۱۲۳۴۵۶۷۸۹', '०१२३४५६७८९'];
    for (const year of ['1919', '1957', '1961', '2016']) {
      const spellings = digitSets.map(digits => [...year].map(digit => digits[Number(digit)]).join(''));
      assert.ok(spellings.some(spelling => main.includes(spelling)), `${file}: ${year}`);
    }
  }

  // No edition falls back to the English page: each has its own heading and its own opening text.
  assert.equal(new Set(headings.values()).size, 20, 'no two editions share a heading');
  const lede = source => source.match(/<h1 id="title">.*?<\/h1>\s*<p>(.*?)<\/p>/s)?.[1];
  const englishLede = lede(await text(anatomyPath('en')));
  assert.ok(englishLede, 'English opening text');
  for (const locale of allEditions.slice(1)) {
    const own = lede(await text(anatomyPath(locale)));
    assert.ok(own && own !== englishLede, `${locale}: its own opening text`);
  }
  for (const locale of newerLocales) {
    assert.doesNotMatch((await text(anatomyPath(locale))).match(/<main\b.*<\/main>/s)[0], /[\u2013\u2014]/, `${locale}: no dashes`);
  }

  const english = (await text(anatomyPath('en'))).match(/<main\b.*<\/main>/s)[0];
  assert.doesNotMatch(english, /[\u2013\u2014]/, 'English copy uses no dashes');
  assert.match(english, /This note describes the breed\. It is not a report on Dog’s health\./);
  assert.match(english, /appearance isn’t a DNA test/);

  const script = await text('dog/anatomy/anatomy.js');
  assert.doesNotMatch(script, /\b(?:fetch|XMLHttpRequest|WebSocket|sendBeacon|localStorage|sessionStorage|indexedDB|cookie|clipboard|eval)\b/, 'anatomy.js stays local and stores nothing');
  const styles = await text('dog/anatomy/anatomy.css');
  assert.doesNotMatch(styles, /url\((?!\/dog\/vitruvian\/assets\/|assets\/)/, 'anatomy.css uses local pictures only');
  for (const picture of ['dog/anatomy/assets/breed-studies-2.webp', 'dog/vitruvian/assets/dog-lookalikes-watercolor.webp', 'dog/vitruvian/assets/vitruvian-dog-watercolor.webp']) {
    await assert.doesNotReject(() => readFile(path.join(root, picture)), picture);
  }
  assert.equal(sha256(await readFile(path.join(root, 'dog/anatomy/assets/breed-studies-2.webp'))), 'bceb69a1eb6014bd6177c74eadd067e6e8067f5dcae5cf73e05d7e3c5f3fa43a');
});

test('the old Vitruvian Dog address forwards to The Measure of Dog in ten editions', async () => {
  const sitemap = await text('sitemap.xml');
  const forward = await text('dog/vitruvian/forward.js');
  const land = (page, search) => {
    let replacement = null;
    const next = page.match(/<a id="next" href="([^"]+)">/)[1];
    vm.runInNewContext(forward, {
      URL,
      URLSearchParams,
      document: { getElementById: id => (id === 'next' ? { href: new URL(next, 'https://catnamed.dog/').href } : null) },
      location: { search, replace: value => { replacement = value; } }
    });
    return replacement;
  };
  for (const locale of editions) {
    const file = vitruvianPath(locale);
    const page = await text(file);
    const prefix = locale === 'en' ? '' : `${locale}/`;
    const notebook = `/${prefix}dog/vitruvian/measure/`;
    assert.ok(page.includes(`<link rel="canonical" href="https://catnamed.dog${notebook}">`), `${file}: canonical is the notebook`);
    assert.ok(page.includes(`<a id="next" href="${notebook}">`), `${file}: a plain link to the notebook`);
    assert.ok(page.includes(`<noscript><meta http-equiv="refresh" content="0;url=${notebook}"></noscript>`), `${file}: forwards without scripts`);
    assert.ok(page.includes('<script defer src="/dog/vitruvian/forward.js"></script>'), `${file}: forwarding script`);
    assert.ok(page.includes('<meta name="robots" content="noindex,follow">'), `${file}: not indexed`);
    assert.equal((page.match(/<script\b/g) ?? []).length, 1, `${file}: one script`);
    assert.doesNotMatch(page, /<nav\b|paw\/play|folio/, `${file}: nothing of the old page remains`);
    await text(notebookPath(locale));
    assert.equal(land(page, ''), `https://catnamed.dog${notebook}`, `${file}: lands on its notebook`);
    assert.ok(!sitemap.includes(`<loc>https://catnamed.dog/${prefix}dog/vitruvian/</loc>`), `${file}: left the sitemap`);
    for (const script of ['folio.js', 'traits.js', 'lookalikes.js']) {
      await assert.rejects(() => readFile(path.join(root, prefix, 'dog/vitruvian', script)), `${prefix}dog/vitruvian/${script} is gone`);
    }
  }
  // Old links in the ten newer languages carried ?reading=; they land on that language's notebook.
  const english = await text(vitruvianPath('en'));
  for (const locale of newerLocales) {
    const reading = locale.replace('zh-han', 'zh-Han');
    await text(notebookPath(locale));
    assert.equal(land(english, `?reading=${reading}`), `https://catnamed.dog/${locale}/dog/vitruvian/measure/`, `reading=${reading}`);
  }
  assert.equal(land(english, '?reading=pirate'), 'https://catnamed.dog/dog/vitruvian/measure/', 'a playful reading has no notebook of its own');
  assert.equal(land(await text(vitruvianPath('ar')), '?reading=de'), 'https://catnamed.dog/ar/dog/vitruvian/measure/', 'an Arabic link stays Arabic');
  assert.doesNotMatch(forward, /\b(?:fetch|XMLHttpRequest|WebSocket|sendBeacon|localStorage|sessionStorage|indexedDB|cookie|eval)\b/, 'forward.js only forwards');

  // The Meet Dog card reads in the ten newer languages: its three texts are in the reading table.
  const readings = await text('locale/readings-v1.js');
  const { src, dict } = JSON.parse(readings.slice(readings.indexOf('=') + 1).trim().replace(/;$/, ''));
  for (const sentence of ['The anatomy of one Dog', 'Blue eyes, folded ears, and the breeds people mistake her for, one feature at a time.', 'Take a closer look']) {
    const key = src.indexOf(sentence);
    assert.ok(key >= 0, sentence);
    assert.ok((await text(meetPath('en'))).includes(`>${sentence}<`), `Meet Dog shows: ${sentence}`);
    for (const [id, values] of Object.entries(dict)) {
      assert.equal(values.length, src.length, `${id}: table length`);
      assert.ok(values[key] && values[key] !== sentence, `${id}: ${sentence}`);
    }
  }
});

test('Paint and Build use the one shared header and menu, with their own switch and music inside the page', async () => {
  const files = (await allFiles()).filter(file => /(?:paint|build)-with-dog\/index\.html$/.test(file));
  assert.equal(files.length, 40);
  for (const file of files) {
    const source = await text(file);
    const headers = source.match(/<header[\s\S]*?<\/header>/g);
    assert.equal(headers.length, 1, file);
    assert.equal((headers[0].match(/<nav\b/g) || []).length, 1, file);
    assert.match(headers[0], /class="cnd-nav cnd-structured-nav"/, file);
    assert.match(headers[0], /<select id="languages"/, file);
    assert.doesNotMatch(headers[0], /id="(?:homeNav|paintNav|worldNav|music)"/, file);
    assert.doesNotMatch(source, /cnd-special-nav/, file);
    assert.match(source, /<\/header>\s*<div id="studioBar">[\s\S]*?id="homeNav"[\s\S]*?id="paintNav"[\s\S]*?id="worldNav"[\s\S]*?id="music"/, file);
  }
});

test('Every home page names all twenty editions to search engines', async () => {
  for (const edition of allEditions) {
    const file = edition === 'en' ? 'index.html' : `${edition}/index.html`;
    const tags = (await text(file)).match(/<link rel="alternate" hreflang="[^"]+"/g) || [];
    assert.equal(new Set(tags).size, 21, file);
  }
});

test('Perseus source links use the capitalization its server accepts', async () => {
  for (const file of (await allFiles()).filter(name => /\.(?:html|js)$/.test(name))) {
    assert.doesNotMatch(await text(file), /perseus[^"'\s]*(?::|%3A)GreekLit/, file);
  }
});

test('Philosophers note boxes say plainly what happens to a note, in every edition', async () => {
  const wordings = new Set();
  for (const edition of allEditions) {
    const file = edition === 'en' ? 'philosophers/index.html' : `${edition}/philosophers/index.html`;
    const boxes = [...(await text(file)).matchAll(/placeholder="([^"]+)"/g)].map(match => match[1]);
    assert.equal(boxes.length, 10, file);
    assert.equal(new Set(boxes).size, 1, file);
    assert.doesNotMatch(boxes[0], /preview|Vorschau|prévisualisation|prévia|предварительн|önizleme|पूर्वावलोकन|プレビュー|미리보기|预览|antaŭrigardo/i, file);
    wordings.add(boxes[0]);
  }
  assert.equal(wordings.size, 20);
});

test('Plate 01 keeps the official record and the margin note in all twenty notebooks', async () => {
  const seen = new Set();
  for (const edition of allEditions) {
    const file = `${edition === 'en' ? '' : `${edition}/`}dog/vitruvian/measure/index.html`;
    const record = JSON.parse((await text(file)).match(/^const record=(\[\[.*\]\]);$/m)[1]);
    assert.equal(record.length, 5, file);
    assert.ok(record.every(pair => pair.length === 2 && pair.every(line => line.trim())), file);
    seen.add(JSON.stringify(record));
  }
  assert.equal(seen.size, 20);
});
