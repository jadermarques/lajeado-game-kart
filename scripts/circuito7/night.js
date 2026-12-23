// ---- noite (circuito 7): lua, luzes de rua, painéis de LED, shopping por dentro
const NLT=[];let MALL=null;const MOONA=-.02;let MOON=null;
function lsp(w,h,base,lit){const a=cnv(w,h),b=cnv(w,h),g=a.getContext('2d'),l=b.getContext('2d');if(base)base(g,w,h);if(lit)lit(l,w,h);const s=toSpr(a),t=toSpr(b);
  for(let i=0;i<s.px.length;i++){const c=t.px[i];if((c>>>24)>110)s.px[i]=((c&0xffffff)|0xfe000000)>>>0;else s.px[i]=(s.px[i]>>>24)<128?0:(s.px[i]|0xff000000)>>>0}return s}
const ledTx=(draw)=>{const s=lsp(144,81,null,(g,w,h)=>{g.save();g.scale(w/144,h/81);draw(g);g.restore()});return s};
function T7(g,t,x,y,px,col,al,mw,f){g.font=(f||'bold')+' '+px+'px sans-serif';g.textAlign=al||'center';g.textBaseline='middle';g.fillStyle=col;g.fillText(t,x,y,mw)}
function fq(x1,y1,x2,y2,z0,z1,s,o){const w=Math.hypot(x2-x1,y2-y1);FAC.push({x1,y1,x2,y2,zb:z0,zt:z1,u0:0,u1:w,lit:1,col:hex('#15161c'),aw:hex('#15161c'),tr:2,sigs:[{ua:0,ub:w,z0,z1,s}],...(o||{})})}
const qF=(s,d,w,z0,z1,sp,o)=>{const a=ptAt(s,d),b=ptAt(s,d+w);fq(a[0],a[1],b[0],b[1],z0,z1,sp,o)};// de frente para quem vem
const qP=(s0,s1,d,z0,z1,sp,o)=>{const a=ptAt(d<0?s0:s1,d),b=ptAt(d<0?s1:s0,d);fq(a[0],a[1],b[0],b[1],z0,z1,sp,o)};// ao longo da rua
const LT=(s,d,z,c,R,P,k)=>{const p=ptAt(s,d);NLT.push({x:p[0],y:p[1],z,c:hex(c),R,P,k:k||1})};
// a câmera olha um pouco para cima para mostrar os telões do Triângulo e a torre da Lyall inteira
function tilt7(s){const K=D.fin-8270;const r=(a,b,c,d)=>smst(a,b,s)*(1-smst(c,d,s));return 56*r(6075+K,6150+K,6290+K,6370+K)+16*r(4400,4470,4530,4575)}
function moonSpr(){const n=128;return lsp(n,n,null,g=>{const r=g.createRadialGradient(54,50,8,64,64,62);r.addColorStop(0,'#fffef2');r.addColorStop(.6,'#f6efd0');r.addColorStop(1,'#cfc6a8');g.fillStyle=r;g.beginPath();g.arc(64,64,62,0,7);g.fill();
  g.save();g.clip();for(const [x,y,a,b,c] of [[46,40,20,15,'#d6cda9'],[72,34,13,10,'#d9d0ae'],[84,54,15,12,'#d3caa6'],[40,66,12,17,'#dcd3b2'],[66,64,9,7,'#d8cfac'],[96,76,8,6,'#cdc4a0'],[58,96,14,8,'#ddd5b6'],[30,88,6,5,'#d2c8a4'],[80,100,5,4,'#d2c8a4']]){g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,.4,0,7);g.fill()}
  g.fillStyle='#fffdf0';for(const [x,y,a] of [[70,108,3],[54,82,2.4],[92,38,2.2],[26,52,2.2]]){g.beginPath();g.arc(x,y,a,0,7);g.fill()}g.restore()})}
