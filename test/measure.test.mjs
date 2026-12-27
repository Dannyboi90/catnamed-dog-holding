import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const base=new URL('../',import.meta.url),read=p=>readFile(new URL(p,base),'utf8'),hash=(s,encoding='hex')=>createHash('sha256').update(s).digest(encoding);
const codes=['en','ar','es','fr','it','cs','hi','ur','ru','pt'],route=c=>(c==='en'?'':c+'/')+'dog/vitruvian/';
test('Measure preserves original locales, canonical pair, exact art and hashed offline script',async()=>{
 const sitemap=await read('sitemap.xml');
 for(const c of codes){const old=await read(route(c)+'index.html');assert(old.includes('<!-- measure:link -->'));assert(old.includes('href="/dog/vitruvian/measure/"'));assert(old.includes('href="/ar/dog/vitruvian/measure/"'));assert(old.includes('folio.js'));assert(old.includes('traits.js'));assert(old.includes('lookalikes.js'))}
 for(const c of ['en','ar']){const url='https://catnamed.dog/'+route(c)+'measure/',src=await read(route(c)+'measure/index.html'),script=src.match(/<script>([\s\S]*?)<\/script>/)?.[1];assert(script);assert(src.includes("script-src 'sha256-"+hash(script,'base64')+"'"));assert(src.includes("connect-src 'none'"));assert(src.includes('href="'+url+'"'));assert(sitemap.includes('<loc>'+url+'</loc>'));assert(src.includes('hreflang="en-US"'));assert(src.includes('hreflang="ar-SA"'));assert(src.includes('hreflang="x-default"'));assert.equal(JSON.parse(script.match(/const N=(\[[\s\S]*?\]);\n/)[1]).length,14);const image=Buffer.from(src.match(/data:image\/jpeg;base64,([A-Za-z0-9+/=]+)/)[1],'base64');assert.equal(hash(image),'cc637be30a02528bbbb4690fd8fe30fe1eeb94afd7ca9edc645c257a07b65362');assert(!/\b(fetch|XMLHttpRequest|WebSocket|sendBeacon|localStorage|sessionStorage|indexedDB)\s*\(/.test(script));assert(!src.includes('review edition'))}
});
