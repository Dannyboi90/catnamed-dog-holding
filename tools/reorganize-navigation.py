from pathlib import Path
from bs4 import BeautifulSoup as BS
from urllib.parse import urlsplit, urljoin
import sys,re,copy,json,collections,base64,hashlib
root=Path(sys.argv[1]).resolve()
locales='en ar es fr it pt cs hi ur ru tr de fa ko ja zh-hans zh-hant eo la tok'.split()
labs=dict(zip(locales,['Language Lab','مختبر اللغة','Laboratorio de idiomas','Laboratoire de langues','Laboratorio linguistico','Laboratório de idiomas','Jazyková laboratoř','भाषा प्रयोगशाला','زبان کی تجربہ گاہ','Языковая лаборатория','Dil Laboratuvarı','Sprachlabor','آزمایشگاه زبان','언어 실험실','言語ラボ','语言实验室','語言實驗室','Lingva laboratorio','Laboratorium linguarum','tomo sona toki']))
def soup(s):return BS(s,'html.parser')
def node(s):return soup(s).find()
def clone(x):return copy.deepcopy(x)
def route(a):return urlsplit(a.get('href',''))
def group(kind,label,links):
 t=node('<details class="cnd-structured-group" data-cnd-group="'+kind+'"><summary></summary><div></div></details>');t.summary.string=label
 for a in links:
  a=clone(a);a.attrs.pop('class',None);a.attrs.pop('aria-current',None);t.div.append(a)
 return t
js=(root/'site-chrome/navigation-groups.js').read_text()
expected=json.loads(re.search(r'const localized=(\{.*?\}),footLabels=',js,re.S).group(1))

def verify_groups(n,l,where):
 for kind,v in expected[l].items():
  groups=n.select('[data-cnd-group="'+kind+'"]')
  if len(groups)!=1:raise ValueError(f'{where}: expected one {kind} group, got {len(groups)}')
  g=groups[0];sm=g.find('summary',recursive=False)
  links=[{'label':a.get_text(strip=True),'href':a.get('href')} for a in g.select('a')]
  if not sm or sm.get_text(strip=True)!=v['label'] or links!=v['links']:raise ValueError(f'{where}: {l}/{kind} groups disagree with approved mapping')

def canonical(l):
 p=root/(l+'/index.html' if l!='en' else 'index.html')
 n=soup(p.read_text()).select_one('nav.cnd-nav')
 if not n:raise ValueError(f'{p}: missing canonical navigation')
 if n.select_one('[data-cnd-group]'):
  verify_groups(n,l,p)
  for a in n.select('a'):a.attrs.pop('aria-current',None)
  return n
 n['class']=['cnd-nav','cnd-structured-nav'];d=n.find_all('a',recursive=False)
 meet=next(a for a in d if route(a).path.endswith('/dog/') and not route(a).fragment)
 fam=next(a for a in d if route(a).fragment=='family')
 room=next(a for a in d if route(a).hostname=='room.catnamed.dog')
 atelier=next(a for a in d if route(a).hostname=='studio.catnamed.dog')
 play=n.select_one('.box-menu');learn=n.select_one('.learning-menu')
 salon=next(a for a in learn.find_all('a') if route(a).path.endswith('/salon/'))
 meet.replace_with(group('meet',meet.get_text(strip=True),[meet,fam]));fam.extract()
 play.replace_with(group('play',play.summary.get_text(strip=True),play.find_all('a')+[room,atelier,salon]));room.extract();atelier.extract();salon.extract()
 learn.replace_with(group('learn',learn.summary.get_text(strip=True),learn.find_all('a')))
 for a in n.select('[data-lab-entry],.lab-destination'):a.extract()
 for a in n.find_all('a'):a.attrs.pop('aria-current',None)
 verify_groups(n,l,p)
 return n
navs={l:canonical(l) for l in locales}
def lang(s):
 m=re.search(r'<html[^>]*\blang="([^"]+)"',s);l=m.group(1).lower() if m else 'en'
 return l if l in navs else l.split('-')[0] if l.split('-')[0] in navs else 'en'
