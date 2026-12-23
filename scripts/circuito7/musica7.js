// ---- circuito 7: noite de cidade grande. Três propostas originais (disco com cordas, synth de avenida, funk de metais)
function mClap(t,v){for(const q of[0,.011,.023])mNoise(t+q,v*(q?.7:1),1300,q>.02?.055:.012,.4)}
const nAt=(T,j,b)=>{const n=T.F[j%T.F.length];if(typeof n!=='number')return null;const i=j&15;let h=1;while(h<(b||16)-i&&T.F[j+h]==='-')h++;return[n,h]};
const vo=(q,lo)=>{while(q<lo)q+=12;while(q>=lo+12)q-=12;return q};
function dBase(T,s){const N=T.F.length,j=s%N,bar=j>>4,i=j&15,[cr,ct]=T.P[bar%T.P.length];return{j,bar,i,cr,ct,tp:MU.tp,k:T.k+MU.tp,b:T.b+MU.tp,sec:bar>>3,last:bar%8===7,m:nAt(T,j)}}
function dDrum(T,q,t,sp,o){const{i,bar,last}=q;if(!(o.brk&&i>=8&&last)){if(i%4===0)mKick(t,.6);if(i===4||i===12)mClap(t,.2);if(i%4===2)mNoise(t,.12,7500,.05,.3);else mNoise(t,i%4===0?.03:.045,9000,.013)}
  else{if(i===8||i===10||i>=12)mSnare(t,.12+.02*i);if(i===8)mKick(t,.6)}if(i===0&&bar%8===0)mNoise(t,.16,4200,.45,2.2);if(MU.press&&i%2===1)mNoise(t,.05,9500,.012)}
// 1) disco: baixo em oitavas, cordas, guitarra de contratempo e metais
function stDisco(T,s,t,sp){const q=dBase(T,s),{i,cr,ct,k,b,sec,bar,last}=q;dDrum(T,q,t,sp,{brk:1});
  const bp=[0,null,12,0,null,0,12,null,0,null,12,0,null,ct[2],12,10][i];if(bp!==null)mNote(b+cr+(i===15&&ct.length>3?ct[3]:bp),t,sp*.9,'p50',.32,{lp:1000,sus:.6});
  if('..x..x.x..x..x.x'[i]==='x')for(const c of ct.slice(1))mNote(vo(k-12+cr+c,58),t,.05,'p12',.055,{lp:3600,sus:.3,dec:.02});
  if(i===0)for(const c of ct.slice(0,3))oNote(vo(k+cr+c,62),t,sp*15,.032,{lp:1900,at:.12,dt:9,send:1});
  if(sec!==2&&bar%2===1&&(i===10||i===13))for(const c of ct.slice(0,3))oNote(vo(k+cr+c,64),t,sp*(i===13?2:1),.06,{lp:3400,at:.012,dt:5});
  if(last&&i>=8){const r=ct[(i-8)%3]+12*((i-8)/3|0);oNote(vo(k+cr,60)+r,t,sp*.9,.05,{lp:3200,at:.01,dt:8})}
  if(q.m){const[n,h]=q.m,d=h*sp*.92;oNote(k+n,t,d,.115,{lp:sec===2?2600:3300,at:.018,dt:8,vib:1,send:1});if(sec===1)oNote(k+n+12,t,d,.055,{lp:4200,at:.03,dt:10,send:1});if(sec===2)oBell(k+n+12,t,.05)}}
// 2) avenida: arpejo de sintetizador, baixo pulsante, bateria com eco e melodia larga
function stAven(T,s,t,sp){const q=dBase(T,s),{i,cr,ct,k,b,sec,bar,last}=q;
  if(i%4===0)mKick(t,.6);if(i===4||i===12){mSnare(t,.3);mNoise(t,.13,1500,.12,.6)}mNoise(t,i%4===2?.09:.035,8200,i%4===2?.035:.012);if(last&&i>=10)mTom(t,[196,196,147,147,110,98][i-10],.34,.28);if(i===0&&bar%8===0)mNoise(t,.16,4200,.5,2.4);
  mNote(b+cr+(i%8===7?12:i%4===3?ct[2]:0),t,sp*.7,'saw',.2,{lp:i%4===0?700:1050,sus:.6});
  const ar=[0,1,2,3,2,1,2,3][i%8],oc=ct.concat(ct[0]+12);mNote(vo(k+cr,60)+oc[ar%oc.length]+(sec===1&&i>=8?12:0),t,sp*.8,'p25',.05,{lp:2600+900*Math.sin(s/22),sus:.4,dec:.05,send:1});
  if(i===0)for(const c of ct.slice(0,3))oNote(vo(k+cr+c,57),t,sp*15.4,.036,{lp:1300,at:.2,dt:11,send:1});
  if(q.m){const[n,h]=q.m,d=h*sp*.95;mNote(k+n,t,d,'acc',.15,{vib:1,send:1});if(sec===1)mNote(k+n-12,t,d,'p50',.06,{lp:2000,send:1});if(sec===2)oBell(k+n+12,t,.045)}}