const NR_=new Uint32Array(256),NG_=new Uint32Array(256),NB_=new Uint32Array(256);let NTab=0;const cl8=v=>v>255?255:v;
function nightPost(ca,sa){if(!NTab){NTab=1;for(let v=0;v<256;v++){NR_[v]=Math.min(255,v*.5+3)|0;NG_[v]=(Math.min(255,v*.5+3)|0)<<8;NB_[v]=(Math.min(255,v*.74+12)|0)<<16}}
  if(!MOON)MOON=moonSpr();const da=adiff(MOONA,cam.a),mx=Math.abs(da)<1.2?CX+Math.tan(da)*F:-9999,my=Y0-118*RS,mr1=41*RS,mr2=230*RS,sh=RS>1?1:0;
  const off=Math.floor(((cam.a/(2*Math.PI))*SKYW)%SKYW+SKYW)%SKYW;const M=MALL,nm=M&&Math.hypot(cam.x-M.cx,cam.y-M.cy)<330,rio=!!CIR.rio;
  const mu=nm?(cam.x-M.x)*M.ux+(cam.y-M.y)*M.uy:0,mv=nm?-(cam.x-M.x)*M.uy+(cam.y-M.y)*M.ux:0,cu=nm?ca*M.ux+sa*M.uy:0,su=nm?-sa*M.ux+ca*M.uy:0,cv=nm?-ca*M.uy+sa*M.ux:0,sv=nm?sa*M.uy+ca*M.ux:0;
  for(let y=0;y<VH;y++){const o=y*VW,gk=clamp(y/Math.max(1,Y0),0,1),g2=gk*gk,r0=8+66*g2,g0=10+40*g2,b0=40+84*gk*.9,C0=(255<<24|(b0|0)<<16|(g0|0)<<8|(r0|0))>>>0,dy=y-my,hy=Math.imul(y>>sh,19349663),sky=y<SKYY,mh=Math.abs(dy)<mr2?Math.sqrt(mr2*mr2-dy*dy):-1,wt=rio&&y>Y0,fy=(y-Y0)/RS,ww=(26+(y-Y0)*.6)*RS,s1=wt?Math.sin(fy*1.9+time*3)*.6:0;
    for(let x=0;x<VW;x++){const i=o+x,c=PX[i];
      if(sky&&ZB[i]===1e9){const dx=x-mx,cw=(c&255)+(c>>8&255);
        if(dx>-mh&&dx<mh){const dd=Math.sqrt(dx*dx+dy*dy);if(dd<mr1){const q=MOON.px[Math.min(127,((dy/mr1+1)*64)|0)*128+Math.min(127,((dx/mr1+1)*64)|0)];if(q){PX[i]=(q|0xff000000)>>>0;continue}}
          let r=r0,g=g0,b=b0,cl=cw>300?(cw-300)/210*.2:0;const k=1-dd/mr2,k2=k*k*k*.95;r+=(222-r)*k2;g+=(220-g)*k2;b+=(235-b)*k2;cl*=1+k*2.2;
          r+=(150-r)*cl;g+=(150-g)*cl;b+=(190-b)*cl;PX[i]=(255<<24|cl8(b)<<16|cl8(g)<<8|cl8(r))>>>0;continue}
        let r=-1,g=0,b=0;const hx=(Math.imul((off+x)>>sh,73856093)^hy)>>>0;if(hx%1100<2){const tw=.6+.4*Math.sin(time*3+hx%7);r=g=230*tw+30;b=255}
        if(cw>300){if(r<0){r=r0;g=g0;b=b0}const cl=(cw-300)/210*.2;r+=(150-r)*cl;g+=(150-g)*cl;b+=(190-b)*cl}
        PX[i]=r<0?C0:(255<<24|cl8(b)<<16|cl8(g)<<8|cl8(r))>>>0;continue}
      if((c>>>24)===0xfe){PX[i]=(c|0xff000000)>>>0;continue}
      if(nm){const z=ZB[i];if(z<400){const la=(x-CX)*z/F,u=mu+cu*z+su*la;if(u>.25&&u<M.L-.25&&Math.abs(mv+cv*z+sv*la)<M.W+.6)continue}}
      // lua refletida no rio
      if(wt){const R=c&255,B=c>>16&255;if(R<150&&B>R+45&&B>(c>>8&255)+18){const dx=Math.abs(x-mx),n=s1+Math.sin(x/RS*.11+fy*.8)*.5;if(dx<ww&&n>dx/ww-.35){PX[i]=0xffc8eefa;continue}if(n>.62){PX[i]=(255<<24|cl8((NB_[B]>>16)+60)<<16|cl8((NG_[c>>8&255]>>8)+82)<<8|cl8(NR_[R]+90))>>>0;continue}}}
      PX[i]=(0xff000000|NB_[c>>16&255]|NG_[c>>8&255]|NR_[c&255])>>>0}}
  // luzes: postes, telões e o farol de cada kart por perto
  const NQ=RS>1?2:1,NS=-NQ;
  const HL=[];if(state!=='title')for(const k of KARTS){if(k.dq||Math.hypot(k.x-cam.x,k.y-cam.y)>48)continue;const c=Math.cos(k.m),q=Math.sin(k.m);HL.push({x:k.x+c*5.2,y:k.y+q*5.2,z:0,c:0xffc8e8ff,R:0,P:3.6,k:.75})}
  for(const l of HL.length?NLT.concat(HL):NLT){const dx=l.x-cam.x,dy=l.y-cam.y,z=dx*ca+dy*sa;if(z<1.2||z>150)continue;const sd=-dx*sa+dy*ca,sc=F/z,X=CX+sd*sc,far=Math.max(l.R,l.P)*sc;if(X<-far||X>VW+far)continue;if(l.e===undefined)l.e=elo(l.x,l.y);
    const R=l.c&255,G=l.c>>8&255,B=l.c>>16&255,fa=l.k*clamp(1.15-z/150,0,1),re=l.e-camE;
    // de 2 em 2 pontos na qualidade ALTA: mesma aparência com um quarto das contas
    if(l.R){const Y=Y0+(CAMH-l.z-re)*sc,rr=Math.min(110*RS,l.R*sc),r2=1/(rr*rr),zl=z-1.5,k0=.62*fa,ye=Math.min(VH,Y+rr);if(rr>1)for(let y=Math.max(0,(Y-rr)&NS);y<ye;y+=NQ){const qy=(y-Y)*(y-Y)*r2;if(qy>=1)continue;const h=rr*Math.sqrt(1-qy),o=y*VW,xe=Math.min(VW,X+h);for(let x=Math.max(0,(X-h)&NS);x<xe;x+=NQ){const q=1-qy-(x-X)*(x-X)*r2;if(q<=.06)continue;const k=q*q*k0,r=R*k,g=G*k,b=B*k;for(let j=0;j<NQ;j++){const e=o+x+j*VW;for(let i=e;i<e+NQ;i++){if(ZB[i]<zl)continue;const c=PX[i];PX[i]=(255<<24|cl8((c>>16&255)+b)<<16|cl8((c>>8&255)+g)<<8|cl8((c&255)+r))>>>0}}}}}
    if(l.P){const h0=CAMH-re,zn=Math.max(1.4,z-l.P),zf=z+l.P,ya=Y0+h0*F/zf,yb=Math.min(VH,Y0+h0*F/zn),mB=1.05*B/300,mG=1.05*G/255,mR=1.05*R/255;for(let y=Math.max(0,ya&NS);y<yb;y+=NQ){const zz=h0*F/Math.max(.5,y-Y0),dz=(zz-z)/l.P,qz=1-dz*dz;if(qz<=.03)continue;const s2=F/zz,xc=CX+sd*s2,hw=l.P*s2,h=hw*Math.sqrt(qz),i2=1/(hw*hw),zl=zz-l.P*1.2-3,o=y*VW,xe=Math.min(VW,xc+h);for(let x=Math.max(0,(xc-h)&NS);x<xe;x+=NQ){const q=qz-(x-xc)*(x-xc)*i2;if(q<=.03)continue;const k=q*fa,ar=1+k*mR,ag=1+k*mG,ab=1+k*mB,r=R*k*.07,g=G*k*.07,b=B*k*.05;for(let j=0;j<NQ;j++){const e=o+x+j*VW;for(let i=e;i<e+NQ;i++){if(ZB[i]<zl)continue;const c=PX[i];PX[i]=(255<<24|cl8((c>>16&255)*ab+b)<<16|cl8((c>>8&255)*ag+g)<<8|cl8((c&255)*ar+r))>>>0}}}}}}
}
// piso e forro do shopping
function mallPlane(ca,sa){const M=MALL;if(!M||Math.hypot(cam.x-M.cx,cam.y-M.cy)>330)return;const up=M.e+M.H-camE-CAMH,dn=camE+CAMH-M.e;const C=(r,g,b)=>rgb(r,g,b);
  for(let y=0;y<VH;y++){const top=y<Y0,h=top?up:dn;if(h<=.2)continue;const d=h*F/Math.max(.6,Math.abs(y-Y0));if(d>260)continue;const o=y*VW;
    let px=cam.x+ca*d+sa*CX*d/F-M.x,py=cam.y+sa*d-ca*CX*d/F-M.y;const ex=-sa*d/F,ey=ca*d/F;
    for(let x=0;x<VW;x++,px+=ex,py+=ey){const u=px*M.ux+py*M.uy,v=-px*M.uy+py*M.ux,av=Math.abs(v);if(u<0||u>M.L||av>M.W)continue;let c;
      if(top){if(ZB[o+x]<d)continue;const q=u%9;
        if(av<5.8){c=q<.5?C(205,196,182):av>5.2?C(255,226,140):q>3.6&&q<5.4&&av<1.6?C(255,250,226):C(246,240,226);if(av<=5.2&&q>=.5)c=shade(c,.94+.06*Math.sin(u))}
        else{c=C(232,226,214);if(q>4&&q<4.6&&av>8.6&&av<9.3)c=C(255,252,236);if(q<.12)c=C(200,194,182)}}
      else{const a=u%1.6,b=(v+40)%1.6,ch=((u/1.6|0)+((v+40)/1.6|0))&1;c=ch?C(238,231,217):C(228,219,203);if(a<.05||b<.05)c=C(196,186,170);
        const q=u%9;if(av<5.6&&av>5)c=mix(c,C(255,232,160),.45);else if(q>3.4&&q<5.6&&av<1.7)c=mix(c,C(255,255,246),.6);
        if(av>7&&av<7.5)c=(u/1.5|0)&1?C(226,50,44):C(250,250,250);
        const w=d>90?.25:0;if(w)c=mix(c,C(240,234,222),w)}
      PX[o+x]=c;ZB[o+x]=top?d:d*1.02+.8}}}
