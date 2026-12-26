import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const locales = JSON.parse(read('tools/box/dictionary.json'));
const games = ['paintbox', 'pocket-worlds'];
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
    assert.deepEqual(rows.map(row => row.length), [13,13,20,18,10,26,12,21,5,58,25,25,12]);
    assert(rows.flat().every(text => typeof text === 'string' && text.trim()));
    for (const slug of games) {
      const path = prefix + slug + '/';
      const url = site + path;
      for (const block of ['nav','tiles']) {
        const fragment = home.split('<!-- play:'+block+' -->')[1].split('<!-- /play:')[0];
        assert.equal(fragment.split('href="'+url+'"').length,2,path+' '+block);
      }
      const page = read(path + 'index.html');
      assert(page.includes('<html lang="'+lang+'" dir="'+(['ar','ur','fa'].includes(locale)?'rtl':'ltr')+'"'),path);
      assert(page.includes('<link rel="canonical" href="'+url+'">'),path);
      assert.equal((page.match(/rel="alternate"/g)||[]).length,21);
      assert(page.includes('src="/box/lang/'+locale+'.js"'));
      assert(!/Private play edition|autoplay|\/tmp\//.test(page));
    }
  }
});
test('Both tracks, 25 numbered pictures and notices ship with the games', () => {
  const env = {window:{}};
  vm.runInNewContext(read('box/plates.js'),env);
  const {plates,songs} = env.window;
  assert.equal(plates.length,25);
  assert.equal(songs.length,2);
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