// 3) funk de teatro: suingue, baixo estalado, metais em bloco, piano elétrico e sax
function stFunk(T,s,t0,sp){const q=dBase(T,s),{i,cr,ct,k,b,sec,bar,last}=q,t=t0+(i&1?sp*.24:0);
  if('x..x..x...x..x..'[i]==='x')mKick(t,i?.5:.62);if(i===4||i===12){mSnare(t,.24);mClap(t,.13)}else if(i===7||i===9||i===15)mSnare(t,.06);mNoise(t,i%4===2?.1:i&1?.035:.055,8200,i%4===2?.04:.014);if(i===0&&bar%8===0)mNoise(t,.15,4200,.45,2.2);
  const g=[0,null,null,0,null,10,12,null,null,0,null,ct[2],null,ct[2],10,11][i];if(g!==null){mNote(b+cr+g,t,sp*(g===12?.45:.85),'p50',g===12?.27:.34,{lp:g===12?2200:950,sus:.55});if(g===12)mNoise(t,.05,2500,.01)}
  if(i===2||i===5||i===10||i===13)for(const c of ct.slice(1)){const m=vo(k+cr+c,60);mNote(m,t,sp*1.3,'sine',.075,{sus:.5,send:1});mNote(m+12,t,.05,'tri',.022,{sus:.2,dec:.03})}
  if(bar%4===3&&(i===0||i===3||i===6||i===10)||sec===1&&bar%2===0&&(i===10||i===12))for(const c of ct.slice(0,3))oNote(vo(k+cr+c,65),t,sp*(i===10?2.4:.9),.075,{lp:3600,at:.01,dt:5});
  if(q.m){const[n,h]=q.m,d=h*sp*.9;if(sec===1)oNote(k+n,t,d,.12,{lp:3500,at:.014,dt:6,vib:1,send:1});else mNote(k+n,t,d,'p25',.16,{lp:2300,vib:1,send:1})}}
