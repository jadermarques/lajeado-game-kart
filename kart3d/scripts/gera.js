// Pinta as fachadas do Kart (facCol do game.js) em folhas de textura para o mundo 3D.
// node kart3d/scripts/gera.js 1 2 3 ...   (circuitos 1 a 7; sem número faz todos)
// Sai em kart3d/pistas/cN/: folhaK.webp e fachadas.json ({h: conferência, f: [folha,x,y,larg,alt] por parede, c: cor média})
const fs = require('fs'), path = require('path'), sharp = require('sharp'), OUT = path.join(__dirname, '../pistas');
const NOPAR = `(()=>{
const LS=[FAC,FARF],P=[];for(let i=0;i<N;i+=2)P.push(TX[i],TY[i]);
const el=f=>{if(f.el===undefined){const E=f.eid!==undefined?EDG[f.eid]:null;if(E&&E.sg.length&&E.pc.length>1){let m=1e9;for(const p of E.pc)m=Math.min(m,elo((p.x1+p.x2)/2,(p.y1+p.y2)/2));for(const p of E.pc)p.el=m}else f.el=elo((f.x1+f.x2)/2,(f.y1+f.y2)/2)}};
let hs=0;const rects=[],F=[],SG=[];
LS.forEach((A,far)=>A.forEach((f,i)=>{hs=(Math.imul(hs,31)+Math.round((f.x1+f.y2*3+f.zt*7)*10))|0;
  const mx=(f.x1+f.x2)/2,my=(f.y1+f.y2)/2,w=Math.hypot(f.x2-f.x1,f.y2-f.y1),h=f.zt-f.zb,R=far?(CTB?620:2500):300;let d=1e9;
  for(let k=0;k<P.length;k+=2){const dx=P[k]-mx,dy=P[k+1]-my;if(f.nx!==undefined&&dx*f.nx+dy*f.ny<-1)continue;const q=dx*dx+dy*dy;if(q<d)d=q}d=Math.sqrt(d);d=Math.max(1,d-w/2);
  const q={f,w,h};F.push(q);if(d>R||w<.01||h<=0)return;
  let den=f.k===2?26:f.sigs&&d<60?16:d<22?(h>24?8:12):d<50?(h>24?6:8):d<110?4.5:2.2;den*=__DEN;
  den=Math.min(den,1400/Math.max(w,h));q.pw=Math.max(2,Math.round(w*den));q.ph=Math.max(3,Math.round(h*den));rects.push(q);
  if(f.sigs&&!f.k&&f.nx!==undefined&&d<90)f.sigs.forEach(g=>{const a=Math.max(g.ua,f.u0),b=Math.min(g.ub,f.u1),z0=Math.max(g.z0,f.zb),z1=Math.min(g.z1,f.zt),A=b-a,B=z1-z0;if(A<.3||B<.2||A*B>w*h*.55||B>4)return;const e=Math.min(d<35?44:24,1000/A,220/B),t={f,w:A,h:B,g,ua:a,ub:b,z0,z1,i:F.length-1,pw:Math.max(4,Math.round(A*e)),ph:Math.max(4,Math.round(B*e))};rects.push(t);SG.push(t)})}));
const PG=2048,GT=2,CEL=400,cel=new Map(),pages=[];// folhas por região da cidade: o jogo só carrega as que estão perto da câmera
for(const q of rects){const f=q.f,k=Math.floor((f.x1+f.x2)/2/CEL)*1000+Math.floor((f.y1+f.y2)/2/CEL);if(!cel.has(k))cel.set(k,[]);cel.get(k).push(q)}
for(const R of cel.values()){R.sort((a,b)=>b.ph-a.ph);const pp=[],shelves=[];
for(const q of R){const W=q.pw+2*GT,H=q.ph+2*GT;let s=null;for(const t of shelves)if(t.x+W<=PG&&t.h>=H&&(t.h<=H*1.2+6||R.length<200)){s=t;break}if(!s){let p=pp.find(p=>p.y+H<=PG);if(!p){p={y:0,i:pages.length};pages.push(p);pp.push(p)}s={x:0,y:p.y,h:H,p:p.i};p.y+=H;shelves.push(s)}q.p=s.p;q.x=s.x+GT;q.y=s.y+GT;s.x+=W}}
const buf=pages.map(p=>new Uint8ClampedArray(PG*(p.y=Math.min(PG,Math.ceil(p.y/32)*32))*4));const SS=[[.25,.25],[.75,.75],[.75,.25],[.25,.75]];
for(const q of rects){const f=q.f,o=buf[q.p],lit=f.lit;f.lit=1;const uA=q.g?q.ua:f.k===2?0:f.u0,uB=q.g?q.ub:f.k===2?1:f.u1,zt=q.g?q.z1:f.zt,zb=q.g?q.z0:f.zb;let S=[0,0,0,0];
  const px=new Uint8ClampedArray(q.pw*q.ph*4);
  for(let j=0;j<q.ph;j++)for(let i=0;i<q.pw;i++){let r=0,g=0,b=0,n=0,l=0,v=0;const m=q.pw*q.ph>400000?1:q.pw*q.ph>60000?2:4;for(let t=0;t<m;t++){const c=facCol(f,uA+(i+(m>1?SS[t][0]:.5))/q.pw*(uB-uA),zt-(j+(m>1?SS[t][1]:.5))/q.ph*(zt-zb));if(!c)continue;r+=c&255;g+=c>>8&255;b+=c>>16&255;n++;if((c>>>24)===0xfe)l++;else if((c>>>24)===0xfd)v++}
    const k=(j*q.pw+i)*4;if(n*2>=m&&n){px[k]=r/n;px[k+1]=g/n;px[k+2]=b/n;px[k+3]=l*2>m?144:v*2>m?208:255;S[0]+=r/n;S[1]+=g/n;S[2]+=b/n;S[3]++}}
  q.c=S[3]?(Math.round(S[0]/S[3])<<16|Math.round(S[1]/S[3])<<8|Math.round(S[2]/S[3])):0;q.furo=S[3]<q.pw*q.ph;
  for(let j=-GT;j<q.ph+GT;j++){const jj=Math.max(0,Math.min(q.ph-1,j));for(let i=-GT;i<q.pw+GT;i++){const k=(jj*q.pw+Math.max(0,Math.min(q.pw-1,i)))*4,z=((q.y+j)*PG+q.x+i)*4;o[z]=px[k];o[z+1]=px[k+1];o[z+2]=px[k+2];o[z+3]=px[k+3]}}f.lit=lit}
const img=buf.map((o,i)=>{const c=document.createElement('canvas');c.width=PG;c.height=pages[i].y;c.getContext('2d').putImageData(new ImageData(o,PG,pages[i].y),0,0);return c.toDataURL()});
return {h:hs,n:FAC.length,img,alt:pages.map(p=>p.y),f:F.flatMap(q=>q.p===undefined?[-1]:[q.p+(q.furo?1000:0),q.x,q.y,q.pw,q.ph]),s:SG.map(q=>[q.i,q.p,q.x,q.y,q.pw,q.ph,...[q.ua,q.ub,q.z0,q.z1].map(v=>Math.round(v*100)/100)]),stat:{sig:SG.length,rects:rects.length,pg:pages.length,mb:pages.reduce((a,p)=>a+p.y*PG*4/1e6,0)}}})()`;
(async () => {
  const quais = process.argv.slice(2).map(Number).filter(Boolean), { b, p } = await require('./abre')(+(process.env.PT || 8123));
  for (const n of quais.length ? quais : [1, 2, 3, 4, 5, 6, 7]) {
    const t0 = Date.now(), r = await p.evaluate(async ([n, s]) => { window.__ci = n - 1; await __ev('loadCircuit(__ci)'); return __ev(s); }, [n, NOPAR.replace('__DEN', process.env.DEN || '1')]);
    const d = path.join(OUT, 'c' + n); fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d, { recursive: true }); let kb = 0;
    for (let i = 0; i < r.img.length; i++) { const f = path.join(d, `folha${i}.webp`); await sharp(Buffer.from(r.img[i].split(',')[1], 'base64')).webp({ quality: 80, alphaQuality: 100, effort: 5 }).toFile(f); kb += fs.statSync(f).size / 1024; }
    fs.writeFileSync(path.join(d, 'fachadas.json'), JSON.stringify({ h: r.h, n: r.n, alt: r.alt, f: r.f, s: r.s }));
    console.log('circuito', n, r.stat, r.h, Math.round(kb) + ' KB', (Date.now() - t0) / 1000 + ' s');
  }
  await b.close(); process.exit();
})();