def footer(n,l):
 n=clone(n);n.attrs={'class':'cnd-footer-nav','aria-label':n.get('aria-label','Site navigation')}
 for x in n.select('a'):x.attrs.pop('class',None);x.attrs.pop('aria-current',None)
 a=node('<a class="cnd-lab-fallback"></a>');code={'zh-hans':'zh-Hans','zh-hant':'zh-Hant'}.get(l,l);a['href']='https://catnamed.dog/language-lab/?lang='+code+'&sample='+code;a.string=labs[l];n.append(a)
 return '<div class="cnd-footer-directory">'+str(n).replace('class="paw-menu"','class="cnd-structured-group" data-cnd-group="notes"')+'</div>'
# Light wordmarks that shipped inside notebooks and have since been replaced. The first carried a gold star beside Dog.
superseded_wordmarks={'d2d58fbe782de4acade576c559e80addce6352dc655088a70b9fbce6c1195a6e'}
if hashlib.sha256((root/'field/light.svg').read_bytes()).hexdigest() in superseded_wordmarks:raise ValueError('field/light.svg is a superseded wordmark; restore the approved asset first')

def notebook_brand(s,p,l):
 if '/measure/' not in str(p):return s
 home=navs[l].find('a',recursive=False)['href']
 logo=base64.b64encode((root/'field/light.svg').read_bytes()).decode('ascii')
 desired='<a class="cnd-notebook-brand" href="'+home+'"><img src="data:image/svg+xml;base64,'+logo+'" width="2120" height="610" alt="catnamed.dog"></a>'
 plain='<b>catnamed<i>.dog</i></b>'
 if s.count(plain)==1:return s.replace(plain,desired,1)
 if s.count(desired)==1:return s
 embedded=re.findall(r'<a class="cnd-notebook-brand" href="'+re.escape(home)+r'"><img src="data:image/svg\+xml;base64,([A-Za-z0-9+/=]+)" width="2120" height="610" alt="catnamed\.dog"></a>',s)
 if len(embedded)==1 and hashlib.sha256(base64.b64decode(embedded[0])).hexdigest() in superseded_wordmarks:return s.replace(embedded[0],logo,1)
 raise ValueError(f'{p}: notebook wordmark does not match expected plain or approved asset')
def patch(s,p):
 l=lang(s);n=navs[l];before=s;s=notebook_brand(s,p,l)
 if 'data-cnd-reorganized' in s:
  if '/measure/' in str(p):
   inline='<style data-cnd-reorganized>'+(root/'site-chrome/navigation-groups.css').read_text()+'</style>'
   if len(re.findall(r'<style data-cnd-reorganized>.*?</style>',s,re.S))!=1:raise ValueError(f'{p}: expected exactly one embedded navigation stylesheet')
   s=re.sub(r'<style data-cnd-reorganized>.*?</style>',lambda _:inline,s,count=1,flags=re.S)
  return s,'already' if before==s else 'updated'
 h=re.search(r'<header\b.*?</header>',s,re.S)
 if h:
  hx=h.group()
  if any('class="'+c+'"' in hx for c in ['cnd-header','mast','learning-chrome']):
   old=re.search(r'<nav\b.*?</nav>',hx,re.S)
   if not old:return s,'unmatched'
   cur=soup(old.group()).select('a[aria-current="page"]');nn=clone(n)
   u='https://catnamed.dog/'+p.relative_to(root).parent.as_posix().strip('.')+'/'
   existing={urljoin(u,a.get('href','')) for a in cur}
   for a in nn.select('a'):
    if urljoin(u,a.get('href','')) in existing:a['aria-current']='page'
   hx=hx[:old.start()]+str(nn)+hx[old.end():];s=s[:h.start()]+hx+s[h.end():];kind='standard'
  else:
   s=s[:h.end()]+'<div class="cnd-special-nav">'+str(n)+'</div>'+s[h.end():];kind='special'
 elif 'id="cnd-extra-nav"' in s:kind='dynamic'
 else:return s,'redirect-or-unmatched'
 f=re.search('</footer>',s,re.I);ft=footer(n,l)
 if f:s=s[:f.start()]+ft+s[f.start():]
 else:
  i=s.lower().rfind('</body>');i=i if i>=0 else s.lower().rfind('</html>');s=s[:i]+'<footer class="cnd-generated-footer">'+ft+'</footer>'+s[i:]
 if '/measure/' in str(p):add='<style data-cnd-reorganized>'+(root/'site-chrome/navigation-groups.css').read_text()+'</style>'
 else:
  add='<link data-cnd-reorganized rel="stylesheet" href="/site-chrome/navigation-groups.css">'
  csp=next((m.get('content','') for m in soup(s).select('meta[http-equiv]') if m.get('http-equiv','').lower()=='content-security-policy'),'')
  directives={x.strip().split()[0]:x.strip().split()[1:] for x in csp.split(';') if x.strip()}
  allowed=directives.get('script-src-elem',directives.get('script-src',directives.get('default-src',[])))
  if not csp or "'self'" in allowed:add+='<script defer src="/site-chrome/navigation-groups.js"></script>'
 return (s.replace('</head>',add+'</head>',1) if '</head>' in s else s.replace('</title>','</title>'+add,1)),kind
