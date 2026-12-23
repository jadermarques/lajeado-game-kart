// ---------------------------------------------------------------- fachadas reais por ficha (CIR.fx): cada prédio do Street View vira uma caixa com a frente e os lados pintados
// ficha: {s0,s1,sd,h,c,n,j,g,S,a,k,x,...} (ver scripts/circuito6/fx6.py). Tudo em metros; z sobe a partir da calçada.
function fxTxt(g,s,x0,x1,y0,y1,c,it){let z=Math.max(4,(y1-y0)*.8);const F=q=>(it?'italic bold ':'bold ')+q+'px '+(it?'serif':'sans-serif');g.font=F(z);const w=g.measureText(s).width,m=(x1-x0)*.93;if(w>m){z=Math.max(4,z*m/w);if(z<(y1-y0)*.42)z=Math.min((y1-y0)*.62,z*1.25)}
  g.font=F(z);g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(s,(x0+x1)/2,(y0+y1)/2+z*.05,m)}
const fxMix=(c,k)=>{const v=parseInt(c.slice(1),16),f=q=>Math.max(0,Math.min(255,k>0?q+(255-q)*k:q*(1+k)))|0;return'rgb('+f(v>>16)+','+f(v>>8&255)+','+f(v&255)+')'};
function fxPaint(o,L,side){const H=o.h,m=Math.min(H>18?6:H>11?8:12,340/L),W=Math.max(8,L*m|0),HH=Math.max(8,H*m|0);return[W,HH,g=>{
  const R=(c,x,z0,w,z1)=>{g.fillStyle=c;g.fillRect(x*m,(H-z1)*m,w*m,(z1-z0)*m)},T=(s,x0,x1,z0,z1,c,it)=>fxTxt(g,s,x0*m,x1*m,(H-z1)*m,(H-z0)*m,c,it);
  const P=(c,...q)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<q.length;i+=2)g[i?'lineTo':'moveTo'](q[i]*m,(H-q[i+1])*m);g.fill()},O=(c,x,z,r,r2)=>{g.fillStyle=c;g.beginPath();g.ellipse(x*m,(H-z)*m,r*m,(r2||r)*m,0,0,7);g.fill()};
  const vid=(x,z0,w,z1,c,fr)=>{R(fr||'#23272d',x,z0,w,z1);const b=.1;R(c||'#8fbedd',x+b,z0+b,w-2*b,z1-b);P('rgba(255,255,255,.38)',x+w*.15,z1-b,x+w*.45,z1-b,x+w*.25,z0+b,x+b,z0+b,x+b,z0+(z1-z0)*.4)};
  const a=o.a||fxMix(o.c,-.3),dk=fxMix(o.c,-.16),lt=fxMix(o.c,.4),k=o.k;
  // formas com recorte (o resto fica transparente)
  if(k==='p'){if(side){R(o.tc,0,H-1.3,L,H);R('#f6f6f6',0,H-.5,L,H-.3);return}const np=Math.max(2,Math.round(L/9));for(let i=0;i<np;i++){const x=1.2+i*(L-2.9)/(np-1);R('#d8dce0',x,0,.5,H-1.2);R('#9aa0a8',x+.36,0,.14,H-1.2)}
    if(o.x!=='obra'&&!/AUTOM/.test((o.S||[['']])[0][0]))for(let i=0;i<np-1;i++){const x=1.2+(i+.5)*(L-2.9)/(np-1);R('#f4f4f4',x-.7,.2,1.5,1.9);R(o.x==='charrua'?'#d0202a':o.tc,x-.7,1.5,1.5,1.9);R('#22262c',x-.4,1,.9,1.35)}
    else if(o.x!=='obra')for(let i=0;i<L/3.1-1;i++){const c=['#b8303a','#f0f0f0','#2d5fa8','#26282c','#c0c4c8'][i*3%5],x=.6+i*3.1;R(c,x,.35,2.7,.95);R(c,x+.5,.9,1.6,1.4);R('#9cc9e8',x+.65,.95,1.3,1.32);O('#141414',x+.6,.35,.32);O('#141414',x+2.1,.35,.32)}
    R(o.tc,0,H-1.4,L,H);R(o.x==='br'?'#f2c81e':o.x==='charrua'?'#d0202a':'#f4f6f6',0,H-1.4,L,H-1.15);R('rgba(255,255,255,.35)',0,H-.2,L,H)}
  else if(k==='c'||k==='t'){const ev=Math.min(H*.34,2.3),e=H-ev,rf=o.r||'#a8583e';if(side){R(o.c,0,0,L,e);R(dk,0,0,L,.4);for(let i=0;i<L/3.4-.6;i++)vid(1+i*3.4,1.1,1.3,2.4,'#7aa4bc','#f4f0e6');R(rf,0,e-.35,L,e);return}
    if(k==='c')P(rf,0,e-.2,L*.24,H,L*.76,H,L,e-.2);else P(rf,0,e-.15,.7,H,L-.7,H,L,e-.15);g.globalAlpha=.3;for(let z=e;z<H;z+=.34)R('#3a1a10',0,z,L,z+.09);g.globalAlpha=1;
    // apaga o que as telhas pintaram fora do telhado
    g.globalCompositeOperation='destination-in';if(k==='c')P('#000',0,e-.2,L*.24,H,L*.76,H,L,e-.2);else P('#000',0,e-.15,.7,H,L-.7,H,L,e-.15);g.globalCompositeOperation='source-over';
    R(o.c,.45,0,L-.9,e-.15);R(fxMix(o.c,-.3),.45,e-.45,L-.9,e-.15);R(dk,.45,0,L-.9,.35);
    if(k==='c'){const f2=e>4.4;for(let z=0;z<(f2?2:1);z++){const b=z*2.75;for(let i=0;i<Math.max(2,L/3.6|0);i++){const x=1.2+i*(L-3.9)/Math.max(1,(L/3.6|0)-1);if(!z&&i===1)R('#6a4028',x+.15,.1,1.1,2.35);else{vid(x,b+1,1.5,b+2.35,'#86b4cc','#f8f4ea');R(fxMix(rf,-.2),x-.4,b+1,.35,b+2.35);R(fxMix(rf,-.2),x+1.55,b+1,.35,b+2.35)}}if(z)R('#f4f0e8',1,b-.1,L-2,b+.12)}
      if(!f2){P(rf,L*.52,2.6,L*.6,3.5,L*.88,3.5,L*.96,2.6);R('#f0ece2',L*.56,0,.22,2.6);R('#f0ece2',L*.9,0,.22,2.6)}}}
  else if(k==='g'||k==='z'||k==='e'){const e=H*.68;if(side){R(o.c,0,0,L,e);R(dk,0,0,L,.4);for(let x=.7;x<L;x+=1.1)R(dk,x,.4,.08,e);R('#7a8088',0,e-.3,L,e);return}
    if(k==='g'){P(o.c,0,0,0,e,L/2,H,L,e,L,0);P('#6a7078',0,e,L/2,H,L,e,L,e-.35,L/2,H-.4,0,e-.35)}
    else if(k==='z'){const n=L>18?2:1;for(let i=0;i<n;i++){const x=i*L/n,w=L/n;P(o.c,x,0,x,e,x+w/2,H,x+w,e,x+w,0);P(fxMix(o.c,-.25),x,e,x+w/2,H,x+w,e,x+w,e-.3,x+w/2,H-.35,x,e-.3)}}
    else for(let i=0;i<5;i++)R(i?o.c:o.c,i*L*.07,0,L*(1-i*.14),e+i*(H-e)/4)}
  else if(k==='m'){R(o.c,0,0,L,H);R(lt,0,H-.22,L,H);if(!side&&o.x!=='pedra')for(let x=0;x<L;x+=3)R(dk,x,0,.14,H)}
  else{R(o.c,0,0,L,H);R(lt,0,H-.35,L,H);R(dk,0,H-.45,L,H-.35)}
  if(side){// lado: parede lisa com poucas janelas, na mesma altura dos andares da frente
    if(!k&&o.dep!==.6&&o.dep!==.5&&o.dep!==.4&&o.dep!==1){R(fxMix(o.c,-.1),0,0,L,H-.45);const n=o.n||0,fh=n?(H-4.3)/n:0;
      if(o.j==='v')for(let z=.6;z<H-1;z+=1.7)for(let x=.4;x<L-1.2;x+=1.9)vid(x,z,1.8,z+1.6,fxMix('#6aa0c8',((x+z)*3|0)%3*.12),'#2c3a48');
      else for(let i=0;i<n;i++)for(let x=1.4;x<L-1.4;x+=3.6)if(o.j!=='x')vid(x,4.4+i*fh,1.4,4.4+i*fh+Math.min(1.5,fh*.55),'#7aa8c4','#e8ecee');
      if(o.S&&o.S.length&&o.S[0][0]&&!n){const q=o.S[0];R(q[1],.4,q[5],L-.8,q[6]);T(q[0],.6,L-.6,q[5],q[6],q[2])}}
    if(FXX[o.x]&&FXX[o.x].length>9)FXX[o.x](R,T,P,O,L,H,vid,o,g,1);return}
  // andares de cima
  const G=o.n?3.1:0,bs=o.S&&o.S.length?Math.max(...o.S.map(q=>q[5]<4.7?q[6]:0)):0,z0=Math.max(G+.3,bs+.15),n=o.n||0,fh=n?(H-.6-z0)/n:0;
  if(k!=='p'&&k!=='m')for(let i=0;i<n;i++){const b=z0+i*fh,t=b+fh;if(i)R(dk,0,b-.06,L,b+.08);
    if(o.j==='r'){R('#20262e',.5,b+fh*.24,L-1,t-fh*.16);for(let x=.6;x<L-1.3;x+=1.5)vid(x,b+fh*.27,1.4,t-fh*.19,((x*2|0)+i)%5?'#5f8cac':'#a8d0e6','#20262e')}
    else if(o.j==='j'){const c=Math.max(1,Math.round((L-1)/3)),s=(L-.8)/c;for(let q=0;q<c;q++)vid(.4+q*s+s*.22,b+fh*.24,s*.56,t-fh*.2,(q+i*2)%4?'#7fb0cc':'#f0d898','#f6f6f2')}
    else if(o.j==='b'){const c=Math.max(1,Math.round(L/7)),s=L/c;for(let q=0;q<c;q++){const x=q*s;vid(x+s*.06,b+fh*.28,s*.2,t-fh*.2,'#8ab8d0','#f4f4f0');vid(x+s*.74,b+fh*.28,s*.2,t-fh*.2,(q+i)%3?'#8ab8d0':'#f0d898','#f4f4f0');R('#2a3038',x+s*.32,b+.1,s*.36,t-.25);vid(x+s*.36,b+.2,s*.28,t-.45,'#5f88a0','#1c2026');R(a,x+s*.29,b,s*.42,b+fh*.36);R(fxMix(a.length===7?a:'#888888',.35),x+s*.29,b+fh*.33,s*.42,b+fh*.38)}}
    else if(o.j==='v'){R('#1f3448',.25,b,L-.5,t);for(let x=.3,q=0;x<L-.9;x+=1.7,q++)for(let y=0;y<2;y++)R(['#5f9ccc','#7ab8e0','#4a84b4','#a4d4ee','#6aa8d4'][(q*2+y*3+i*4)%5],x,b+y*fh/2+.06,1.6,b+(y+1)*fh/2-.04)}}
  if(!n&&o.j==='v'&&!k)for(let x=.4,q=0;x<L-1;x+=2.1,q++)vid(x,bs?.3:.3,2,Math.min(H-.8,bs>4.7?H-2:H-.8),q%3?'#7fb0d0':'#a8d4ea','#30363e');
  if(!n&&o.j==='r'){R('#20262e',.6,H*.55,L-1.2,H*.82);for(let x=.7;x<L-1.6;x+=1.8)vid(x,H*.56,1.7,H*.81,'#6f9cb8','#e8ecee')}
  if(!n&&o.j==='j'&&!k)for(let x=1;x<L-2.4;x+=3.6)vid(x,1.2,2,2.7,'#7fb0cc','#f6f6f2');
  // térreo
  const gr=o.g||(o.S&&o.S.length?'v':'x');if(k!=='c'&&k!=='p'&&k!=='m'){const t=Math.min(3,H-.6);
    if(gr==='v'&&!(o.j==='v'&&!n)){R('#1c2026',.35,0,L-.7,t);for(let x=.5,q=0;x<L-1.6;x+=2.3,q++){const c=['#f4dca8','#cfe6f2','#ffe9bc','#b8d8ea'][(q*3+(L|0))%4];vid(x,.35,2.15,t-.1,o.gc&&q%2?o.gc:c,'#1c2026');if(q%2===0){R(['#c8584a','#4a7ab0','#e0b040','#6a8a5a'][(q+(L|0))%4],x+.4,.4,.45,1.5);R(['#3a3f46','#b0608a','#5a9a9a','#a87040'][(q*5+(L|0))%4],x+1.1,.4,.5,1.7)}}R(fxMix(o.c,-.35),0,0,L,.35);if(o.S&&o.S.length){R(fxMix(a.length===7?a:'#444444',-.1),0,t-.12,L,t+.14)}}
    else if(gr==='g'){for(let x=.6;x<L-2.6;x+=3.4){R('#8a9098',x,0,2.8,2.6);for(let z=.4;z<2.6;z+=.42)R('#6a7078',x,z,2.8,z+.08)}}
    else if(gr==='d'){for(let x=.8,q=0;x<L-2.8;x+=3.8,q++){R(o.gc||(q%2?'#3a4048':'#9aa2aa'),x,0,3,2.8);for(let z=.35;z<2.8;z+=.35)R('rgba(0,0,0,.18)',x,z,3,z+.07);R(lt,x-.1,2.8,3.2,2.95)}}
    else if(gr==='p'){R('#2a2f36',.3,0,L-.6,2.9);for(let x=.3;x<L-.4;x+=3.4)R(lt,x,0,.5,2.9);for(let x=1.2,q=0;x<L-2;x+=3.4,q++)if(q%2)vid(x,.1,2,2.6,'#ffe2a0');else{R(['#b8303a','#e8e8e8','#2d5fa8'][q%3],x-.1,.3,2.1,1);O('#101010',x+.3,.3,.28);O('#101010',x+1.6,.3,.28)}}
    else R(dk,0,0,L,.5)}
  if(FXX[o.x])FXX[o.x](R,T,P,O,L,H,vid,o,g,0);
  for(const q of o.S||[]){const x=q[3]*L,w=(q[4]-q[3])*L;R(q[1],x,q[5],w,q[6]);if(q[1]!==o.c)R(fxMix(q[1],-.3),x,q[5],w,q[5]+.1);if(q[0])T(q[0],x,x+w,q[5],q[6],q[2],o.it)}
  if(FXX[o.x+'_'])FXX[o.x+'_'](R,T,P,O,L,H,vid,o,g)}]}