const M7OP=[
 {n:'NOITE 1',bpm:124,k:69,b:33,step:stDisco,p:'0m7 5d7 0m7 5d7 -4M7 -2M 3M7 7d7 5m7 -2M 3M7 -4M7 5m7 7d7 0m7 0m7 0m7 5d7 0m7 5d7 -4M7 -2M 7d7 7d7',
  L:'0 . 0 . 3 - 5 . 7 - - - . . 5 7|9 - 7 . 5 - 3 . 5 - - - . . . .|0 . 0 . 3 - 5 . 10 - - - 9 - 7 -|5 - - - - - 3 5 . 3 0 - . . . .|8 - - 7 - - 8 - 12 - - - 10 - 8 -|10 - - 9 - - 10 - 14 - - - 12 - 10 -|15 - - 14 - - 12 - 10 - 7 - 10 - 12 -|11 - - - 14 - - - 17 - - - 14 - 11 -|'+
   '17 - - - 15 - 12 - 15 - - - 12 - 8 -|14 - - - 12 - 10 - 14 - - - 17 - 14 -|15 - - - - - 14 - 12 - 10 - 7 - 10 -|12 - - - - - - - . . 8 - 10 - 12 -|17 - - 17 - - 15 - 17 - 20 - 17 - 15 -|14 - - 14 - - 11 - 14 - 17 - 20 - 19 -|19 - - - - - 15 - 12 - - - 15 - 12 -|12 - - - - - - - . . . . . . . .|'+
   '12 . 12 . 10 . 12 . . . 15 . 12 . 10 .|9 . 9 . 7 . 9 . . . 12 . 9 . 5 .|12 . 12 . 10 . 12 . . . 15 . 17 . 19 .|17 - - - 15 - 12 - 9 - - - . . . .|12 . 12 . 8 . 12 . . . 15 . 12 . 8 .|14 . 14 . 10 . 14 . . . 17 . 14 . 10 .|11 - - 14 - - 17 - 19 - - - 17 - 14 -|11 - - - - - - - . . . . . . . .'},
 {n:'NOITE 2',bpm:134,k:64,b:28,step:stAven,p:'0M 7M 9m 5M 0M 7M 5M 5M 5M7 7M 4m7 9m7 5M7 7M 0M 0M 9m 5M 0M 7M 9m 5M 7M 7M',
  L:'7 - - - - - 4 - 7 - - 9 - - 12 -|11 - - - - - 7 - 2 - - - . . 7 -|9 - - 12 - - 16 - 14 - - 12 - - 9 -|12 - - - - - - - . . 9 - 11 - 12 -|16 - - - - - 14 - 12 - - 11 - - 12 -|14 - - - - - 11 - 7 - - - 11 - 14 -|12 - - 9 - - 12 - 17 - - 16 - - 14 -|12 - - - - - - - . . 12 - 14 - 16 -|'+
   '16 - - 17 - - 16 - 12 - - - 9 - 12 -|14 - - 16 - - 14 - 11 - - - 7 - 11 -|11 - - 14 - - 11 - 7 - - - 11 - 14 -|12 - - - - - 11 - 12 - 14 - 16 - 19 -|21 - - - 19 - 16 - 17 - - - 16 - 12 -|14 - - - 16 - 17 - 19 - - - 17 - 14 -|16 - - - - - - - 12 - - - 7 - 12 -|16 - - - - - - - - - - - . . . .|'+
   '9 . 12 . 16 . 12 . 9 . 12 . 16 . 12 .|9 . 12 . 17 . 12 . 9 . 12 . 17 . 16 .|7 . 12 . 16 . 12 . 7 . 12 . 16 . 12 .|7 . 11 . 14 . 11 . 7 . 11 . 14 . 16 .|16 - - - 14 - 12 - 16 - - - 19 - 16 -|17 - - - 16 - 12 - 17 - - - 21 - 17 -|19 - - - - - 14 - 11 - - - 14 - 19 -|23 - - - - - - - 19 - - - . . . .'},
 {n:'NOITE 3',bpm:116,k:65,b:29,step:stFunk,p:'0d7 0d7 5d7 5d7 0d7 9d7 2m7 7d7 5M7 7d7 4m7 9m7 2m7 7d7 0M7 7d7 0d7 5d7 0d7 5d7 0d7 5d7 2m7 7d7',
  L:'. . 7 - 10 7 . 9 - - 7 4 . 2 0 -|. . 0 2 . 4 - - 7 - . . . . . .|. . 9 - 12 9 . 12 - - 9 5 . 3 5 -|. . 5 7 . 9 - - 12 - - - . . . .|. . 16 - 14 12 . 10 - - 7 9 . 10 7 -|. . 9 13 . 16 - - 13 - 9 - 7 - 4 -|5 - - 9 . 12 - - 14 - 12 - 9 - 5 -|7 - - 11 . 14 - - 17 - 14 - 11 - 7 -|'+
   '16 - - - 12 - 9 - 16 - 17 - 16 - 12 -|14 - - - 11 - 7 - 14 - 16 - 17 - 14 -|14 - - - 11 - 7 - 11 - 14 - 16 - 14 -|12 - - - - - 9 - 12 - 14 - 16 - 19 -|21 - - 17 - - 14 - 17 - 21 - 17 - 14 -|19 - - 17 - - 14 - 11 - 14 - 17 - 19 -|16 - - - 12 - 7 - 11 - - - 12 - - -|14 - - - - - - - . . . . . . . .|'+
   '0 3 4 7 . 7 . 10 . 7 . 4 . 3 0 .|5 8 9 12 . 12 . 15 . 12 . 9 . 8 5 .|12 . 10 . 7 . 10 12 . . 7 10 . 7 4 .|9 . 12 . 15 . 12 9 . . 5 9 . 12 9 .|0 3 4 7 . 7 . 10 . 12 . 15 . 16 12 .|17 - - - 15 - 12 - 9 - - - 12 - 15 -|14 - 12 - 9 - 5 - 9 - 12 - 14 - 17 -|19 - - - - - 17 - 14 - 11 - . . . .'}];
MTRS.push(...M7OP);
