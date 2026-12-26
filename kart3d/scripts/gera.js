// Uso: npm i sharp playwright; node kart3d/scripts/gera.js  (lê game.js e data.json da raiz e refaz os dados do Kart 3D)
// Gera data3d.json + atlas de fachadas + chao a partir do Lajeado Bit Kart (circuito do centro)
const fs=require('fs'),sharp=require('sharp');const OUT=process.argv[2]||__dirname+'/..';fs.mkdirSync(OUT,{recursive:true});
const inPage=()=>__ev(`(()=>{
const r2=v=>Math.round(v*100)/100,r3=v=>Math.round(v*1000)/1000;const O={};
O.track={N,DS,S0,BOXS,LAPS:3,x:[...TX].map(r2),y:[...TY].map(r2),hw:[...HWA].map(r2),wl:[...WLA].map(r2),wr:[...WRA].map(r2),tl:[...TLA],tr:[...TRA],k:[...K].map(v=>Math.round(v*1e4)/1e4),elv:[...ELV].map(r2),rl:[...RL].map(r2),kr:[...KR].map(v=>Math.round(v*1e4)/1e4)};
{const nm=[...new Set(NAME)];O.track.names=nm;O.track.ni=NAME.map(n=>nm.indexOf(n))}
O.places=PLACES;O.trees=TREES.map(p=>[r2(p[0]),r2(p[1])]);
// relevo: média ponderada pela distância às amostras da pista (perto da pista = altura exata)
const hgt=(x,y)=>{let a=0,b=0;for(let i=0;i<N;i+=2){const d=(x-TX[i])**2+(y-TY[i])**2+1,w=1/(d*d*d);a+=w*ELV[i];b+=w}return a/b};
const G={x0:D.box[0]-60,y0:D.box[2]-60,st:5};G.nx=Math.ceil((D.box[1]+60-G.x0)/G.st)+1;G.ny=Math.ceil((D.box[3]+60-G.y0)/G.st)+1;G.h=[];for(let j=0;j<G.ny;j++)for(let i=0;i<G.nx;i++)G.h.push(r2(hgt(G.x0+i*G.st,G.y0+j*G.st)));O.ter=G;
const near=(x,y)=>{let b=1e9;for(let i=0;i<N;i++){const d=(x-TX[i])**2+(y-TY[i])**2;if(d<b)b=d}return Math.sqrt(b)};
// prédios
const all=[...FAC.filter(f=>!f.k||f.k===2),...FARF];const HX=c=>'#'+[c&255,c>>8&255,c>>16&255].map(v=>v.toString(16).padStart(2,'0')).join('');
const B=new Map();const key=f=>f.bi!==undefined?'b'+f.bi:f.cb!==undefined?'c'+f.cb:'x';
for(const f of all){if(f.k===2)continue;const k=key(f);let b=B.get(k);if(!b){b={k,q:f.bi!==undefined?D.b3[f.bi][3]:f.cb!==undefined?CTB.B[f.cb].q:null,nm:f.bi!==undefined?D.b3[f.bi][2]:(CTB.B[f.cb]||{}).art||'',top:0,f:[],best:1e9,el:0,sty:f.sty,sl:0};B.set(k,b)}
  b.f.push(f);b.top=Math.max(b.top,f.zt);if(f.sl)b.sl=f.sl;if(f.tr)b.tr=1;const mx=(f.x1+f.x2)/2,my=(f.y1+f.y2)/2,d=near(mx,my);f.d=d;if(d<b.best)b.best=d}
for(const b of B.values()){let a=1e9,z=-1e9;for(const f of b.f)if(f.d<b.best+6)for(const [x,y] of [[f.x1,f.y1],[f.x2,f.y2]]){const h=hgt(x,y);a=Math.min(a,h);z=Math.max(z,h)}b.el=a+.3*(z-a);b.col=HX(b.f[0].col)}
const rects=[],quads=[],bl=[];
const vis=f=>{const mx=(f.x1+f.x2)/2,my=(f.y1+f.y2)/2;for(let i=0;i<N;i+=2){const dx=TX[i]-mx,dy=TY[i]-my;if(dx*dx+dy*dy<(f.zt>25?300*300:170*170)&&dx*f.nx+dy*f.ny>0)return true}return false};
let nv=0;
for(const f of all){let b=null;if(f.k===2){f.d=5}else b=B.get(key(f));const w=Math.hypot(f.x2-f.x1,f.y2-f.y1),h=f.zt-f.zb;
  const v=f.k===2||vis(f);let den=f.k===2?28:f.sigs?14:f.d<22?(h>24?7:13):f.d<45?(h>24?5:6):3;
  den=Math.min(den,2000/Math.max(w,h));const q={f,b,w,h};quads.push(q);
  if(!v){nv++;q.flat=HX(f.col);continue}q.pw=Math.max(4,Math.round(w*den));q.ph=Math.max(4,Math.round(h*den));rects.push(q)}
const PG=2048,GT=3;rects.sort((a,b)=>b.ph-a.ph);const pages=[];let cur=null;
const shelves=[];for(const q of rects){const W=q.pw+2*GT,H=q.ph+2*GT;let s=shelves.find(s=>s.x+W<=PG&&s.h>=H&&s.h<=H*1.25+8);if(!s){let p=pages.find(p=>p.y+H<=PG);if(!p){p={y:0,i:pages.length};pages.push(p)}s={x:0,y:p.y,h:H,p:p.i};p.y+=H;shelves.push(s)}q.p=s.p;q.x=s.x+GT;q.y=s.y+GT;s.x+=W}
O.img=[];const buf=pages.map(()=>new Uint32Array(PG*PG));
for(const q of rects){const f=q.f,o=buf[q.p],lit=f.lit;f.lit=1;const uA=f.k===2?0:f.u0,uB=f.k===2?1:f.u1;
  for(let j=-GT;j<q.ph+GT;j++){const jj=Math.max(0,Math.min(q.ph-1,j)),h=f.zt-(jj+.5)/q.ph*(f.zt-f.zb);for(let i=-GT;i<q.pw+GT;i++){const ii=Math.max(0,Math.min(q.pw-1,i));const c=facCol(f,uA+(ii+.5)/q.pw*(uB-uA),h);o[(q.y+j)*PG+q.x+i]=c?((c|0xff000000)>>>0):0}}f.lit=lit}
for(const o of buf){const c=document.createElement('canvas');c.width=c.height=PG;const g=c.getContext('2d'),d=g.createImageData(PG,PG);new Uint32Array(d.data.buffer).set(o);g.putImageData(d,0,0);O.img.push(c.toDataURL())}
const bi=[...B.values()];O.bld=bi.map(b=>({q:b.q&&b.q.map(r2),t:r2(b.top),e:r2(b.el),d:r2(b.best),s:b.sty,c:b.col,n:b.nm||undefined,sl:b.sl||undefined,tr:b.tr}));
O.quad=quads.map(q=>{const f=q.f;return[q.b?bi.indexOf(q.b):-1,r2(f.x1),r2(f.y1),r2(f.x2),r2(f.y2),r2(f.zb),r2(f.zt),r2(f.nx||0),r2(f.ny||0),q.flat?-1:q.p,q.flat||[q.x,q.y,q.pw,q.ph],f.shop&&f.d<16?HX(f.aw):0,f.tr||0,f.sl?(f.slr?-f.sl:f.sl):0]});
O.muro=FAC.filter(f=>f.k===1).map(f=>[f.x1,f.y1,f.x2,f.y2].map(r2));
O.spr=SPR.map(s=>[String(s.img).replace(/^fan(\\d+)$/,'fan$1'),r2(s.x),r2(s.y),r2(s.z),s.w]);
O.low=D.blds.map(b=>b[1].map(r2));
O.chars=CHARS.map(c=>({n:c.n,d:c.d,kart:c.kart,parts:kartModel(c).map(p=>({...p,c:HX(p.c)}))}));
// cores da torcida, tiradas dos desenhos
O.fans=[];for(let i=0;i<NF;i++){const s=SPRITES['fan'+i+'0'];const at=(x,y)=>{const c=s.px[y*s.w+x];return c?HX(c):null};let y0=0;while(y0<64&&![...Array(32).keys()].some(x=>at(x,y0)))y0++;O.fans.push({y0,hair:at(16,y0+3)||at(15,y0+5),px:[0.2,.4,.6,.85].map(t=>at(16,Math.floor(y0+(64-y0)*t))||at(12,Math.floor(y0+(64-y0)*t)))})}
const S={};for(const n of ['led0','led2','led4','led6','led8','duo0','duo2','duo4','duo6','ceatsign','b130','umtotem','box0']){const s=SPRITES[n],c=document.createElement('canvas');c.width=s.w;c.height=s.h;const g=c.getContext('2d'),d=g.createImageData(s.w,s.h);new Uint32Array(d.data.buffer).set(s.px);g.putImageData(d,0,0);S[n]=c.toDataURL()}O.S=S;
O.stat={quads:quads.length,nv,rects:rects.length,pages:pages.length,fill:rects.reduce((a,q)=>a+q.pw*q.ph,0)/PG/PG,b:bi.length};
// chão
CIR.res=4/RS;CIR.tex=230;buildTexture();{const c=document.createElement('canvas');c.width=TCW*TSZ;c.height=TCH*TSZ;const g=c.getContext('2d');for(let t=0;t<TCW*TCH;t++){if(!TL[t]){g.fillStyle='#5f8f45';g.fillRect(t%TCW*TSZ,(t/TCW|0)*TSZ,TSZ,TSZ);continue}const d=new ImageData(TSZ,TSZ);new Uint32Array(d.data.buffer).set(TL[t]);g.putImageData(d,t%TCW*TSZ,(t/TCW|0)*TSZ)}O.ground=c.toDataURL();O.gr={x0:BX0,y0:BY0,w:c.width/RES,h:c.height/RES}}
return O})()`);
require('./abre')().then(async({b,p})=>{const o=await p.evaluate(inPage);const d=u=>Buffer.from(u.split(',')[1],'base64');
  for(let i=0;i<o.img.length;i++){await sharp(d(o.img[i])).webp({quality:86,alphaQuality:100}).toFile(OUT+'/fachadas'+i+'.webp');}
  o.npage=o.img.length;delete o.img;await sharp(d(o.ground)).resize(3072,3072,{fit:'fill'}).webp({quality:70}).toFile(OUT+'/chao.webp');delete o.ground;
  console.log(o.stat,o.gr,JSON.stringify(o.fans).slice(0,600));delete o.stat;fs.writeFileSync(OUT+'/centro3d.json',JSON.stringify(o));await b.close();process.exit()});