function loja7(n,fc,tc,gl,k){return lsp(176,100,null,(g,w,h)=>{g.fillStyle='#efe8da';g.fillRect(0,0,w,h);g.fillStyle=fc;g.fillRect(4,6,w-8,24);T7(g,n,w/2,18.5,n.length>11?14:17,tc,'center',w-22);
  g.fillStyle=gl;g.fillRect(6,31,w-12,h-31);const gr=g.createLinearGradient(0,31,0,h);gr.addColorStop(0,'rgba(255,240,200,.9)');gr.addColorStop(.35,'rgba(255,240,200,.15)');g.fillStyle=gr;g.fillRect(6,31,w-12,h-31);
  const pal=['#d8483a','#2f78c8','#e8b030','#3a9a5a','#8a4ab8','#e07aa0','#f4f4f4','#30343c'];
  if(k==='r'){for(let i=0;i<4;i++){g.fillStyle='#6a4428';g.fillRect(14+i*42,76,24,3);g.fillRect(25+i*42,79,3,16);g.fillStyle=pal[i];g.fillRect(10+i*42,70,5,20);g.fillRect(38+i*42,70,5,20)}for(let i=0;i<7;i++){g.fillStyle='#ffd880';g.beginPath();g.arc(20+i*23,40,3.4,0,7);g.fill()}}
  else if(k==='l'){for(let r=0;r<4;r++)for(let i=0;i<26;i++){g.fillStyle=pal[(i*5+r*3)%8];g.fillRect(12+i*6,38+r*14,4.4,10)}g.fillStyle='#7a5230';for(let r=0;r<4;r++)g.fillRect(10,48+r*14,w-20,2)}
  else if(k==='c'){g.fillStyle='#14142a';g.fillRect(12,38,w-24,34);T7(g,'EM CARTAZ',w/2,45,8,'#ffd23f');for(let i=0;i<5;i++){g.fillStyle=pal[i];g.fillRect(20+i*28,51,20,18)}}
  else{for(let i=0;i<4;i++){const x=22+i*40;if(i===2)continue;g.fillStyle='#e8c8a8';g.beginPath();g.arc(x,50,4,0,7);g.fill();g.fillStyle=pal[(i*3+n.length)%8];g.fillRect(x-7,55,14,20);g.fillStyle=pal[(i+n.length)%8];g.fillRect(x-6,75,5,19);g.fillRect(x+1,75,5,19)}g.fillStyle='#fff8e4';g.fillRect(88,36,32,64);g.fillStyle=pal[(n.length+2)%8];for(let r=0;r<4;r++)g.fillRect(92,44+r*12,24,6)}
  g.strokeStyle='#8a8478';g.lineWidth=1.6;for(const x of [6,48,90,132,w-6]){g.beginPath();g.moveTo(x,31);g.lineTo(x,h);g.stroke()}g.fillStyle='rgba(255,255,255,.22)';for(const x of [14,56,140]){g.beginPath();g.moveTo(x+14,31);g.lineTo(x+22,31);g.lineTo(x+6,h);g.lineTo(x-2,h);g.fill()}})}