// desenho próprio de cada estabelecimento (logos e detalhes); com "_" no fim, por cima dos letreiros. x em m a partir da esquerda de quem olha a fachada
const FXX={
 brincasa:(R,T,P,O,L,H,v)=>{P('#f04a9a',L*.42,5.9,L*.58,6.5,L*.74,5.9,L*.74,5.6,L*.58,6.15,L*.42,5.6);T('brin',L*.28,L*.52,4.1,5.8,'#2a62c8');T('casa',L*.52,L*.78,4.1,5.8,'#2a62c8');P('#f04a9a',L*.42,3.95,L*.58,3.6,L*.74,3.95,L*.74,4.15,L*.58,3.85,L*.42,4.15);R('#f4b8d0',0,3.05,L,3.3);for(let i=0;i<3;i++)P('#e84a90',2+i*8,3.05,3+i*8,3.05,3.6+i*8,2.4,2.8+i*8,2.2);for(let i=0;i<4;i++){R('#2a4a9a',.8,3.7+i*.6,.4,4.1+i*.6);R('#6a7a9a',1.5,3.8+i*.6,2.6,4+i*.6)}},
 mural:(R,T,P,O,L,H,v)=>{P('#b8564a',-.1,H-.9,0,H,L,H,L,H-.9);O('#2f5fb0',3,5.6,1.7,1.1);O('#d83a4a',5.2,5.4,1.5,1);O('#f4f0ea',4.1,5.7,.8,.7);O('#1f3f7a',2.6,5.2,.7);R('#c8263a',8.5,4.6,1,6.4);v(11,4.8,2.2,6.2);v(15,4.8,2.2,6.2)},
 runmore:(R,T,P,O,L,H)=>{R('#1d2023',0,3.1,L,5.6);for(let x=0;x<L;x+=.55)R('#3c4147',x,3.1,.14,5.5);T('RUN MORE',1,9,3.9,5.1,'#ffffff');for(const x of[11.5,20.5]){R('#5a8a34',x,2.9,2.8,5.6);for(let i=0;i<46;i++)O(['#7fb04a','#3f6a28','#a0c868','#5f9a3a'][i%4],x+(i*7%27)/10,2.4+(i*11%31)/10,.24)}R('#4f7f30',11.8,.2,1.2,3)},
 marasca:(R)=>{R('#c89048',9.5,4.7,.5,15.3)},
 schutz:(R,T,P,O,L,H)=>{for(let i=0;i<2;i++){const x=L*(.25+i*.5);R('#5a5e66',x-1.5,5.3,3,7.7);R('#fafafa',x-1.38,5.42,2.76,7.58);T('SCHUTZ',x-1.3,x+1.3,6.9,7.5,'#26282c');P('#6a6e76',x-.6,5.6,x+.6,5.6,x+.4,6.6,x-.3,6.7)}},
 pilares:(R,T,P,O,L,H)=>{for(let x=1;x<L;x+=5.4)R('#7a4a2c',x,0,.9,H)},
 hyundai:(R,T,P,O,L,H,v,o,g)=>{R('#f4f4f4',0,0,L,3.4);O('#ffffff',L/2,7.3,1.1,.62);O('#d0202a',L/2,7.3,.9,.46);T('H',L/2-.7,L/2+.7,6.9,7.7,'#fff',1)},
 imec:(R,T,P,O,L,H)=>{R('#b8502a',0,0,1.2,H);R('#b8502a',L-1.2,0,1.2,H);for(let z=.4;z<H;z+=.5)R('rgba(255,220,190,.16)',0,z,L,z+.09);O('#ffffff',L/2,6.6,4.3,1.75);O('#1f2f8a',L/2,6.6,4,1.5);T('imec',L/2-3,L/2+3,5.7,7.6,'#ffffff',1);R('#d0202a',L/2-2.2,5.45,4.4,5.7)},
 faixas:(R,T,P,O,L,H)=>{for(let i=0;i<4;i++)R('#4a5058',4+i*8,4,1.8,H-.6)},
 caixa_:(R,T,P,O,L,H)=>{R('#1f6fc0',0,4.7,L,5.7);P('rgba(255,255,255,.28)',3,H,9,H,5,6,1,6);P('rgba(255,255,255,.2)',15,H,18,H,13,6,10,6);R('#dfe4e8',0,H-.7,L,H)},
 seta_:(R,T,P,O,L,H)=>{P('#f2c81e',.4,3.75,1.2,4.45,2,3.75,1.2,3.15);P('#1c1c1c',.8,3.5,1.2,4.1,1.6,3.5)},
 ativa_:(R,T,P,O,L,H)=>{for(let x=0;x<L;x+=.5)R('rgba(120,150,140,.3)',x,3,.1,H-.4);R('#1f8a5a',1.4,3.5,L-2.6,5.4);T('ATIVA',4.2,L-1.4,3.6,5.3,'#fff');P('#a8d84a',1.8,3.9,2.8,5.1,3.8,3.9);P('#f2d23a',2.4,3.9,2.8,4.4,3.2,3.9)},
 cobogo:(R,T,P,O,L,H)=>{R('#fafafa',0,3.1,L,H);for(let z=3.4;z<H-.4;z+=.5)for(let x=.3;x<L-.3;x+=.5)R('#b8bec6',x+((z*2|0)&1)*.2,z,.22,z+.22);for(const x of[1.4,5.2])R('#4f8a3a',x,5.2,2.2,5.9)},
 antares_:(R,T,P,O,L,H)=>{P('#1f4fa8',1.1,3.4,1.9,4.6,2.7,3.4,2.2,3.4,1.9,3.9,1.6,3.4);R('#f07a2a',L*.62,5.4,4.6,7.4);T('ALUGUE',L*.63,L*.63+4.2,6.2,7.2,'#fff')},
 quero:(R,T,P,O,L,H)=>{R('#f4f4f0',1.5,5.4,L-3,H-.6);for(let i=0;i<4;i++)R('#1f9a4a',3+i*3.7,5.4,.7,H-.6);R('#1f9a4a',0,3.2,L,5.1);R('#f2d01e',0,3,L,3.25);T('QUERO-QUERO',1,L-1,3.4,5,'#fff');R('#f2d01e',0,0,1,3);R('#f2d01e',L-1,0,1,3)},
 pedra:(R,T,P,O,L,H)=>{for(let z=0,i=0;z<H;z+=.42,i++)for(let x=(i&1)*-.4;x<L;x+=.9)R(['#8a7c6e','#6a5e54','#9a8c7c','#5f5349'][(x*7+i*3|0)&3],x,z,.82,z+.35)},
 tijolo:(R,T,P,O,L,H,v,o)=>{for(let z=.5;z<H-.5;z+=.55)R('rgba(255,235,215,.13)',0,z,L,z+.08)},
 apolo:(R,T,P,O,L,H)=>{R('#1f6a3a',0,H-1.1,L,H);for(let x=0;x<L;x+=6.2)R('#1f6a3a',x,0,.55,H);R('#f8faf8',.6,3.1,L-1.2,5.7);for(let i=0;i<26;i++)O(['#8a6ac0','#3a8ac0','#5ab06a'][i%3],1+i*L/27,5.35,.24,.14);T('AUTO PEÇAS',2,L*.45,3.3,5,'#1f8a3a');T('APOLO',L*.46,L-2,3.1,5.4,'#12a03a')},
 apolo2:(R,T,P,O,L,H)=>{R('#1f6a3a',0,H-1,L,H);R('#1f6a3a',0,4.6,L,5);for(let x=0;x<L-.3;x+=6.1)R('#1f6a3a',x,0,.5,H);R('#f8faf8',L-11,3,10,4.6);T('APOLO',L-10.6,L-1.4,3,4.6,'#12a03a');for(let x=2;x<L-6;x+=6.1)R('#5f7f92',x,5.7,3.6,7.6)},
 quinta:(R,T,P,O,L,H,v)=>{R('#f08a1e',0,6.4,L,H);for(let x=1;x<L*.55;x+=3)v(x,3.4,2.8,6,'#4a7ab8','#1f3a74');R('#1f3f8a',L*.55,3.2,L*.42,5.9);O('#f4f4f4',L*.6,4.55,.9);O('#1f3f8a',L*.6,4.55,.45);T('QUINTA RODA',L*.64,L*.96,3.6,5.5,'#fff');R('#1f3a74',0,3,L,3.3)},
 resolve_:(R,T,P,O,L,H)=>{R('#f07a2a',2.2,3.5,.7,4.6);R('#2a62c8',3,3.5,.7,4.1)},
 arcos:(R,T,P,O,L,H,v)=>{},
 fbnet:(R,T,P,O,L,H)=>{R('#25282e',2,4.2,L-3,H-.6);T('FB',3,L*.42,5.6,7.4,'#4aa0e8');T('NET',L*.42,L*.8,5.6,7.4,'#7ad84a');for(let i=0;i<3;i++)R('#4aa0e8',L*.82,5.8+i*.5,1.6-i*.3,6.05+i*.5)},
 clube:(R,T,P,O,L,H,v)=>{R('#26303a',1.4,0,L-2.8,H-2.2);for(let x=1.8;x<L-3;x+=3)v(x,.3,2.8,H-2.5,'#9cc4d8');for(let x=.2;x<L;x+=L/5-.2)R('#ffffff',x,0,.8,H-2);R('#ffffff',0,H-2.2,L,H);T('CLUBE SETE DE SETEMBRO',1.5,L-1.5,H-1.8,H-.5,'#1f4f9a')},
 chapa:(R,T,P,O,L,H)=>{for(let x=0;x<L;x+=.8)R('rgba(40,50,60,.16)',x,3,.2,H-.4)},
 charrua_:(R,T,P,O,L,H)=>{O('#ffffff',L*.32,H-.75,1.15,.62);P('#d0202a',L*.32-.8,H-1,L*.32+.9,H-.35,L*.32+.2,H-1.05,L*.32-.1,H-.75)},
 totchar:(R,T,P,O,L,H)=>{R('#d0202a',0,H-1.6,L,H);T('CHARRUA',.05,L-.05,H-2.2,H-1.65,'#d0202a');P('#fff',.4,H-1.1,2,H-.4,1.3,H-1.2);for(let i=0;i<4;i++){R('#1d2230',.3,1.8+i,L-.6,2.6+i);T(['5,79','6,19','4,29','6,05'][i],.3,L-.3,1.8+i,2.6+i,'#ffe04a')}},
 portao:(R)=>{R('#a83a34',5,0,5,4);for(let z=.4;z<4;z+=.4)R('#8a2c28',5,z,5,z+.08)},
 brigada_:(R,T,P,O,L,H)=>{R('#f4f4f4',L*.42,5.6,L*.16,7.8);O('#1f7a5a',L*.5,6.7,1,1);O('#f2d23a',L*.5,6.7,.6);O('#1f4fa8',L*.5,6.7,.35);R('#f4f4f4',0,3.3,L,3.7)},
 brf:(R,T,P,O,L,H)=>{for(let x=0;x<L;x+=4.6)R('#e0702a',x,0,.45,H);for(let z=3.2;z<H;z+=3)R('#e0702a',0,z,L,z+.3);R('#f4f6f8',2.2,.2,8,3.4);R('#f4f6f8',12,.2,8,3.4);R('#2a3038',2.2,0,17.8,.4)},
 brfred:(R,T,P,O,L,H,v,o,g,sd)=>{for(let z=2;z<H-.6;z+=.42)R('rgba(130,136,144,.22)',0,z,L,z+.07);R('#a82a2a',0,0,L,1.3);R('#7a828c',0,4,L,4.4);for(let x=0;x<L;x+=6)R('#8a929c',x,1.3,.5,H-.5)},
 extintor:(R,T,P,O,L)=>{O('#fff',L/2,1.7,.55,1.1);O('#d0202a',L/2,1.6,.4,.9);T('AMBIENTAL',.05,L-.05,3.2,4,'#fff')},
 linda:(R,T,P,O,L,H,v)=>{R('#f4f4f2',0,0,L*.62,3.9);for(let x=1;x<L*.6-2;x+=4.4)v(x,.6,3,3.2,'#31404c');for(let x=L*.66;x<L-2.4;x+=3.2)v(x,4,3,7.4,'#6f9ab4');for(let i=-2;i<3;i++){O(i%2?'#f0906a':'#f8b89a',3.7+i*.75,5.7+(2-Math.abs(i))*.2,.55,1.15)}T('LINDA',L*.36,L*.6,5.6,7.2,'#ffffff');T('import',L*.42,L*.58,4.6,5.5,'#f0a088',1);for(let i=0;i<4;i++)R('#c8ccd4',6.4,5+i*.5,3.4,5.16+i*.5)},
 porta:(R,T,P,O,L,H,v)=>{R('#f4f4f4',L*.42,0,3.4,2.8);v(3,1.2,2.4,2.6);v(L-5.4,1.2,2.4,2.6)},
 upa:(R,T,P,O,L,H,v)=>{R('#a4c46a',0,4.3,L,H);R('#f4f6ee',L*.36,2.9,L*.3,5.5);T('UPA',L*.37,L*.48,3.3,5.2,'#1f8a4a');T('24h',L*.48,L*.57,3.3,5.2,'#1f5fc0');R('#d0202a',L*.6,3.9,1.6,4.4);R('#d0202a',L*.6+.55,3.35,.5,4.95);R('#33424c',L*.44,0,L*.13,2.7)},
 cresci:(R,T,P,O,L,H)=>{R('#f4f4f0',L*.36,5.3,L*.34,H);T('CRESCI',L*.37,L*.69,6.9,8.2,'#2a2a2a');T('E PERDI',L*.37,L*.69,5.7,6.9,'#2a2a2a');R('#d86a2a',L*.72,5.6,.5,7.8);O('#d86a2a',L*.72+.5,7.9,.6,.4);R('#6ac4ec',0,3.1,L,5.2);O('#e8f6fc',2,4.8,1.2,.4);O('#e8f6fc',11,4.7,1.2,.4);R('#d83a2a',1,3.4,5.4,4.6);T('NÃO SERVE MAIS',1.1,6.3,3.9,4.6,'#fff');T('VEM CIRCULAR',7.2,L-.6,3.4,4.8,'#f2c81e')},
 azulgeo:(R,T,P,O,L,H)=>{P('#1f4fb8',0,3.2,L*.45,H,L*.8,H,L*.35,3.2);P('#3a8ae0',L*.35,3.2,L*.8,H,L,H,L,4.2,L*.7,3.2);R('#1f4fb8',0,3,L,3.3)},
 panvel_:(R,T,P,O,L,H)=>{R('#f07a1e',L*.42,0,2.6,3.2);R('#f07a1e',L*.8,0,1.2,3.2);R('#f4f6fa',0,3.3,L,3.6);O('#f07a1e',L*.26,4.7,.7)},
 outimec:(R,T,P,O,L,H,v,o,g,sd)=>{if(!sd)return;R('#1f2f8a',1,8.6,L-2,H-1);R('#e8622a',1,5.2,L-2,8.6);O('#f4f4f4',L/2,12.4,3,1.5);O('#1f2f8a',L/2,12.4,2.7,1.25);T('imec',2.4,L-2.4,11.3,13.4,'#fff',1);T('PERTO DE VOCÊ',1.3,L-1.3,6.2,7.8,'#fff')},
 br_:(R,T,P,O,L,H)=>{R('#f4f6f4',L*.62,H-1.2,3.2,H-.2);T('BR',L*.62,L*.62+3.2,H-1.2,H-.2,'#1f7a3a');P('#f2c81e',L*.2,H-1.1,L*.24,H-.2,L*.3,H-.2,L*.26,H-1.1)},
 totbr:(R,T,P,O,L,H)=>{R('#f4f6f4',0,H-2,L,H);T('BR',.1,L-.1,H-1.9,H-.1,'#1f7a3a');R('#f2c81e',0,H-2.3,L,H-2);for(let i=0;i<4;i++){R('#12301c',.2,1+i,L-.4,1.8+i);T(['5,89','6,29','4,35','6,09'][i],.2,L-.2,1+i,1.8+i,'#fff')}},
 verde:(R,T,P,O,L,H)=>{R('#4f7f30',1,3.6,4.4,7.2);for(let i=0;i<50;i++)O(['#7fb04a','#3f6a28','#5f9a3a'][i%3],1.2+(i*7%40)/10,3.8+(i*11%33)/10,.25);R('#1f3f8a',8,3.8,7,7);R('#d83a4a',8,3.8,7,4.6)},
 totsj:(R,T,P,O,L,H,v,o,g)=>{R('#f4f6fa',.15,1.4,L-.3,6.4);g.save();const m=g.canvas.height/H;g.translate(L/2*m,(H-3.9)*m);g.rotate(-Math.PI/2);T_(g,'São João',0,0,1.1*m,'#1f3f9a');g.restore();O('#d0202a',L/2,7.2,.6);R('#fff',L/2-.4,7.05,.8,7.35);R('#fff',L/2-.15,6.8,.3,7.6)},
 sicredi:(R,T,P,O,L,H,v)=>{for(let x=1;x<L-2.4;x+=3.4)v(x,5.3,2.4,7.2,'#7ab0d0');R('#3aa03a',0,3.1,L,4.8);O('#ffffff',2.2,3.95,.62);O('#3aa03a',2.35,3.95,.36);T('Sicredi',3.2,L*.75,3.2,4.7,'#fff');R('#8ad04a',0,3,L,3.15)},
 azulmeio:(R,T,P,O,L,H)=>{R('#2f64a8',0,4.6,L,8);for(let x=0;x<L;x+=1.5)R('#1c3f74',x,4.6,.14,8);R('#4a86cc',3,5,4,7.7)},
 toldo:(R,T,P,O,L,H)=>{for(let x=0,i=0;x<L;x+=.7,i++)R(i&1?'#c8382a':'#f6f0e4',x,2.4,.7,3.3);P('#7a5a4a',0,H-1,.3,H,L-.3,H,L,H-1)},
 persiana:(R,T,P,O,L,H,v)=>{},
 venez:(R,T,P,O,L,H)=>{R('#7a4a30',13,.2,6,2.8);for(let x=13.2;x<19;x+=.5)R('#a87048',x,.3,.24,2.7);R('#2f7a4a',2,5,.8,7);R('#2f7a4a',5,5,.8,7)},
 teal:(R,T,P,O,L,H)=>{R('#3ab0c0',0,3.4,2,H);R('#e8f0f0',2,3.3,L-2,3.5);O('#d83a4a',L*.45,4.5,.45);O('#d83a4a',L*.45+.6,4.5,.45);P('#d83a4a',L*.45-.42,4.4,L*.45+1.02,4.4,L*.45+.3,3.6)},
 autec:(R,T,P,O,L,H,v)=>{R('#1f5fb0',0,0,L,1.1);R('#e8f0ec',0,4.7,L,H);for(let i=0;i<12;i++)R('#7ac0a8',1+i*2.3,5.2,1.7,6);R('#26282c',8,0,4.6,3.4);R('#26282c',15,0,4,3.4);v(1.4,.8,5,3.2);T('AUTEC',1.2,8,3.5,4.7,'#1f4fa8')},
 deck:(R,T,P,O,L,H)=>{R('#eceef0',0,6.4,L,H);for(let i=0;i<4;i++){R('#2f5a34',L-7+i*1.6,.2,1.1,6.4);O('#3f7a40',L-6.45+i*1.6,6.2,.55,1)}R('#c8702a',2,0,2.4,2.9);for(let i=0;i<60;i++)R('rgba(255,255,255,.12)',(i*13%200)/10,(i*7%30)/10,.8,(i*7%30)/10+.2)},
 bola:(R,T,P,O,L,H,v)=>{O('#f4f4f4',L/2,3.7,1.65);O('#1a1b1e',L/2,3.7,1.5);T('BOLA DE NEVE',L/2-1.35,L/2+1.35,3.2,4.2,'#fff');R('#e8eaec',L/2-3,0,6,.3);v(1.6,1.2,2,2.6);v(L-3.6,1.2,2,2.6)},
 creme:(R,T,P,O,L,H)=>{R('#efe2c4',L*.3,3.2,L*.42,H-1);R('#c87c7c',L*.3,3.1,L*.42,3.4)},
 vivance:(R,T,P,O,L,H)=>{R('#c4c8cc',0,3.1,L,3.35);for(let x=0;x<L;x+=1.4)R('#2a2d32',x,H-1.4,.18,H);R('#2a2d32',0,H-1.5,L,H-1.3);R('#c8663a',L*.42,0,2.2,3)},
 borr:(R)=>{R('#c8202a',0,0,3,1.4);R('#1f4fb0',3,0,12,1.2)},
 container:(R,T,P,O,L,H)=>{for(let x=0;x<L;x+=.6)R('#8a3a28',x,.15,.22,H-.15);R('#f0d8c8',2,1.6,3,2.2)},
 brahma_:(R,T,P,O,L,H)=>{T('BRAHMA',.2,L*.17,3.2,4.1,'#fff');T('BRAHMA',L*.8,L-.2,3.2,4.1,'#fff');R('#d8352a',2,.3,7,2);T('RESENHA',2.1,8.9,.6,1.8,'#fff');R('#e8882a',L-8,.3,6.6,2);T('LANCHES',L-7.9,L-1.6,.6,1.8,'#fff')},
 vagas:(R,T,P,O,L,H)=>{R('#8a5a34',0,0,L,1.6);T('TEMOS VAGAS',.2,L-.2,2.6,4.1,'#fff');T('BRF',2.5,L-2.5,1.7,2.6,'#ffd23f')},
 placaroxa:(R,T,P,O,L,H)=>{R('#5a5e66',0,0,L,2.4);R('#7a5ab0',0,2.6,2.4,H-.3);O('#fff',1.2,3.7,.7)},
 obra:(R,T,P,O,L,H)=>{for(let x=0;x<L;x+=1.2)R('#8a3a18',x,H-1.4,.16,H);R('#e8eaec',4,0,14,3.4);R('#2a2e34',6,.2,3,2.6);R('#2a2e34',12,.2,3,2.6);P('#a87a4a',L-9,0,L-6,2.4,L-2,0)},
 branco:(R)=>{},
 matjb:(R,T,P,O,L,H)=>{R('#2f6a34',0,3.2,L,3.45);T('JARDIM BOTÂNICO',L*.2,L*.8,5.3,7.1,'#7ae04a');T('ELÉTRICA · FERRAGENS · TINTAS · HIDRÁULICA',.6,L-.6,3.6,5,'#6ad83a');R('#f2c81e',5,.4,1,1.6);R('#c8402a',9,.4,1.4,1.3);R('#3a7ac0',22,.4,1.6,1.8)},
 tapume:(R,T,P,O,L)=>{for(let x=1;x<L-1.4;x+=1.3)R(x*3%2<1?'#c8a070':'#b88c5c',x,.2,1.2,3)},
 viasul:(R,T,P,O,L,H,v,o,g,sd)=>{R('#f4f6f4',0,.5,L,H);R('#1f6a4a',0,.6,L,1.6);R('#26303a',.3,1.7,L-.6,2.8);if(sd)return;for(let x=1.6;x<L;x+=1.7)R('#f4f6f4',x,1.7,.1,2.8);T('VIASUL',2.4,7.4,.6,1.6,'#ffffff',1);P('#f07a1e',7.8,.6,8.6,1.6,9.4,1.6,8.6,.6);P('#f2c81e',8.8,.6,9.6,1.6,10.2,1.6,9.4,.6);R('#3a3f46',0,.3,L,.55);O('#141414',2,.45,.45);O('#141414',9,.45,.45)},
 maquina:(R,T,P,O,L,H,v,o,g,sd)=>{g.clearRect(0,0,g.canvas.width,g.canvas.height);if(sd)return;R('#26282c',.3,0,3.6,.8);R('#f2b81e',.4,.8,3.4,1.8);R('#f2b81e',1.4,1.8,1.6,3);R('#4a6a80',1.6,1.9,1.2,2.8);P('#e0a010',3,1.6,4.4,3.1,4.8,2.9,3.6,1.3);P('#e0a010',4.4,3.1,5.4,1,5,.9,4.3,2.7);P('#3a3f46',4.7,1.1,5.8,1.1,5.5,.3,4.8,.4)},
 // prefeitura (Rua Cel. Júlio May): bloco branco com o brasão, torre de aço corten com o jardim vertical, corpo de vidro
 pref1:(R,T,P,O,L,H,v,o,g,sd)=>{const B='#ffffff';R('#c4c9cc',0,0,L,1.5);R('#dfe3e5',0,1.4,L,1.55);
  if(sd){R(B,0,1.5,L,H);R('#c8652e',1,1.7,L-1,H-1.2);for(let x=1;x<L;x+=1.5)R('#a44c20',x,1.7,.1,H-1.2);for(let z=2.6;z<H-1.2;z+=1.3)R('#e08a50',1,z,L-1,z+.08);P('#3f7fb8',2,H-1.6,L,H-1.6,L,H-3.6,5,H-3.6);P('#8fd0f4',3,H-1.8,L-3,H-1.8,L-5,H-3.4,5.4,H-3.4);return}
  R(B,0,4.4,L,H);for(let x=0;x<L;x+=1.7)R('#d3d9dd',x,4.4,.08,H);for(let z=5.6;z<H;z+=1.2)R('#d3d9dd',0,z,L,z+.08);
  R('#c8652e',1.5,1.55,L-3,3.7);for(let x=1.5;x<L-1.5;x+=1.6)R('#a44c20',x,1.55,.1,3.7);R('#e89458',1.5,3.2,L-3,3.35);R('#ffe6a8',1.5,3.6,L-3,3.72);R('#262b31',0,3.75,L,4.5);R('#4a525b',0,4.38,L,4.5);
  const x=L*.36;O('#23282e',x,6.7,.95,1.05);O('#fff',x,6.75,.68,.78);O('#23282e',x,6.55,.42,.5);R('#23282e',x-.8,7.5,.35,8.1);R('#23282e',x-.18,7.5,.36,8.3);R('#23282e',x+.45,7.5,.35,8.1);R('#23282e',x-1.2,5.35,2.4,5.6);
  T('PREFEITURA DE',L*.46,L*.8,7,7.7,'#3a4148');T('LAJEADO',L*.45,L*.93,5.5,7.1,'#1c2126');for(let i=0;i<3;i++)R('#3a4046',2+i*5.5,.4,3,1.1)},
 pref2:(R,T,P,O,L,H,v)=>{R('#f4f6f7',0,0,L,H);v(.2,4.6,L-.4,H-.5,'#7cc0ea','#39434d');for(let x=1.6;x<L-.5;x+=1.6)R('#39434d',x,4.6,.12,H-.5);R('#262b31',0,3.75,L,4.5);R('#fff0c4',.2,1.5,L-.4,3.75);for(let x=.2;x<L;x+=1.5)R('#59636c',x,1.5,.12,3.75);for(let i=0;i<6;i++)R(i&1?'#d8dcde':'#c2c8cc',0,i*.25,L,(i+1)*.25);R('#8a9298',.3,.9,.1,2.3);R('#8a9298',L-.4,.9,.1,2.3)},
 pref3:(R,T,P,O,L,H,v,o,g,sd)=>{R('#bd5f2e',0,0,L,H);for(let z=0,i=0;z<H;z+=1.35,i++)for(let x=0;x<L;x+=1.5)R(['#c8642c','#d87a40','#b85824','#dc8248'][(x*2+i*3|0)&3],x+.05,z+.05,1.42,z+1.3);if(sd)return;
  R('#3f8f34',L*.36,.6,L*.3,H-.2);for(let i=0;i<150;i++)O(['#74c04c','#2f7a2c','#98dc68','#55a83c'][i%4],L*.38+(i*17%(L*2.6|0))/10,.9+(i*37%((H-1.4)*10|0))/10,.2);R('#ffe6a8',L*.34,.3,L*.34,.6)},
 pref4:(R,T,P,O,L,H,v,o,g,sd)=>{R('#c4c9cc',0,0,L,1.6);R('#ffffff',0,1.6,L,H);for(let z=2.3,i=0;z<H-1.1;z+=1.6,i++)for(let x=.9,q=0;x<L-1.8;x+=2,q++)R(['#6fbcec','#93d4f8','#58a6dc','#b4e6fc'][(q*3+i*2)&3],x,z,1.9,Math.min(H-.8,z+1.5));P('rgba(255,255,255,.42)',L*.2,H-.8,L*.42,H-.8,L*.22,2.3,L*.02+.9,2.3);
  if(sd)return;R('#bd5f2e',L*.52,1.6,L*.48,5.4);for(let x=L*.52;x<L;x+=1.5)R('#a44c20',x,1.6,.1,5.4);for(let z=2.8;z<5.4;z+=1.3)R('#e08a50',L*.52,z,L*.48,z+.08);R('#dfe3e5',0,1.5,L,1.65);R('#ffe6a8',.6,1.7,L*.5,1.85)},
 bandeiras:(R,T,P,O,L,H,v,o,g,sd)=>{g.clearRect(0,0,g.canvas.width,g.canvas.height);if(sd)return;for(let i=0;i<3;i++){const x=.6+i*L/3.1;R('#e8ecee',x,0,.14,H);const y=H-1.9;if(i===0){R('#1f9a4a',x+.14,y,2.2,H-.2);P('#f7d51e',x+.4,H-1.05,x+1.24,H-.4,x+2.1,H-1.05,x+1.24,H-1.7);O('#1f3f9a',x+1.24,H-1.05,.36)}else if(i===1){P('#1f9a4a',x+.14,y+.6,x+.14,H-.2,x+1.7,H-.2);P('#d83a2a',x+.14,y+.6,x+1.7,H-.2,x+2.34,H-.2,x+2.34,y+1.1,x+.7,y);P('#f7d51e',x+.14,y,x+.7,y,x+2.34,y+1.1,x+2.34,y)}else{R('#ffffff',x+.14,y,2.2,H-.2);R('#1f5fc0',x+.14,y+.6,2.2,y+1.15);O('#d83a2a',x+1.24,H-1.05,.34)}}}
};
function fxBoxes(B){CIR.fx.forEach((o,i)=>{const L=o.s1-o.s0,dep=o.dep||10,tr=o.k==='p'||o.k==='c'||o.k==='t'||o.k==='g'||o.k==='z'||o.k==='e'||o.k==='q'||o.x==='bandeiras';
  PAINT['fx'+i]=fxPaint(o,L,0);PAINT['fs'+i]=fxPaint(o,dep,1);
  ruaBox(B,o.s0,o.s1,o.sd*o.d,dep,{h:o.h,col:o.c,aw:'#7a8088',st:1,art:'fx'+i,side:'fs'+i,far:o.d>31?1:0,tr:tr?1:0,ev:o.k==='p'?0:o.k==='c'||o.k==='t'?Math.min(o.h*.34,2.3):o.k==='g'||o.k==='z'||o.k==='e'?o.h*.32:0,ca:o.k==='p'?1.4:o.x==='bandeiras'||o.k==='q'?.01:0})})}
