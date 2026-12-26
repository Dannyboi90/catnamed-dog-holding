// Run from the repository root with node tools/publish-homepages.mjs.
import {readFile, writeFile, mkdir} from 'node:fs/promises';
import {dirname} from 'node:path';
import {createHash} from 'node:crypto';

function buildHomePages(home, data, editionScript, hash, noteMenus) {
  const site='https://catnamed.dog/';
  const words=JSON.parse(editionScript.match(/const words=(.+?),entries=/)[1]);
  const entries=JSON.parse(editionScript.match(/,entries=(.+);/)[1]);
  const editions=entries.filter(([id])=>Object.hasOwn(data.dict,id));
  const page=id=>site+id.toLowerCase()+'/';
  const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const banners=JSON.parse(editionScript.match(/const badges=(.+);/)[1]);
  const menuRE=/<details class="cnd-lang cnd-language-picker"[^>]*>[\s\S]*?<\/details>/;
  const playBlocks = home.match(/<!-- play:(nav|tiles) -->[\s\S]*?<!-- \/play:\1 -->/g) || [];
  const template=home
    .replace(/<!-- name-ribbon -->[\s\S]*?<!-- \/name-ribbon -->/g,'')
    .replace(/<!-- editions:start -->[\s\S]*?<!-- editions:end -->/g,'');
  const englishMenu=template.match(menuRE)[0];
  const block=s=>'<!-- editions:start -->'+s+'<!-- editions:end -->';
  const alternates=editions.map(([id])=>'<link rel="alternate" hreflang="'+id+'" href="'+page(id)+'">').join('');
  const links=selected=>editions.map(([id,name])=>'<li data-edition-link><a lang="'+id+'" dir="auto" href="'+page(id)+'"'+(id===selected?' aria-current="page"':'')+'>'+esc(name)+'</a></li>').join('');
  const withLinks=template.replace('<link rel="alternate" hreflang="x-default"',block(alternates)+'<link rel="alternate" hreflang="x-default"');
  const pages={'index.html':withLinks.replace(menuRE,englishMenu.replace('</ul>',block(links('en'))+'</ul>'))};
  for(const [id,name] of editions) {
    const v=data.dict[id], title=esc(v[4]), url=page(id), dir=id==='fa'?'rtl':'ltr';
    const strings=new Map(data.src.map((s,i)=>[s,v[i]]));
    const [head,body]=withLinks.split('<body class="field-home">');
    const story=field[id];
    if(!story || story.length!==4)throw new Error('Missing story for '+id);
    for(const [i,key] of field.en.entries())strings.set(key,story[i]);
    strings.set('A Seven by Nine Labs project by Daniel Nader.',v[38]);
    const schema=head.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1];
    const graph=JSON.parse(schema);
    const web=graph['@graph'].find(x=>x['@type']==='WebPage');
    Object.assign(web,{'@id':url+'#webpage',url,name:v[212],inLanguage:id,description:v[37]});
    const json=JSON.stringify(graph).replaceAll('<','\\u003c');
    const localizedHead=head
      .replace('<html lang="en-US">','<html lang="'+id+'" dir="'+dir+'" data-reading="'+id+'" data-edition-home>')
      .replace(schema,()=>json)
      .replace(/'sha256-[^']+'/,"'sha256-"+hash(json)+"'")
      .replace(/<title>[^<]*<\/title>/,()=>'<title>'+title+'</title>')
      .replace(/<meta property="og:title" content="[^"]*">/,()=>'<meta property="og:title" content="'+title+'">')
      .replaceAll('content="A personal home for Dog, AI curiosity, and small experiments."','content="'+esc(v[37])+'"')
      .replace('<meta property="og:url" content="'+site+'">','<meta property="og:url" content="'+url+'">')
      .replace('<link rel="canonical" href="'+site+'">','<link rel="canonical" href="'+url+'">')
      .replace('</head>','<link rel="stylesheet" href="/locale/editions.css?v=homes3"></head>');
    const menu=englishMenu
      .replace('lang="en-US" dir="ltr"','lang="'+id+'" dir="'+dir+'"')
      .replace(' aria-current="page"','')
      .replace(/<summary.*?<\/summary>/,()=>'<summary aria-label="'+esc(v[2])+' · '+esc(name)+'"><span lang="'+id+'">'+esc(name)+'</span><span aria-hidden="true">▾</span></summary>')
      .replace('<ul aria-label="Language">','<ul aria-label="'+esc(v[2])+'">')
      .replace('</ul>',links(id)+'</ul>');
    const playSource = body
      .replace(/<details class="paw-menu">[\s\S]*?<\/details>/, '<!-- field-notes -->')
      .replace(/<!-- play:(nav|tiles) -->[\s\S]*?<!-- \/play:\1 -->/g,(_,k)=>'<!-- games-'+k+' -->');
    const gameCopy=boxWords[id.toLowerCase()][0];
    const translatePlay=html=>html.replace(/>([^<>]+)</g,(m,label)=>{
      const i=boxWords.en[0].indexOf(label);
      return i<0?m:'>'+esc(gameCopy[i])+'<';
    }).replaceAll(site,url);
    const translatedBody=playSource
      .replace(menuRE,'<!-- menu -->')
      .replace(/<h1 id="hero-title">.*?<\/h1>/,'<!-- title -->')
      .replace(/(alt|aria-label)="([^"]+)"/g,(m,k,s)=>strings.has(s)?k+'="'+esc(strings.get(s))+'"':m)
      .replace(/>([^<>]+)</g,(m,txt)=>{
        const key=txt.trim().replace(/\s+/g,' ');
        if(!key||key==='catnamed.dog'||key==='Dog'||key==='·')return m;
        if(!strings.has(key))throw new Error('Missing homepage string '+key);
        return '>'+txt.replace(txt.trim(),()=>esc(strings.get(key)))+'<';
      })
      .replace(/href="(https:\/\/(?:catnamed\.dog|room\.catnamed\.dog|studio\.catnamed\.dog)\/[^"]*|\/)"/g,(m,href)=>{
        const [path,fragment]=href.split('#');
        const dest=path===site||path==='/'?url:path+'?reading='+id;
        return 'href="'+dest+(fragment?'#'+fragment:'')+'"';
      })
      .replace('<!-- field-notes -->',()=>noteMenus[id])
      .replace('<!-- games-nav -->',()=>translatePlay(playBlocks[0]))
      .replace('<!-- games-tiles -->',()=>translatePlay(playBlocks[1]))
      .replace('<!-- menu -->',()=>menu)
      .replace('<!-- title -->',()=>'<h1 id="hero-title">'+esc(v[212]).replace(/\bDog\b/,'<span>Dog</span>')+'</h1>')
      .replace('</nav>',()=>'<a class="cnd-link" data-lab-entry href="'+site+'language-lab/?lang='+id+'&amp;sample='+id+'">'+esc(words[id].split('|')[0])+'</a></nav>')
      .replace('</header>',()=>'</header><div class="reading-note"><span>'+esc(name)+' · '+esc(banners[id])+'</span><a lang="en-US" href="/">English</a></div>');
    pages[id.toLowerCase()+'/index.html']=localizedHead+'<body class="field-home">'+translatedBody;
  }
  return pages;
}

