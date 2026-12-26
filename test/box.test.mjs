import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const locales = JSON.parse(read('tools/box/dictionary.json'));
const games = ['paint-with-dog', 'build-with-dog'];
const site = 'https://catnamed.dog/';
test('Every homepage links both games in the menu and gallery', () => {
  assert.equal(Object.keys(locales).length,20);
  for (const [locale, rows] of Object.entries(locales)) {
    const prefix = locale === 'en' ? '' : locale + '/';
    const home = read(prefix + 'index.html');
    const lang = home.match(/<html lang="(.*?)"/)[1];
    const env = {window:{}};
    vm.runInNewContext(read('box/lang/'+locale+'.js'), env);
    assert.equal(JSON.stringify(env.window.BOX_TEXT), JSON.stringify(rows));
    assert.deepEqual(rows.map(row => row.length), [13,21,20,18,10,26,12,21,5,58,25,25,12,18]);
    assert(rows.flat().every(text => typeof text === 'string' && text.trim()));
    for (const slug of games) {
      const path = prefix + slug + '/';
      const url = site + path;
      for (const block of ['nav','tiles']) {
        const fragment = home.split('<!-- play:'+block+' -->')[1].split('<!-- /play:')[0];
        assert.equal(fragment.split('href="'+url+'"').length,2,path+' '+block);
      }
      const old = slug === 'paint-with-dog' ? 'paintbox/' : 'pocket-worlds/';
      const forward = read(prefix + old + 'index.html');
      assert(forward.includes('<link rel="canonical" href="'+url+'">'));
      assert(forward.includes('id="next" href="/'+path+'"'));
      assert(forward.includes('noindex,follow'));
      assert(forward.includes('url=/'+path+'"'));
      assert(forward.includes('src="/box/forward.js"'));
      const page = read(path + 'index.html');
      const name = rows[0][games.indexOf(slug)+1];
      assert(page.includes('<title>'+name+' | catnamed.dog</title>'));
      assert(page.includes('property="og:title" content="'+name+' | catnamed.dog"'));
      assert(page.includes('<html lang="'+lang+'" dir="'+(['ar','ur','fa'].includes(locale)?'rtl':'ltr')+'"'),path);
      assert(page.includes('<link rel="canonical" href="'+url+'">'),path);
      assert.equal((page.match(/rel="alternate"/g)||[]).length,21);
      assert(page.includes('src="/box/lang/'+locale+'.js?'));
      assert(page.includes('id="quietTune"'));
      assert(page.includes('id="songVolume"'));
      const audioTag = page.match(/<audio[^>]*>/)[0];
      assert.match(audioTag,/\bloop\b/);
      assert.match(audioTag,/\bhidden\b/);
      assert.doesNotMatch(audioTag,/\bcontrols\b/);
      assert.doesNotMatch(page,/<a [^>]+(?:download|\.mp3)/i);
      assert(!/Private play edition|autoplay|\/tmp\//.test(page));
    }
  }
});
test('Both soundtracks, 25 numbered pictures and notices ship with the games', () => {
  const env = {window:{}};
  vm.runInNewContext(read('box/plates.js'),env);
  const {plates,songs} = env.window;
  assert.equal(plates.length,25);
  assert.equal(songs.length,8);
  for (const plate of plates) {
    assert.equal(plate.palette.length,14);
    assert(plate.parts.length);
    assert.match(plate.src,/^\/box\/pictures\/\d\d\.webp$/);
    assert(readFileSync(new URL('..'+plate.src,import.meta.url)).length>0);
  }
  assert.equal(new Set(plates.map(p=>p.src)).size,25);
  for (const song of songs) assert(readFileSync(new URL('..'+song.src,import.meta.url)).length>0);
  assert.match(read('box/NOTICES.txt'),/MIT License/);
});

test('Workshop effects and illustrations ship locally in all 20 editions', () => {
  for (const key of ['swish','water','dab','wood','spray','paper','twirl','paw']) {
    const f = readFileSync(new URL('../box/workshop/'+key+'.mp3',import.meta.url));
    assert.ok(f.length > 2000 && f.length < 50000, key);
  }
  for (const key of ['build','paint','day','dusk','night']) {
    const f = readFileSync(new URL('../box/workshop/'+key+'.webp',import.meta.url));
    assert.equal(f.toString('ascii',8,12),'WEBP');
  }
  for (const [code,rows] of Object.entries(locales)) {
    const prefix = code === 'en' ? '' : code+'/';
    assert.ok(rows[13].every(s=>s.trim()));
    for (const slug of games) {
      const page=read(prefix+slug+'/index.html');
      assert.ok(page.includes('id="tips"'));
      for (const id of ['sceneCard','paintCard']) {
        const button = page.match(new RegExp('<button[^>]*id="'+id+'"[^>]*>([^<]+)</button>'));
        assert.equal(button?.[1],rows[13][15]);
      }
    }
  }
});