# Reject stale or inconsistent generated navigation before writing any file.
for p in sorted(root.rglob('*.html')):
 if '.git' in p.parts or 'node_modules' in p.parts:continue
 old=p.read_text()
 if 'data-cnd-reorganized' not in old:continue
 marked=soup(old);l=lang(old)
 for nn in marked.select('nav.cnd-structured-nav,nav.cnd-footer-nav'):verify_groups(nn,l,p)
source=root/'locale/lab-header.js';raw=source.read_text();headers=json.loads(raw[raw.index('=')+1:].strip().removesuffix(';'))
for l,h in list(headers.items()):
 k=l.lower();n=navs.get(k,navs.get(k.split('-')[0],navs['en']))
 oldnav=soup(h).select_one('nav.cnd-structured-nav')
 if oldnav:verify_groups(oldnav,k if k in navs else k.split('-')[0] if k.split('-')[0] in navs else 'en',source)
 headers[l]=re.sub(r'<nav\b.*?</nav>',lambda _:str(n),h,count=1,flags=re.S)
source.write_text('window.dogHeaders='+json.dumps(headers,ensure_ascii=False,separators=(',',':'))+';\n')
count=collections.Counter()
for p in sorted(root.rglob('*.html')):
 if '.git' in p.parts or 'node_modules' in p.parts:continue
 old=p.read_text();new,kind=patch(old,p);count[kind]+=1
 if old!=new:p.write_text(new)
# Keep footer labels distinct, and preserve all compact navigation destinations.
js=(root/'site-chrome/navigation-groups.js').read_text()
footlabels=json.loads(re.search(r'footLabels=(\{.*?\});',js,re.S).group(1))
for p in sorted(root.rglob('*.html')):
 if '.git' in p.parts or 'node_modules' in p.parts:continue
 old=p.read_text()
 if 'cnd-footer-directory' not in old:continue
 l=lang(old);new=re.sub(r'<nav aria-label="[^"]+" class="cnd-footer-nav">',lambda _: '<nav aria-label="'+footlabels[l]+'" class="cnd-footer-nav">',old,count=1)
 new=re.sub(r'(<div class="cnd-special-nav">.*?</nav></div>)',lambda m:m.group().replace('class="paw-menu"','class="cnd-structured-group" data-cnd-group="notes"'),new,flags=re.S)
 if p.relative_to(root).as_posix()=='translations/index.html':new=re.sub(r'<div class="cnd-special-nav">.*?</nav></div>','',new,count=1,flags=re.S)
 if new!=old:p.write_text(new)
print(count)
