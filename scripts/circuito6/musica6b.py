# v0.27: troca a trilha do circuito 6 por uma de selva (composição própria) e acrescenta os tambores ao sintetizador
import re,sys
p=sys.argv[1] if len(sys.argv)>1 else 'game.js';t=open(p,encoding='utf8').read()
def rep(a,b):
    global t
    assert t.count(a)==1,(t.count(a),a[:60]);t=t.replace(a,b)
i=t.index(' // circuito 6: passeio de jardim');j=t.index("// finais: vinheta alegre")
new=r""" // circuito 6: selva. Tambores em ritmo cruzado, marimba e flauta em lá menor pentatônico, com chamados de bicho; melodia própria
 {n:'JARDIM BOTÂNICO',bpm:138,g:.85,k:57,b:33,lw:'mar',lv:.25,dw:'tri',bs:'selva',bw:'tri',blp:900,bv:.42,stab:'......x.......x.',B:8,
  dk:'x.....x...x.....',ds:'................',dh:'..h...h...h...h.',
  jg:{lo:'x..x..x...x.x...x..x..x...x.x.xx',mi:'..x....x.x....x...x....x.x.x..x.',hi:'....x.x.....x..x....x.x.x...x.x.',wd:'x..x..x...x.x...',sh:'x.xxx.xxx.xxx.xx'},
  cl:[[3,8,'m'],[7,0,'a'],[11,10,'a'],[15,4,'m'],[16,8,'m'],[17,8,'a'],[19,4,'m'],[21,8,'a']],
  p:'0m 0m -2M 0m 0m 5m 7m 0m -4M -2M 0m 0m -4M -2M 5m 7d7 0m 0m 0m 0m 5m 5m 7d7 7d7',
  L:'12 . . 15 . 12 . . 10 . 12 . . . 7 .|12 . . 15 . 17 . 15 . 12 . 10 . . . .|10 . . 14 . 10 . . 17 . 14 . . . 10 .|12 . . 10 . 7 . . . . . . . . . .|'+
    '12 . . 15 . 12 . . 19 . 17 . . . 15 .|17 . . 20 . 17 . . 15 . 17 . . . 12 .|19 . . 17 . 15 . . 14 . 10 . . . 7 .|12 . 12 . . 7 . 10 12 . . . . . . .|'+
    '20 - - 19 - - 15 - 12 - - - 15 - 20 -|22 - - 19 - - 17 - 14 - - - 17 - 22 -|24 - - 22 - - 19 - 15 - - - 19 - 22 -|24 - - - - - 22 - 19 - - - . . . .|'+
    '20 - - 19 - - 15 - 12 - - - 15 - 20 -|22 - - 24 - - 22 - 17 - - - 14 - 17 -|17 - - 20 - - 24 - 20 - - - 17 - 20 -|19 - - 23 - - 19 - 17 - - - 14 - 11 -|'+
    '12 . . . . . 12 . . . . . . . . .|15 . . . . . 12 . . . . . . . . .|12 . . 15 . . 19 . . . . . . . . .|22 . . 19 . . 15 . . . . . . . . .|'+
    '17 . 20 . 24 . 20 . 17 . 20 . 24 . 20 .|17 . 20 . 24 . 27 . 24 . 20 . 17 . 15 .|14 . 17 . 19 . 23 . 19 . 17 . 14 . 11 .|14 . 17 . 19 . 23 . 26 . . . . . . .'}];
"""
t=t[:i]+new+t[j:]
rep("const BSP={","const BSP={selva:[0,null,null,0,null,null,12,null,0,null,null,7,null,12,null,null],")
rep("function mSnare(t,v){","""// tambores da selva: pele grave, média e aguda (senoide que cai), clave de madeira, marimba e chamados (macaco 'm', ave 'a')
function mTom(t,f,v,dec){const X=MU.ac,o=X.createOscillator(),g=X.createGain();o.frequency.setValueAtTime(f*1.7,t);o.frequency.exponentialRampToValueAtTime(f,t+.045);
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+dec);o.connect(g);g.connect(MU.bus);g.connect(MU.send);o.start(t);o.stop(t+dec+.02)}
function mMar(m,t,v){const f=440*Math.pow(2,(m-69)/12),X=MU.ac;for(const [q,a,d] of [[1,1,.42],[3.93,.3,.09],[2,.16,.2]]){const o=X.createOscillator(),g=X.createGain();o.frequency.value=f*q;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*a,t+.004);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(MU.bus);g.connect(MU.send);o.start(t);o.stop(t+d+.02)}}
function mCall(t,k){const X=MU.ac,n=k==='m'?4:3;for(let i=0;i<n;i++){const o=X.createOscillator(),g=X.createGain(),u=t+i*(k==='m'?.13:.1),d=k==='m'?.1:.075,f=k==='m'?430+i*45:2100+(i%2)*500;
  o.type=k==='m'?'triangle':'sine';o.frequency.setValueAtTime(f,u);o.frequency.exponentialRampToValueAtTime(f*(k==='m'?1.5:1.35),u+d*.6);o.frequency.exponentialRampToValueAtTime(f*.9,u+d);
  g.gain.setValueAtTime(0,u);g.gain.linearRampToValueAtTime(k==='m'?.09:.035,u+.015);g.gain.exponentialRampToValueAtTime(.001,u+d);o.connect(g);g.connect(MU.bus);g.connect(MU.send);o.start(u);o.stop(u+d+.02)}}
function mSelva(T,bar,i,t){const G=T.jg,q=(bar&1)*16+i,on=s=>s[q%s.length]==='x',ac=i%4===0?1.15:.85;
  if(bar%8===7&&i>=8){mTom(t,[196,196,165,165,131,131,98,82][i-8],.3,.22)}
  else{if(on(G.lo))mTom(t,82,.34*ac,.34);if(on(G.mi))mTom(t,147,.25*ac,.2);if(on(G.hi))mTom(t,262,.2*ac,.12)}
  if(on(G.wd))mNote(96,t,.03,'tri',.1,{sus:.1,dec:.015});if(on(G.sh)||MU.press)mNoise(t,.04*ac,6000,.022);
  for(const c of T.cl)if(c[0]===bar&&c[1]===i)mCall(t,c[2])}
function mSnare(t,v){""")
rep("const m=T.k+n+tp;mNote(m,t,h*sp*.94,lw,lv,{vib:!inC,send:1,lp:T.llp});","const m=T.k+n+tp;if(lw==='mar')mMar(m+12,t,lv);else mNote(m,t,h*sp*.94,lw,lv,{vib:!inC,send:1,lp:T.llp});")
rep("  if(dk){if(dk[i]==='x'||fill&&i===12)mKick(t,.55);\n    if(fill)","  if(T.jg)mSelva(T,bar,i,t);\n  if(dk){if(dk[i]==='x'||fill&&i===12)mKick(t,.55);\n    if(fill&&!T.jg)")
open(p,'w',encoding='utf8').write(t)
