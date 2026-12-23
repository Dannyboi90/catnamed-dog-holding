// From the main site root, run node tools/publish-homepages.mjs to refresh the story as well.
import {createHash} from 'node:crypto';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
const read=file=>readFile(file,'utf8');
const html=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const copy=JSON.parse(await read('tools/name-story.json'));
const codes=Object.keys(copy);
const domain='https://catnamed.dog/';
const prefix=id=>id==='en'?'':id.toLowerCase()+'/';
const page=id=>prefix(id)+'whats-in-a-name/';
const url=id=>domain+page(id);
const get=(s,re)=>{const hit=s.match(re);if(!hit)throw Error('No match for '+re);return hit[0]};
const put=(s,from,to)=>{if(!s.includes(from))throw Error('Missing '+from.slice(0,45));return s.replace(from,()=>to)};
const css='<link rel="stylesheet" href="/field/name.css">';
const js='<script defer src="/field/name.js"></script>';
const shared='<link rel="stylesheet" href="/field/site.css">';
const decorate=s=>s.includes(css)?s:put(s,shared,shared+css);
const tagged=(id,s)=>'<!-- name-'+id+' -->'+s+'<!-- /name-'+id+' -->';
const clean=s=>s.replace(/<!-- name-(\w+) -->[\s\S]*?<!-- \/name-\1 -->/g,'');
// Register the controls before the first family photos arrive. Pin only
// the exact bytes of our local controller in each Meet Dog page's policy.
const controls=(await read('dog/family-tree.js')).replaceAll('\r\n','\n');
if (/<\/script/i.test(controls)) throw Error('Unexpected closing script tag');
const hash=createHash('sha256').update(controls).digest('base64');
const tree=tagged('tree','<script id="family-controls">'+controls+'</script>');
function prepareFamily(s) {
 const policy=get(s,/script-src 'self'(?: 'sha256-[a-zA-Z0-9+/=]+')?;/);
 const section=get(s,/<section id="family"[^>]*>/);
 s=put(s,policy,"script-src 'self' 'sha256-"+hash+"';");
 s=s.replace('<script src="/dog/family-tree.js" defer></script>','');
 s=s.replace('<article class="panel" id="litter">','<article class="panel" id="litter" hidden>');
 return put(s,section,section+tree);
}
const storyLink=(id,c)=>'<a class="name-link" href="'+url(id)+'"><span>'+c.title+'</span><span aria-hidden="true" class="turn-arrow">→</span></a>';
const alternate=codes.map(k=>'<link rel="alternate" hreflang="'+k+'" href="'+url(k)+'">').join('\n')+
 '\n<link rel="alternate" hreflang="x-default" href="'+url('en')+'">';
