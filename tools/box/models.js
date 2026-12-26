import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
export const catalog={
 'Friends':['Dog','Daniel','Bear','Whale','Turtle','Crab'],
 'Harbor':['Sailboat','Beacon','House','Bridge','Palm','Jetty','Fountain','Shell','Fish'],
 'At home':['Frame','Cushion','Sofa','Lantern','Table','Rug','Tea','Box','Books','Yarn'],
 'Garden':['Pine','Blossom','Sunflower','Hedge','Mushroom','Pebbles','Cactus','Lily'],
 'Sky':['Balloon','Planet','Star','Cloud','Rocket','Moon','Observatory'],
 'Build':['Block','Half step','Wall','Arch','Roof','Column','Window','Steps','Tile','Tower'],
 'Ground':['Water','Sand','Grass','Timber','Mosaic','Stone','Rose','Night']
}
export const ground=catalog.Ground,items=Object.values(catalog).flat()
export const shades={Water:'#3f9eb8',Sand:'#eccc97',Grass:'#80ad80',Timber:'#c58a66',Mosaic:'#5065a4',Stone:'#c2b6b1',Rose:'#c38a95',Night:'#494677'}
export const heights={'Block':.64,'Half step':.32,'Wall':.92,Arch:1.09,Column:1.04,Window:.92,Tile:.09,Tower:1.2,Jetty:.13,Rug:.03,Table:.55,Cushion:.23,Bridge:.4,Box:.32,Books:.22,Cloud:.39}
const cream='#ffefd0',milk='#fff9ed',ink='#271931',fur='#583124',gold='#ffb435',blue='#34549e',red='#e05749',green='#387e61',aqua='#328b91',wood='#a75b39',rose='#e57c97',lilac='#9d83d2'
export const group=(p,x=0,y=0,z=0)=>{let o=new T.Group();p.add(o);o.position.set(x,y,z);return o}
const mats=new Map(),geos=new Map()
function geo(k,f){if(!geos.has(k))geos.set(k,f());return geos.get(k)}
function mat(c){
 if(typeof c==='object')return c
 if(!mats.has(c)){let m=new T.MeshStandardMaterial({color:c,roughness:.79});if(c===gold){m.emissive.set('#ff9820');m.emissiveIntensity=.36}mats.set(c,m)}
 return mats.get(c)
}
function mesh(p,g,c,x,y,z,w=1,h=1,d=1){
 let m=new T.Mesh(g,mat(c));p.add(m);m.position.set(x,y,z);m.scale.set(w,h,d);m.castShadow=m.receiveShadow=true;return m
}
export const box=(p,c,x,y,z,w,h,d)=>mesh(p,geo('box',()=>new RoundedBoxGeometry(1,1,1,2,.085)),c,x,y,z,w,h,d)
export const ball=(p,c,x,y,z,w,h=w,d=w)=>mesh(p,geo('ball',()=>new T.SphereGeometry(.5,20,14)),c,x,y,z,w,h,d)
export const tube=(p,c,x,y,z,w,h,ratio=1,n=20)=>mesh(p,geo('tube'+ratio+':'+n,()=>new T.CylinderGeometry(.5*ratio,.5,1,n)),c,x,y,z,w,h,w)
const ring=(p,c,x,y,z,r,t)=>mesh(p,geo('ring'+r+':'+t,()=>new T.TorusGeometry(r,t,8,32)),c,x,y,z)
const stick=(p,c,a,b,r)=>{let v=new T.Vector3(...b).sub(new T.Vector3(...a)),m=tube(p,c,...a,r,v.length);m.position.addScaledVector(v,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return m}
const sides=[-1,1]
function star(p,x,y,z,w,c=gold){
 let shape=geo('star',()=>{let a=new T.Shape();for(let i=0;i<10;i++){let t=i*Math.PI/5,r=i%2?.24:.5;a[i?'lineTo':'moveTo'](r*Math.sin(t),r*Math.cos(t))}a.closePath();return new T.ExtrudeGeometry(a,{depth:.09,bevelThickness:.046,bevelSize:.036,bevelSegments:2})})
 return mesh(p,shape,c,x,y,z,w,w,w)
}
function face(p,y,z,spread,size,cat=false){
 for(let s of sides){
  let x=spread*s
  if(cat)ball(p,'#9edcfa',x,y,z,size*1.36,size*1.42,size*.72)
  ball(p,ink,x,y,z+size*.22,size*.96,size*1.13,size*.57)
  ball(p,milk,x-size*.2,y+size*.25,z+size*.49,size*.27)
 }
}
function petals(p,c,x,y,z,r){for(let k=0;k<8;k++){let t=k*Math.PI/4;ball(p,c,x+Math.cos(t)*r,y+Math.sin(t)*r,z,r*.88,r*1.4,r*.6).rotation.z=t-1.57}ball(p,wood,x,y,z+.012,r*1.25)}
export function model(p,k,tint,art={}){
 let o=group(p),c=(v)=>tint||v
 if(ground.includes(k)){
  box(o,c(shades[k]),0,-.103,0,.994,.206,.994)
  if(k==='Mosaic'||k==='Rose'){for(let j=0;j<4;j++)box(o,'#ffdfac',0,.004,0,.078,.009,.76).rotation.y=j*.7854;tube(o,c(shades[k]),0,.011,0,.22,.012,1,8)}
  if(k==='Timber'||k==='Jetty')for(let s of sides)box(o,'#aa7354',s*.17,.002,0,.009,.004,.93)
  if(k==='Water'){for(let s of sides)ball(o,'#9cdece',.2*s,.001,.18*s,.31,.014,.031)}
  return o
 }
 switch(k){
 case 'Dog':{
  let tail=group(o,.2,.12,-.19);tail.name='tail'
  for(let j=0;j<6;j++)ball(tail,j<2?'#c68b56':fur,.27*Math.sin(j*.46),.07*j,-j*.045,.19,.23,.2)
  ball(o,c('#eec48d'),0,.31,-.08,.67,.65,.62)
  for(let s of sides){ball(o,c('#f4c992'),s*.155,.226,.176,.206,.35,.197);ball(o,fur,s*.165,.087,.219,.21,.16,.27)}
  for(let j=0;j<12;j++){let t=j*Math.PI/6;ball(o,c(cream),Math.sin(t)*.285,.435+Math.cos(t)*.14,.09+Math.cos(t)*.18,.222,.255,.21)}
  let head=group(o,0,.76,.06);head.name='head'
  ball(head,c('#f3cca1'),0,0,0,.84,.7,.67)
  for(let s of sides){
    ball(head,'#925837',s*.297,.227,.018,.255,.174,.28).rotation.z=-s*.53
    ball(head,fur,s*.311,.202,.115,.206,.12,.16).rotation.z=-s*.49
    for(let j=0;j<3;j++)ball(head,c('#f5d2a2'),s*(.303-j*.01),.01-j*.073,.028,.22,.17,.42).rotation.z=s*.47
  }
  ball(head,'#8a5236',0,.004,.175,.647,.55,.4);ball(head,fur,0,-.026,.232,.58,.49,.37)
  face(head,.014,.389,.139,.126,true)
  for(let s of sides){ball(head,'#71412c',.052*s,-.111,.394,.133,.105,.087);for(let j=0;j<2;j++)stick(head,cream,[s*.126,-.114-j*.023,.401],[s*.403,-.105-j*.082,.385],.009)}
  for(let s of sides)ball(head,c('#fbe2b7'),s*.265,-.144,.084,.239,.16,.23)
  ball(head,'#30181b',0,-.083,.439,.078,.05,.041)
  ball(o,blue,0,.444,.091,.72,.092,.574)
  ball(o,gold,0,.416,.379,.105)
  break}
 case 'Daniel':{
   for(let s of sides){
    tube(o,'#413356',s*.115,.235,0,.169,.38)
    box(o,wood,.115*s,.065,.05,.2,.123,.305)
    let arm=group(o,.225*s,.66,0);if(s===1)arm.name='arm'
    arm.rotation.z=s*.18;tube(arm,c(blue),0,-.133,0,.14,.31)
    ball(arm,'#cf895b',0,-.309,.018,.152,.167,.158)
   }
   tube(o,c(blue),0,.55,0,.49,.5,.82);tube(o,'#b86f48',0,.815,0,.184,.145)
   ball(o,'#db9566',0,1.06,0,.637,.68,.57)
   ball(o,'#38222a',0,1.176,-.073,.691,.548,.605)
   for(let j=0;j<6;j++)ball(o,'#38222a',-.241+j*.092,1.292+.042*Math.sin(j),.107,.205,.206,.277)
   for(let s of sides){ball(o,'#cc8055',s*.303,1.047,0,.112,.158,.135);box(o,fur,s*.123,1.126,.263,.105,.026,.025).rotation.z=s*.08}
   face(o,1.049,.269,.115,.062);ball(o,'#ca7147',0,.992,.292,.065,.066,.064)
   ball(o,fur,0,.896,.192,.29,.125,.121);ball(o,'#f5bd89',0,.914,.249,.105,.027,.022)
   star(o,.081,.613,.221,.092);break}
 case 'Bear':
   ball(o,c(wood),0,.263,0,.53);ball(o,c(wood),0,.605,0,.673,.574,.56)
   for(let s of sides){ball(o,c(wood),s*.257,.795,0,.22);ball(o,cream,s*.257,.794,.056,.136);ball(o,c(fur),s*.172,.077,.104,.2);ball(o,c(wood),s*.26,.29,.06,.155,.302,.168)}
   face(o,.636,.253,.137,.071);ball(o,cream,0,.524,.268,.215,.162,.112);ball(o,ink,0,.551,.328,.082,.051,.038);tube(o,blue,0,.39,0,.481,.08);break
 case 'Whale':case 'Fish':case 'Turtle':case 'Crab':{
  let shell=k==='Turtle',crab=k==='Crab',whale=k==='Whale',h=whale?.37:.23,b=c(shell?green:crab?red:whale?blue:'#ed9438')
  ball(o,b,0,h,0,.73,h*1.81,.66)
  if(shell)ball(o,'#99c574',0,h,.282,.338)
  if(whale)ball(o,cream,0,.21,.071,.664,.37,.576)
  for(let s of sides){ball(o,b,s*.365,h*.79,.02,.279,.091,.22).rotation.z=s*.4
  if(crab)ball(o,b,.45*s,.32,.136,.165,.232,.148)
  else ball(o,b,s*.105,h+.16,-.321,.19,.118,.326).rotation.y=-s*.59}
  face(o,h+.028,shell?.422:.297,shell?.067:.146,shell?.047:.065);break}
 case 'House':case 'Observatory':{
  box(o,c(cream),0,.457,0,.92,.914,.9)
  if(k==='House'){tube(o,red,0,1.054,0,1.43,.369,.21,4).rotation.y=.785;box(o,wood,.25,1.179,-.146,.151,.5,.166)}
  else{ball(o,blue,0,.94,0,.944,.86,.943);stick(o,wood,[.04,1.13,0],[.343,1.485,.26],.172);star(o,0,.74,.466,.19)}
  box(o,aqua,0,.255,.46,.232,.5,.054);ball(o,gold,.067,.245,.496,.046)
  for(let s of sides){box(o,wood,.29*s,.566,.459,.219,.321,.051);box(o,gold,.29*s,.567,.491,.158,.257,.03);box(o,wood,.29*s,.572,.514,.021,.276,.022);box(o,aqua,s*.46,.527,.02,.05,.328,.403);box(o,gold,s*.49,.53,.022,.02,.236,.282)}
  break}
 case 'Beacon':
  for(let j=0;j<5;j++)tube(o,j%2?cream:c(red),0,.16+.31*j,0,.765-.064*j,.317,.91)
  tube(o,blue,0,1.596,0,.693,.089);tube(o,gold,0,1.789,0,.406,.325)
  for(let j=0;j<6;j++)tube(o,wood,.212*Math.cos(j*1.047),1.794,.212*Math.sin(j*1.047),.034,.302)
  tube(o,c(red),0,2.02,0,.671,.261,.13);ball(o,gold,0,2.2,0,.105);box(o,blue,0,.215,.368,.207,.439,.052)
  let beam=group(o,0,1.78,0);beam.name='beam';ball(beam,'#fff2b2',0,0,.245,.115);break
 case 'Sailboat':{
  let hull=tube(o,c('#ae653f'),0,.181,0,.657,.291,1.355,8);hull.scale.z=.421;box(o,gold,0,.297,0,.906,.058,.538)
  for(let s of sides)ball(o,blue,s*.196,.192,.25,.086,.084,.046)
  tube(o,wood,-.199,.734,0,.043,.924);box(o,gold,-.083,1.156,0,.215,.109,.034)
  let cloth=geo('cloth',()=>{let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-.171,.414,.026,.429,.414,.026,-.171,1.062,.026],3));g.setAttribute('uv',new T.Float32BufferAttribute([.754,.604,.949,.678,.737,.898],2));g.computeVertexNormals();return g})
  mesh(o,cloth,art.sail||blue,0,0,0)
  if(!art.sail)star(o,.002,.629,.044,.149)
  break}
 case 'Frame':
   for(let s of sides)stick(o,wood,[s*.305,0,.086],[s*.209,.91,0],.057)
   box(o,c(wood),0,.675,0,1.075,1.075,.117);box(o,gold,0,.675,.058,1.003,1.003,.026)
   mesh(o,geo('plane',()=>new T.PlaneGeometry(.923,.923)),art.picture||blue,0,.675,.08)
   if(!art.picture)star(o,0,.66,.09,.491);break
 case 'Box':case 'Jetty':case 'Bridge':case 'Table':
   let h=heights[k];box(o,c(k==='Bridge'?cream:wood),0,h-.068,0,.967,.135,.864)
   for(let s of sides){box(o,c(wood),s*.396,h/2,0,.118,h,.756)
    if(k==='Bridge')box(o,'#b7784d',0,h+.053,s*.376,.954,.121,.081)
    if(k==='Box')box(o,c('#b97948'),0,h/2,.355*s,.812,h,.084)}
   if(k==='Box')box(o,'#59341e',0,h,.014,.77,.021,.647)
   break
 case 'Palm':case 'Pine':case 'Blossom':case 'Hedge':case 'Sunflower':case 'Cactus':
  if(k==='Hedge'){box(o,c(green),0,.26,0,.961,.521,.686);for(let s of sides)ball(o,rose,.21*s,.443,.291,.117);break}
  tube(o,k==='Cactus'?c(green):k==='Sunflower'?green:wood,0,.553,0,k==='Cactus'?.308:.172,1.094,.781)
  if(k==='Sunflower')petals(o,c(gold),0,1.13,.104,.255)
  if(k==='Blossom')for(let j=0;j<6;j++)ball(o,c(rose),.269*Math.cos(j),1.009+j*.05,.25*Math.sin(j),.606)
  if(k==='Pine')for(let j=0;j<3;j++)tube(o,c(j%2?'#40896a':green),0,.722+j*.37,0,.974-j*.16,.888,.044,9)
  if(k==='Palm'){for(let j=0;j<10;j++){let l=group(o,0,1.09,0);l.rotation.y=j*2.399;ball(l,c(j%2?'#5caa64':green),.308,.102+(j%2)*.168,0,.91,.139,.245).rotation.z=j%2?.663:.078}
   for(let s of sides)ball(o,wood,s*.119,.995,.071,.193)}
  if(k==='Cactus'){for(let s of sides){box(o,c(green),s*.179,.495,0,.336,.126,.143);ball(o,c(green),s*.322,.633,0,.171,.451,.167)}ball(o,rose,0,1.105,0,.17)}
  break
 case 'Sofa':case 'Cushion':case 'Rug':
  if(k==='Rug'){box(o,c(red),0,.015,0,.967,.03,.964);box(o,cream,0,.033,0,.561,.006,.561).rotation.y=.785;box(o,c(red),0,.037,0,.451,.008,.451).rotation.y=.785;break}
  box(o,c(rose),0,.115,0,.93,.23,.757);if(k==='Sofa'){box(o,c(rose),0,.361,-.311,.957,.717,.201);for(let s of sides)box(o,c(rose),s*.395,.265,.022,.171,.397,.735)}
  box(o,gold,0,.105,.376,.831,.026,.019);break
 case 'Lantern':tube(o,wood,0,.071,0,.489,.14,1,8);tube(o,c(gold),0,.43,0,.394,.62,1,8);for(let s of sides)tube(o,wood,s*.17,.421,.13,.051,.625);tube(o,wood,0,.801,0,.55,.251,.121,8);ring(o,gold,0,.976,0,.095,.024);break
 case 'Tea':ball(o,c(aqua),0,.236,0,.545,.454,.517);tube(o,gold,0,.468,0,.357,.077,.63);ring(o,c(aqua),.262,.274,0,.148,.048);stick(o,c(aqua),[-.152,.186,0],[-.45,.451,0],.093);break
 case 'Books':for(let j=0;j<3;j++)box(o,j===1?cream:c(j?blue:red),0,.039+.071*j,0,.637,.071,.45).rotation.y=.36*j;break
 case 'Yarn':ball(o,c(rose),0,.32,0,.647);for(let j=0;j<4;j++)ring(o,cream,0,.32,0,.318,.014).rotation.set(.72,j*.315,.19);break
 case 'Fountain':case 'Lily':case 'Shell':case 'Pebbles':case 'Mushroom':
  if(k==='Mushroom'){tube(o,cream,0,.229,0,.319,.46,.67);ball(o,c(red),0,.522,0,.756,.384,.756);for(let s of sides)ball(o,cream,.185*s,.63,.22,.101);break}
  if(k==='Fountain'){tube(o,c(cream),0,.113,0,.972,.225);tube(o,aqua,0,.23,0,.851,.032);tube(o,c(cream),0,.464,0,.143,.49);tube(o,c(cream),0,.631,0,.585,.148,1.24);ball(o,'#8ce4f6',0,.82,0,.14,.281,.14);break}
  for(let j=0;j<7;j++){let z=j*.898;ball(o,c(k==='Pebbles'?'#b0988b':k==='Lily'?green:rose),.237*Math.sin(z),.087,.24*Math.cos(z),.203,.182,.396).rotation.y=z}
  ball(o,cream,0,.163,0,.271);break
 case 'Balloon':box(o,wood,0,.158,0,.401,.31,.409);for(let s of sides)stick(o,wood,[s*.161,.305,0],[s*.275,.806,0],.027)
  ball(o,c(red),0,1.147,0,.974,1.128,.974);for(let j=0;j<8;j++){let t=j*.7854;ball(o,j%2?cream:c(red),.195*Math.cos(t),1.144,.195*Math.sin(t),.643,1.136,.643)}break
 case 'Planet':ball(o,c(lilac),0,.695,0,.68);ring(o,gold,0,.691,0,.473,.044).rotation.x=1.106;break
 case 'Star':star(o,0,.676,0,.864,c(gold));break
 case 'Cloud':for(let s of [-1,0,1])ball(o,c(milk),s*.26,.173,0,.474,s?.321:.451,.507);break
 case 'Rocket':tube(o,c(cream),0,.596,0,.469,.91);tube(o,red,0,1.246,0,.491,.448,.072);for(let s of sides)ball(o,red,.212*s,.299,0,.187,.621,.168);ball(o,blue,0,.79,.225,.234,.238,.067);break
 case 'Moon':ball(o,c('#ffdc83'),0,.665,0,.748);for(let s of sides)ball(o,'#eebc68',s*.169,.673+s*.116,.31,.136,.159,.058);break
 case 'Roof':tube(o,c(red),0,.254,0,1.36,.496,.061,4).rotation.y=.785;break
 case 'Column':tube(o,c(cream),0,.505,0,.428,1.006);for(let y of [.065,.98])box(o,c(cream),0,y,0,.682,.13,.675);break
 case 'Arch':case 'Window':{
  let h=heights[k];for(let s of sides)box(o,c(cream),s*.394,h*.5,0,.18,h,.301)
  box(o,c(cream),0,h-.108,0,.977,.218,.308)
  if(k==='Window'){box(o,aqua,0,.392,0,.632,.782,.09);box(o,gold,0,.398,.05,.517,.569,.051);box(o,aqua,0,.398,.081,.061,.684,.053)}
  else mesh(o,geo('arch',()=>new T.TorusGeometry(.315,.089,8,24,Math.PI)),c(cream),0,.631,0,1,1,1.7)
  break}
 case 'Steps':for(let j=0;j<4;j++)box(o,c(cream),0,.088*(j+1),.36-.24*j,.931,.176*(j+1),.248);break
 case 'Tower':tube(o,c('#e0ac73'),0,.6,0,.904,1.2,1,10);box(o,wood,0,.841,.446,.14,.26,.05);break
 default:{let h=heights[k]||.15;box(o,c(k==='Tile'?blue:cream),0,h/2,0,.981,h,k==='Wall'?.304:.981)}
 }
 return o
}