function shopSpr(){const sh=['#e24a6a','#2f6cd0','#f0f0f0','#2a8a5a','#f0b030','#7a48c0','#30343e','#e88040'],sk=['#e8b48a','#c68a5a','#8a5a3a','#f0c8a0'],hr=['#2a1a10','#a8682a','#141414','#5a3018','#d0a040','#3a2a20'],bg=['#ffffff','#ffd23f','#ff6a9a','#50c8f0','#d83a2e'];
  for(let k=0;k<8;k++)for(let f=0;f<2;f++){const c=cnv(30,40),g=c.getContext('2d');const R=(q,x,y,w,h)=>{g.fillStyle=q;g.fillRect(x,y,w,h)};const W=k&1;
    R(hr[k%6],11,0,8,4);if(W){R(hr[k%6],10,1,2,11);R(hr[k%6],18,1,2,11)}R(sk[k&3],12,3,6,6);R(sh[k],10,10,10,W?13:12);R(sk[k&3],7,11,3,9);R(sk[k&3],20,11,3,9);
    if(W&&k%4===1)R(sh[(k+3)%8],9,21,12,8);const lg=['#2a3a6a','#33343a','#5a4a3a','#1d1d22'][k&3];if(f){R(lg,10,23,4,15);R(lg,16,23,4,12)}else{R(lg,10,23,4,12);R(lg,16,23,4,15)}R('#141414',10,f?37:34,5,2);R('#141414',16,f?34:37,5,2);
    const b=bg[k%5],b2=bg[(k+2)%5];R('#6a5a48',5,20,4,2);R(b,3,22,8,10);R(b2,5,25,4,3);if(k%3!==1){R('#6a5a48',21,20,4,2);R(b2,20,22,8,9);R(b,22,25,4,3)}SPRITES['shp'+k+f]=thresh(toSpr(c))}}
