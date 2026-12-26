// Run from the repository root. Dependencies are isolated in tools/box.
const fs=require('node:fs'),path=require('node:path'),{parseHTML}=require('linkedom'),{buildSync}=require('esbuild')
const dict=require('./dictionary.json'),codes=Object.keys(dict),read=p=>fs.readFileSync(p,'utf8')
const write=(p,data)=>{fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,data)}
const site='https://catnamed.dog',home=c=>c==='en'?'/':'/'+c+'/'
const layout=read(__dirname+'/layout.tpl')
const tags=Object.fromEntries(codes.map(c=>[c,read('.'+home(c)+'index.html').match(/<html lang="(.*?)"/)[1]]))
const autonyms={en:'English',ar:'العربية',es:'Español',fr:'Français',it:'Italiano',cs:'Čeština',hi:'हिन्दी',ur:'اردو',ru:'Русский',pt:'Português', 'zh-hans':'简体中文','zh-hant':'繁體中文',ja:'日本語',ko:'한국어',de:'Deutsch',tr:'Türkçe',fa:'فارسی',la:'Latina',eo:'Esperanto',tok:'toki pona'}
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const css=layout.split('<style>')[1].split('</style>')[0].replace('/*FONTS*/',['fraunces-700','inter-400','inter-700'].map(t=>{let [n,w]=t.split('-');return '@font-face{font-family:'+n+';font-weight:'+w+';font-display:swap;src:url('+t+'.woff2) format("woff2")}'}).join('\n'))
write('box/box.css',css+read(__dirname+'/site.css'))
buildSync({entryPoints:[__dirname+'/app.js'],bundle:true,minify:true,outfile:'box/game.js',target:'es2020',legalComments:'inline'})
// Omit trailing spaces in generated GLSL source lines.
write('box/game.js',read('box/game.js').replace(/[ \t]+$/gm,''))
const tracks=require('./tracks.json')
const plates=read('box/plates.js').split('window.songs=')[0]
write('box/plates.js',plates+'window.songs='+JSON.stringify(tracks)+';\n')
for(const locale of codes){
 const [L,R,G,P,H,B,V,F,T,K,N]=dict[locale]
 if(!dict[locale].every((r,i)=>r.length===dict.en[i].length&&r.every(s=>!!s)))throw Error(locale)
 write('box/lang/'+locale+'.js','window.BOX_TEXT='+JSON.stringify(dict[locale])+';\n')
 const {document:d}=parseHTML(layout)
 const q=s=>d.querySelector(s),qs=s=>[...d.querySelectorAll(s)],t=(s,v)=>q(s).textContent=v,aria=(s,v)=>q(s).setAttribute('aria-label',v)
 q('#logo').outerHTML='<a dir="ltr" class="logo" id="logo" href="'+home(locale)+'" aria-label="'+escape(L[11])+' · catnamed.dog"><i>✦</i> catnamed.dog</a>'
 q('header .tools').insertAdjacentHTML('afterbegin','<select id="languages" aria-label="'+escape(L[10])+'">'+codes.map(c=>'<option dir="auto" lang="'+tags[c]+'" value="'+c+'"'+(c===locale?' selected':'')+'>'+autonyms[c]+'</option>').join('')+'</select>')
 aria('nav',L[0]);aria('#player',R[0]);aria('#musicPanel',R[0])
 q('#player').setAttribute('preload','none')
 t('#musicPanel h3',R[0]);t('#musicPanel .mini','The Box That Grew a Sail');t('#tunes legend',R[2])
 t('#quietTune b',R[13]);t('#volumeName',R[14]);aria('#songVolume',R[14])
 t('#localTune b',R[5]);t('.eyebrow',L[12])
 q('#cover').setAttribute('alt',N[24]);t('.copy p',L[6])
 if(locale!=='en'){
  const words=L[5].split(' '),last=words.length>2?words.pop():''
  q('h1').innerHTML=escape(words.join(' '))+(last?' <span>'+escape(last)+'</span>':'')
 }
 t('#shelf .kicker',L[1]+' / 25');t('#shelf h2',G[0]);aria('#filter',G[0])
 qs('#filter option').forEach((el,i)=>el.textContent=G[i+1])
 t('#paint h3',P[0])
 qs('#modes button').forEach((el,i)=>el.textContent=[G[16],P[1],P[2]][i])
 q('#custom label').firstChild.textContent=P[3]+' ';t('#blender summary',P[5]);q('#brushTools label').firstChild.textContent=P[8]+' ';qs('#brushTools label')[1].lastChild.textContent=' '+P[9]
 t('#brushTools .mini',H[2]);t('#world .kicker',L[2]+' / '+F[14])
 qs('#actions button').forEach((el,i)=>el.textContent=B[8+i])
 qs('#editor .between b')[1].textContent=B[12]
 t('#guest h3',L[0]);t('#guest p',V[1]);t('#guest p.mini',V[7]);t('#world .side > p',V[6]+' 01 · '+H[4])
 t('footer .wrap > span','Daniel Nader ✦ catnamed.dog')
 const buttons={paintCard:dict[locale][13][15],sceneCard:dict[locale][13][15],homeNav:L[7],paintNav:L[1],worldNav:L[2],music:'♫ '+R[0],mute:R[1],toggleSong:R[6],musicHelp:R[11],effects:R[8],loadSong:R[5],openPaint:L[8],openWorld:L[9],all:G[1],hang:G[13],numbers:G[16],peek:G[17],undo:G[18],redo:G[19],pick:P[4],takeMix:P[6],baseMix:P[7],backArt:P[10],match:P[11],hint:P[12],erase:P[13],sail:P[14],saveArt:P[15],clear:P[16],rename:B[0],visit:B[1],center:B[3],day:B[4],pause:R[7],snap:B[7],worldHint:V[0],chosen:K[0],normal:G[17],recolor:B[13],rotate:B[14],wUndo:G[18],wRedo:G[19],reset:B[15],closeDog:B[17],pet:B[18],fetch:B[19],dance:B[20],tour:B[21],toEasel:L[1],newArt:B[23],storage:F[3],download:F[0],upload:F[1],help:F[2],yes:F[7],no:F[8]}
 for(const [id,v] of Object.entries(buttons))t('#'+id,v)
 const labels={prev:G[11],next:G[12],art:H[5],less:G[14],more:G[15],mixA:F[10]+' A',mixB:F[10]+' B',amount:F[13],places:B[24],left:F[11],right:F[12],far:G[14],near:G[15],category:B[16],dye:B[12],myName:B[0]}
 for(const [id,v] of Object.entries(labels))aria('#'+id,v)
 q('#home').setAttribute('role','main')
 qs('script').forEach(s=>s.remove())
 const lang=tags[locale],dir=['ar','fa','ur'].includes(locale)?'rtl':'ltr'
 for(let n of [1,2]){
 const slug=['','paint-with-dog/','build-with-dog/'][n],url=site+home(locale)+slug
 const title=escape(L[n])+' | catnamed.dog',desc=escape(L[n+2])
 q('#home').hidden=n===2;q('#world').hidden=n===1
 t('#worldName',T[0])
 t('#album',n===1?'The Box That Grew a Sail':L[2])
 q('#album').lang=n===1?'en-US':lang
 q('#radioList').innerHTML=tracks.slice(2).map((_,i)=>{
  const song=tracks[(n===1?0:2)+i]
  const hidden=n===1&&i>=2
  return '<label class="tune"'+(hidden?' hidden':'')+'><input type="radio" name="tune" value="'+i+'"'+(hidden?' disabled':'')+'><img alt=""><span><b lang="en-US" dir="ltr">'+(hidden?'':escape(song.name))+'</b><small>'+(hidden?'':escape(R[song.caption]))+'</small></span><small dir="ltr">'+(hidden?'':song.time)+'</small></label>'
 }).join('')
 const page='<!doctype html>\n<html lang="'+lang+'" dir="'+dir+'" data-locale="'+locale+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+
 '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'self\'; style-src \'self\' \'unsafe-inline\'; img-src \'self\' data: blob:; media-src \'self\' blob:; font-src \'self\'; connect-src \'none\'; object-src \'none\'; base-uri \'none\'; form-action \'none\'">'+
 '<title>'+title+'</title><meta name="description" content="'+desc+'"><link rel="canonical" href="'+url+'">'+
 '<meta property="og:title" content="'+title+'"><meta property="og:description" content="'+desc+'"><meta property="og:url" content="'+url+'"><meta property="og:image" content="'+site+'/box/pictures/'+(n===1?'01':'25')+'.webp">'+
 codes.map(c=>'<link rel="alternate" hreflang="'+tags[c]+'" href="'+site+home(c)+slug+'">').join('')+
 '<link rel="alternate" hreflang="x-default" href="'+site+'/'+slug+'"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="stylesheet" href="/box/box.css?v=studio-3">'+
 ['lang/'+locale,'plates','game'].map(s=>'<script defer src="/box/'+s+'.js?v=with-dog-studio-3"></script>').join('')+'</head>'+d.body.outerHTML+'</html>\n'
 write('.'+home(locale)+slug+'index.html',page)
 // Older bookmarks share this origin, including saved paintings, worlds and radio preferences.
 const legacy = n===1?'paintbox/':'pocket-worlds/'
 const next = home(locale)+slug
 const forward = '<!doctype html>\n<html lang="'+lang+'" dir="'+dir+'"><head><meta charset="utf-8">'+
  '<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow">'+
  '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'self\'; base-uri \'none\'; object-src \'none\'; form-action \'none\'">'+
  '<link rel="canonical" href="'+url+'"><title>'+title+'</title>'+
  '<script defer src="/box/forward.js"></script><noscript><meta http-equiv="refresh" content="0;url='+next+'"></noscript>'+
  '</head><body><main><a id="next" href="'+next+'">'+title+'</a></main></body></html>\n'
 write('.'+home(locale)+legacy+'index.html',forward)
 }
}