const read=path=>readFile(path,'utf8');
const translations=await read('locale/readings-v1.js');
const data=JSON.parse(translations.slice(translations.indexOf('=')+1).trim().replace(/;$/,''));
const field=JSON.parse(await read('tools/field-home.json'));
const boxWords=JSON.parse(await read('tools/box/dictionary.json'));
// Use the translated nine-note menu, including its direct routes and reading links.
const noteMenus = {};
for (const id of Object.keys(data.dict)) {
  const path = 'inside-dogs-head/hello/' + id.toLowerCase() + '/';
  const source = await read(path + 'index.html');
  const menu = source.match(/<details class="paw-menu">[\s\S]*?<\/details>/)?.[0];
  if (!menu || (menu.match(/<a href=/g) || []).length !== 9) throw Error('Missing note links for ' + id);
  noteMenus[id] = menu.replace(/ aria-current="page"/g, '')
    .replace(/href="([^"]+)"/g, (_, target) => 'href="' + new URL(target, 'https://catnamed.dog/' + path).href + '"');
}
const results=buildHomePages(await read('index.html'),data,await read('locale/editions.js'),
  s=>createHash('sha256').update(s).digest('base64'),noteMenus);
for(const [path,content] of Object.entries(results)){
  await mkdir(dirname(path),{recursive:true});
  await writeFile(path,content);
}

await import('./build-name.mjs');

await import('./build-inspection.mjs');