const inX=(s,d,img,w,z,o)=>{const p=ptAt(s,d);SPR.push({x:p[0],y:p[1],z:z||0,img,w,...(o||{})})};
// símbolo do Burger King em pixels: pão, nome e pão
function bkLogo(g,x,y,r){g.fillStyle='#ff8732';g.beginPath();g.ellipse(x,y-r*.28,r*.86,r*.68,0,Math.PI,2*Math.PI);g.fill();g.beginPath();g.ellipse(x,y+r*.42,r*.86,r*.42,0,0,Math.PI);g.fill();T7(g,'BURGER',x,y-r*.08,r*.42,'#d62300','center',r*1.9);T7(g,'KING',x,y+r*.27,r*.42,'#d62300','center',r*1.9)}
function bk7(){return lsp(352,100,null,(g,w,h)=>{g.fillStyle='#502314';g.fillRect(0,0,w,h);g.fillStyle='#d62300';g.fillRect(4,3,w-8,28);T7(g,'BURGER KING',w/2+14,18,22,'#f5ebdc','center',210);g.fillStyle='#f5ebdc';g.beginPath();g.arc(56,17,13.5,0,7);g.fill();bkLogo(g,56,17,11);
  g.fillStyle='#f0d8b0';g.fillRect(6,33,w-12,h-33);g.fillStyle='#8a4a2a';for(let x=6;x<w-6;x+=16)g.fillRect(x,33,1.5,h-33);
  for(let i=0;i<5;i++){g.fillStyle='#2a1610';g.fillRect(112+i*38,36,34,19);g.fillStyle='#ff8732';g.beginPath();g.ellipse(122+i*38,44,7,4.5,0,Math.PI,2*Math.PI);g.fill();g.fillRect(115+i*38,47,14,3);g.fillStyle='#5aa040';g.fillRect(115+i*38,45,14,1.6);g.fillStyle='#fff';for(let k=0;k<3;k++)g.fillRect(132+i*38,40+k*4,11,2)}
  g.fillStyle='#d62300';g.fillRect(108,74,200,26);g.fillStyle='#ffd8a0';g.fillRect(108,72,200,3);for(let i=0;i<4;i++){const x=126+i*48;g.fillStyle='#e8b48a';g.fillRect(x,58,7,7);g.fillStyle='#502314';g.fillRect(x-1,55,9,4);g.fillStyle='#d62300';g.fillRect(x-2,65,11,8)}
  for(let i=0;i<3;i++){g.fillStyle='#502314';g.fillRect(16+i*30,78,20,3);g.fillRect(25+i*30,80,3,18);g.fillStyle=i&1?'#ff8732':'#d62300';g.fillRect(12+i*30,72,4,26)}g.fillStyle='#502314';g.fillRect(318,78,24,3);g.fillRect(329,80,3,18)})}
function pas7(){return lsp(352,100,null,(g,w,h)=>{g.fillStyle='#eef2f8';g.fillRect(0,0,w,h);g.fillStyle='#1b2f7a';g.fillRect(4,3,w-8,28);T7(g,'Passarela',118,18,23,'#ffffff','center',150);T7(g,'SUPERMERCADO',258,18,14,'#ffd23f','center',140);g.fillStyle='#fbf8ee';g.fillRect(6,33,w-12,h-33);
  const pal=['#d8483a','#2f78c8','#e8b030','#3a9a5a','#e07a30','#8a4ab8'];for(let s=0;s<6;s++)for(let r=0;r<4;r++){for(let i=0;i<7;i++){g.fillStyle=pal[(s*3+r*2+i)%6];g.fillRect(12+s*56+i*6,38+r*11,5,8)}g.fillStyle='#8a94a4';g.fillRect(10+s*56,46+r*11,44,1.6)}
  for(let i=0;i<5;i++){const x=30+i*66;g.fillStyle='#fbf8ee';g.fillRect(x-4,70,40,30);g.fillStyle='#4a5464';g.fillRect(x,84,30,16);g.fillStyle='#1b2f7a';g.fillRect(x,82,30,3);g.fillStyle='#ffd23f';g.fillRect(x+2,72,9,6);g.fillStyle='#e8b48a';g.fillRect(x+17,69,6,6);g.fillStyle='#d8261c';g.fillRect(x+15,75,10,8)}})}
function cartSpr(){const C=[['#e24a6a','#f0c8a0','#5a3018'],['#2f6cd0','#8a5a3a','#141414'],['#f0b030','#e8b48a','#a8682a'],['#2a8a5a','#c68a5a','#2a1a10']];C.forEach((q,k)=>{for(let f=0;f<2;f++){const c=cnv(48,40),g=c.getContext('2d'),R=(z,x,y,w,h)=>{g.fillStyle=z;g.fillRect(x,y,w,h)};
  R(q[2],7,0,8,4);if(k&1)R(q[2],5,2,3,10);R(q[1],8,3,6,6);R(q[0],6,10,10,13);R(q[1],14,13,8,3);R('#2a3a6a',6,23,4,f?15:12);R('#2a3a6a',12,23,4,f?12:15);R('#141414',6,f?37:34,5,2);R('#141414',12,f?34:37,5,2);
  g.strokeStyle='#aab4c2';g.lineWidth=1.6;g.strokeRect(22,16,22,14);for(let i=1;i<5;i++){g.beginPath();g.moveTo(22+i*4.4,16);g.lineTo(22+i*4.4,30);g.stroke()}g.beginPath();g.moveTo(22,23);g.lineTo(44,23);g.moveTo(20,14);g.lineTo(24,34);g.lineTo(43,34);g.stroke();R('#22262e',23,35,4,4);R('#22262e',40,35,4,4);
  ['#d8483a','#3a9a5a','#ffd23f','#ffffff','#2f78c8'].forEach((z,i)=>R(z,23+i*4,9+(i*3+k)%5,4,8));R('#c89858',25,6,3,8);SPRITES['cart'+k+f]=thresh(toSpr(c))}})}