const cssList=['site-chrome/site-chrome','site-chrome/global','locale/bilingual','locale/languages','field/fonts','field/site','field/name','paw/play','paw/play-a11y','locale/editions'];
const styles=cssList.map(f=>'<link rel="stylesheet" href="/'+f+'.css">').join('');
const scripts='<script defer src="/paw/play.js"></script><script defer src="/paw/play-a11y.js"></script>'+js;
const rule='<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'self\'; style-src \'self\' \'unsafe-inline\'; img-src \'self\'; media-src \'self\'; font-src \'self\'; connect-src \'none\'; object-src \'none\'; base-uri \'none\'; form-action \'none\'; frame-src \'none\'; worker-src \'none\'">';
const img=(name,alt,w,h,attrs='')=>'<img src="/field/'+name+'.webp" width="'+w+'" height="'+h+'" alt="'+alt+'" '+attrs+'>';
const familyPreview=img('family','',1254,1254,'loading="lazy"');
const navArrows='<span aria-hidden="true" class="turn-arrow">→</span>';
const lookup=Object.fromEntries(codes.slice(10).map(k=>[k,[copy[k].title,copy[k].familyAlt]]));
for(const id of codes){
 const c=Object.fromEntries(Object.entries(copy[id]).map(([k,v])=>[k,html(v)]));
 if(Object.keys(c).length!==14||Object.values(c).some(x=>!x))throw Error('Unfinished story '+id);
 const homeFile=prefix(id)+'index.html';
 let home=decorate(clean(await read(homeFile)));
 const teaser='<a class="name-ribbon" href="'+url(id)+'">'+img('kitten','',650,815,'loading="lazy"')+
  '<span><strong>'+c.title+'</strong><span>'+c.wish+'</span></span>'+navArrows+'</a>';
 const start='<section id="creations">';
 home=put(home,start,tagged('ribbon',teaser)+start);
 await writeFile(homeFile,home);
 const root=get(home,/<html [^>]+>/);
 const extra=root.includes('data-edition-home');
 const homePicker=get(home,/<details class="cnd-lang cnd-language-picker"[\s\S]*?<\/details>/);
 const picker=homePicker.replace(/href="https:\/\/catnamed\.dog\/([a-z-]+\/)?"/gi,(_,code)=>'href="'+domain+(code||'')+'whats-in-a-name/"');
 const head=get(home,/<a class="cnd-skip"[\s\S]*?<\/header>/).replace(homePicker,()=>picker)
  .replace(/(<a class="cnd-link"[^>]*?) aria-current="page"/,'$1');
 const note=extra?get(home,/<div class="reading-note">.*?<\/div>/).replace('href="/"','href="'+url('en')+'"'):'';
 const foot=get(home,/<footer class="cnd-footer">.*?<\/footer>/s).replace('href="/"','href="'+domain+prefix(id)+'"');
 const family=get(head,/<a class="cnd-link" href="[^"]*#family">[^<]*<\/a>/);
 const familyHref=get(family,/href="[^"]+"/);
 const familyLabel=family.replace(/<[^>]*>/g,'');
 const meet=get(head,/<a class="cnd-link" href="https:\/\/catnamed\.dog\/(?:\w+\/)?dog\/(?:\?reading=[^"]*)?">[^<]*<\/a>/);
 const doc='<!doctype html>'+root+'<head><meta charset="utf-8">'+rule+
 '<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="referrer" content="no-referrer">'+
 '<title>'+c.title+' | catnamed.dog</title><meta name="description" content="'+c.wish+' '+c.catch+' '+c.turn+'">'+
 '<meta property="og:type" content="article"><meta property="og:title" content="'+c.title+'"><meta property="og:description" content="'+c.wish+' '+c.turn+
 '"><meta property="og:url" content="'+url(id)+'"><meta property="og:image" content="'+domain+'field/kitten.webp"><meta property="og:image:alt" content="'+c.kittenAlt+'">'+
 '<link rel="icon" href="/field/tab.svg" type="image/svg+xml"><link rel="canonical" href="'+url(id)+'">'+alternate+'\n'+styles+scripts+
 '</head><body class="name-page">'+head+note+
 '<main class="name-main" id="main-content" tabindex="-1"><article class="name-letter">'+
 '<div class="name-opening"><div class="name-start"><p class="name-byline"><bdi lang="en-US" dir="ltr">Daniel Nader</bdi></p>'+
 '<h1>'+c.title+'</h1><p class="name-wish">'+c.wish+'</p><p>'+c.catch+'</p><p class="name-turn">'+c.turn+'</p></div>'+
 '<figure class="name-polaroid"><a href="/field/first.webp" class="name-open" aria-label="'+c.full+'" aria-haspopup="dialog">'+
 img('kitten',c.kittenAlt,650,815,'fetchpriority="high"')+'<span aria-hidden="true">⤢</span></a><figcaption>'+c.caption+'</figcaption></figure></div>'+
 '<div class="name-middle"><div class="name-stars" aria-hidden="true">✦</div><p>'+c.detail+'</p><p>'+c.love+'</p>'+
 '<h2>'+c.name+'</h2></div><div class="name-aside">'+img('blanket',c.sleepAlt,1536,2048,'loading="lazy"')+
 '<p>'+c.after+'</p></div><div class="name-links">'+meet.replace('class="cnd-link"','class="name-back"')+
 '<a class="name-next" '+familyHref+'>'+familyPreview+'<span>'+familyLabel+'</span>'+navArrows+'</a></div>'+
 '</article></main><dialog id="name-photo" aria-label="'+c.caption+'"><form method="dialog"><button type="submit" autofocus aria-label="'+c.close+'">×</button></form>'+
 img('first',c.kittenAlt,768,1024,'loading="lazy"')+'</dialog>'+foot+'</body></html>\n';
 await mkdir(page(id),{recursive:true});
 await writeFile(page(id)+'index.html',doc);
 if(extra)continue;
 const meetFile=prefix(id)+'dog/index.html';
 let bio=decorate(clean(await read(meetFile)));
 const intro=get(bio,/<section id="family"[^>]*><div class="sectionintro">[\s\S]*?<\/p>/);
 const box='<div class="name-portrait">'+img('family',c.familyAlt,1254,1254,'loading="lazy"')+'</div>';
 bio=put(bio,intro,intro+tagged('art',box+storyLink(id,c)));
 const more=get(bio,/<h2 id="more-title">[\s\S]*?<\/p>/);
 bio=put(bio,more,more+tagged('more',storyLink(id,c)));
 if(id==='en'){
  bio=put(bio,'</head>',tagged('dictionary','<meta name="name-editions" content="'+html(JSON.stringify(lookup))+'">'+js)+'</head>');
 }
 await writeFile(meetFile,prepareFamily(bio));
}
console.log('Updated '+codes.length+' stories, home links and family introductions.');