// anda com a gente do corredor: k 0 passeia, k 1 sai da loja, dá uma volta e entra de novo
function mallWalk(M){for(const w of M.wk){let u,v;if(w.k===0){u=((w.u+w.sp*time)%M.L+M.L)%M.L;v=w.v}else{const f=((time/w.T+w.f)%1+1)%1,o=M.W+.5;if(f<.18){u=w.u;v=o+(w.v0-o)*f/.18}else if(f<.5){u=w.u+w.l*(f-.18)/.32;v=w.v0}else if(f<.82){u=w.u+w.l*(.82-f)/.32;v=w.v0+.7}else{u=w.u;v=w.v0+.7+(o-w.v0-.7)*(f-.82)/.18}u=clamp(u,1,M.L-1);v*=w.g}
  w.q.x=M.x+M.ux*u-M.uy*v;w.q.y=M.y+M.uy*u+M.ux*v}}
function mall7(){const s0=D.mall[0]+8,s1=D.mall[1]-6,a=ptAt(s0,0),b=ptAt(s1,0),L0=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L0,uy=(b[1]-a[1])/L0;const L1=L0+4,x=a[0]-ux*2,y=a[1]-uy*2,W=13.4;
  MALL={x,y,ux,uy,L:L1,W,H:6.6,cx:(a[0]+b[0])/2,cy:(a[1]+b[1])/2,e:elv((s0+s1)/2)};const M=MALL,P=(u,v)=>[x+ux*u-uy*v,y+uy*u+ux*v];const EL={el:M.e};
  for(let n=FAC.length-1;n>=0;n--){const f=FAC[n],px=(f.x1+f.x2)/2-x,py=(f.y1+f.y2)/2-y,u=px*ux+py*uy,v=-px*uy+py*ux;if(u>-14&&u<L1+14&&Math.abs(v)<40)FAC.splice(n,1)}
  for(let n=SPR.length-1;n>=0;n--){const f=SPR[n],px=f.x-x,py=f.y-y,u=px*ux+py*uy,v=-px*uy+py*ux;if(u>-24&&u<L1+20&&Math.abs(v)<30)SPR.splice(n,1)}
  const w=(p,q,z0,z1,s,o)=>fq(p[0],p[1],q[0],q[1],z0,z1,s,{...EL,...(o||{})});
  const A7=(q)=>loja7(...q),bk=bk7(),ps=pas7();
  const ESQ=[['EMPÓRIO ESSENZA','#e8e0ee','#5a2a7a','#d8d0dc','l'],['TUDO FÁCIL','#1f7a4a','#ffffff','#c8d8d0'],['MULTIPLAYER GAMES','#16162a','#50e0ff','#2a2a48','c'],['QUIERO CAFÉ','#3a2418','#f0d8a8','#6a4428','r'],['EXPRESSO CAFÉ','#6a3a1c','#fff0d0','#7a5230','r'],['ROLA MOÇA','#f0a8c0','#5a1a3a','#e8d8dc'],['LOJAS PRATA','#c8ccd2','#22262e','#d8dce2'],['IMPÉRIO DAS PORÇÕES','#7a1c1c','#ffd890','#5a3420','r'],['ARCOPLEX CINEMA','#1a1a3a','#ffd23f','#242448','c'],['ALEMÃO BATATA','#e8b020','#3a1c0c','#7a5230','r'],['BORBOÁ','#e6f0ea','#2a6a5a','#dce4e0'],['DMF ESPORTES','#1c1c1f','#ffffff','#a8b4c4'],bk,0,['AMERICANAS','#e6001a','#ffffff','#d8dce0','l']];
  const DIR=[['WINNER GAMES','#20205a','#ffd23f','#2a2a48','c'],['BENOIT','#d42a2a','#ffffff','#d0d8e0'],['ATRIBUTO DIVINO','#2a1a22','#f0d0a0','#e0d4d0'],['VITROLA','#f0c020','#1c1c1c','#e0d4bc','l'],['CACAU SHOW','#4a2414','#f0d0a0','#6a4428','l'],['LOJAS CALCI','#f2c230','#1c1c1c','#d8d4c8'],ps,0,['GAMBOA SURF','#1a8aa0','#ffffff','#c0dce4'],['ESPAÇOLASER','#6a2a9a','#ffffff','#e4dcec'],['OLHADA TEC','#3a3d44','#ffffff','#a8b4c4'],['PLANETA TERRA','#4a3020','#f6e2b8','#5a3a24','r'],['RENNER','#d01828','#ffffff','#e8e0dc'],['O BOTICÁRIO','#0f5a3c','#ffffff','#dce8e0','l'],['LUGGAGE','#22405a','#ffffff','#c8d0d8']];
  const n=15,sw=L1/n;for(const[g,T]of[[-1,ESQ],[1,DIR]])for(let i=0;i<n;i++){if(!T[i])continue;const dbl=T[i]===bk||T[i]===ps,p=P(i*sw,g*W),q=P((i+(dbl?2:1))*sw,g*W),sp=dbl?T[i]:A7(T[i]);g<0?w(p,q,0,5.2,sp):w(q,p,0,5.2,sp)}
  // placas penduradas, para ler o nome de longe
  {const bl=(f)=>lsp(80,80,null,f);const b1=bl(g=>{g.fillStyle='#f5ebdc';g.fillRect(0,0,80,80);bkLogo(g,40,40,30)}),b2=bl(g=>{g.fillStyle='#ffffff';g.fillRect(0,0,80,80);g.fillStyle='#1b2f7a';g.fillRect(0,0,80,8);g.fillRect(0,72,80,8);T7(g,'Passarela',40,34,17,'#1b2f7a','center',74);T7(g,'SUPERMERCADO',40,54,10,'#d8261c','center',74)});
   for(const u of[12*sw-.5,14*sw+.2]){const p=P(u,-W),q=P(u,-W+3);w(p,q,2.7,5.7,b1)}for(const u of[6*sw-.5,8*sw+.2]){const p=P(u,W-3),q=P(u,W);w(p,q,2.7,5.7,b2)}}
  const sof=lsp(64,16,null,(g,W2,h)=>{g.fillStyle='#f4eee0';g.fillRect(0,0,W2,h);g.fillStyle='#ffdf90';g.fillRect(0,11,W2,3);g.fillStyle='#d8d0be';g.fillRect(0,0,1,h)});
  for(let i=0;i<n;i++)for(const g of[-1,1]){const p=P(i*sw,g*W),q=P((i+1)*sw,g*W);w(p,q,5.2,6.6,sof)}
  // paredes de fora do prédio (195 m de comprimento)
  {const ext=lsp(192,80,g=>{g.fillStyle='#d4d3cf';g.fillRect(0,0,192,80);g.fillStyle='#bebdb8';for(let i=0;i<192;i+=24)g.fillRect(i,0,2,66);g.fillStyle='#8a4a30';g.fillRect(0,0,192,9);g.fillStyle='#6a6c72';g.fillRect(0,66,192,14)},g=>{g.fillStyle='#ffe9b0';g.fillRect(0,10,192,2);for(let i=14;i<192;i+=48)g.fillRect(i,30,20,8)});for(let u=0;u<L1-1;u+=L1/8)for(const g of[-1,1]){const p=P(u,g*23),q=P(u+L1/8,g*23);g<0?w(q,p,0,10,ext):w(p,q,0,10,ext)}}
  // fachada para a BR: totem branco, marquise escura e a porta por onde os karts entram
  const fw=46,logo=(g,cx,cy,k,c)=>{g.strokeStyle=c;g.lineWidth=k*.1;for(let i=0;i<6;i++){const a=i*Math.PI/3;g.beginPath();g.arc(cx+Math.cos(a)*k*.45,cy+Math.sin(a)*k*.45,k*.45,0,7);g.stroke()}g.beginPath();g.arc(cx,cy,k,0,7);g.stroke()};
  const f1=lsp(736,256,g=>{g.fillStyle='#d9d8d4';g.fillRect(0,96,736,160);g.fillStyle='#c4c3bf';for(let i=0;i<736;i+=46)g.fillRect(i,96,2,50);g.fillStyle='#4a4c52';g.fillRect(0,144,736,26);g.fillStyle='#efeeea';g.fillRect(268,0,200,170);g.fillStyle='#dddcd8';g.fillRect(268,0,8,170);
     g.fillStyle='#3a3c42';g.fillRect(180,136,376,20)},g=>{g.fillStyle='#ffe9b0';g.fillRect(0,170,736,4);g.fillRect(180,156,376,4);g.fillStyle='#fff6dc';g.fillRect(262,0,5,136);g.fillRect(469,0,5,136);logo(g,368,38,24,'#ffffff');T7(g,'LAJEADO',368,84,31,'#ffffff');T7(g,'SHOPPING',368,115,31,'#ffffff');
     g.fillStyle='#ff3a4a';g.fillRect(268,132,200,3);const gl=(x0,x1)=>{for(let x=x0;x<x1;x+=30){g.fillStyle='#ffe6ac';g.fillRect(x,182,27,60);g.fillStyle=['#d8483a','#2f78c8','#e8b030','#3a9a5a'][(x/30|0)&3];g.fillRect(x+7,204,12,38)}};gl(12,140);gl(596,722)});
  {const c=f1,x0=Math.round(368-W*16),x1=Math.round(368+W*16),yt=Math.round(256-6.2*16);for(let yy=yt;yy<256;yy++)for(let xx=x0;xx<x1;xx++)c.px[yy*736+xx]=0;const p=P(-.1,-23),q=P(-.1,23);w(p,q,0,16,c)}
  // o totem é escuro no logo para ler de longe
  // fachada do São Cristóvão: painéis cor de tijolo (vista por quem olha para trás/lateral)
  const f2=lsp(736,224,g=>{g.fillStyle='#9a4a2c';g.fillRect(0,0,736,224);for(let i=0;i<736;i+=23){g.fillStyle=(i/23)&1?'#a65232':'#8e4226';g.fillRect(i,0,21,140)}g.fillStyle='#e6e4de';g.fillRect(150,116,440,20)},g=>{g.fillStyle='#ffe9b0';g.fillRect(150,136,440,4);logo(g,372,62,22,'#fff');T7(g,'LAJEADO',250,64,42,'#fff');T7(g,'SHOPPING',500,64,42,'#fff')});
  {const c=f2,x0=Math.round(368-W*16),yt=224-99;for(let yy=yt;yy<224;yy++)for(let xx=x0;xx<x0+2*W*16;xx++)c.px[yy*736+xx]=0;const p=P(L1+.1,23),q=P(L1+.1,-23);w(p,q,0,14,c)}
  shopSpr();cartSpr();let r=9;const rn=()=>(r=(r*16807)%2147483647)/2147483647;
  // gente parada olhando vitrine, gente andando, clientes saindo das lojas com sacolas e carrinhos saindo do Passarela
  for(let u=3;u<L1-2;u+=2.6)for(const g of[-1,1]){if(rn()<.42)continue;const p=P(u+rn(),g*(11.4+rn()*1.4));SPR.push({x:p[0],y:p[1],z:0,img:'shp'+(rn()*8|0)+'0',w:1.32})}
  M.wk=[];const WK=(o,img,wd)=>{const p=P(o.u,o.v||0),q={x:p[0],y:p[1],z:0,img,w:wd||1.32,anim:rn()*6};SPR.push(q);M.wk.push({...o,q})};
  for(let i=0;i<64;i++){const g=i&1?1:-1;WK({k:0,u:rn()*L1,v:g*(8.7+rn()*2.6),sp:(rn()<.5?-1:1)*(.9+rn()*.8)},'shp'+(rn()*8|0))}
  for(let i=0;i<n;i++)for(const g of[-1,1])for(let j=0;j<2;j++){if(g>0&&(i===6||i===7))continue;WK({k:1,u:(i+.35+.3*rn())*sw,g,T:11+rn()*8,f:rn(),l:(rn()<.5?-1:1)*(5+rn()*10),v0:9+rn()*2},'shp'+(rn()*8|0))}
  for(let i=0;i<9;i++)WK({k:1,u:(6.25+1.5*(i/9))*sw,g:1,T:20+rn()*6,f:i/9,l:(i&1?-1:1)*(16+rn()*16),v0:8.9+rn()*1.8},'cart'+(i%4),2.1);
  SPRITES.vaso7=lsp(40,64,g=>{g.fillStyle='#e8e6e0';g.fillRect(8,44,24,20);g.fillStyle='#cfccc4';g.fillRect(26,44,6,20);g.strokeStyle='#2f8a3e';g.lineWidth=4;for(const [x,y] of [[2,20],[10,6],[20,1],[30,7],[38,20]]){g.beginPath();g.moveTo(20,46);g.quadraticCurveTo(20,20,x,y);g.stroke()}});
  for(let u=12;u<L1-6;u+=24)for(const g of[-1,1]){const p=P(u,g*8.4);SPR.push({x:p[0],y:p[1],z:0,img:'vaso7',w:1.7})}
  const bn=lsp(160,40,null,g=>{g.fillStyle='#1a1a5a';g.fillRect(0,0,160,40);g.fillStyle='#ffd23f';g.fillRect(0,0,160,3);g.fillRect(0,37,160,3);T7(g,'LIQUIDA KART  ->',80,21,17,'#ffd23f','center',150)});
  for(const u of[L1*.3,L1*.58,L1*.93]){const p=P(u,-3.8),q=P(u,3.8);w(p,q,4.5,6.4,bn)}
  for(const g of[-1,1])for(const d of[17,21]){const p=P(-9,g*d);SPR.push({x:p[0],y:p[1],z:0,img:'palm7',w:6});NLT.push({x:p[0],y:p[1],z:1,c:hex('#ffd890'),R:2.4,P:6,k:.8})}
  const p=P(-6,0);NLT.push({x:p[0],y:p[1],z:4,c:hex('#ffe6b0'),R:0,P:14,k:1.1});const q=P(L1+6,0);NLT.push({x:q[0],y:q[1],z:4,c:hex('#ffe6b0'),R:0,P:14,k:1})}
