# motor da 0.28.0 (já aplicado no game.js: não reaplicar)
R='/home/user/lajeado-game-kart/';s=open(R+'game.js').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
r("const VERSION='0.27.0'","const VERSION='0.28.0'")
r("  art5(S);art6(S);","  art5(S);art6(S);art7(S);")
r("// vegetação de cada trecho, como nas fotos",open('art7.js').read()+"// vegetação de cada trecho, como nas fotos")
i=s.index("\n upa:(R,T,P,O,L,H,v)=>");j=s.index("\n",i+1);s=s[:i]+"\n"+open('fxx7.js').read().rstrip('\n')+s[j:]
# vegetação nova
r("i:['treeipe']}","i:['treeipe'],j:['jeriva'],b:['bambu6']}");r("Z={i:[5,6]","Z={j:[6.2,7.2],b:[5,6.4],i:[5,6]")
# objetos animados e com luz
r("SPR.push({x:q[0],y:q[1],z:0,img:p[0],w:p[3]})}","SPR.push({x:q[0],y:q[1],z:0,img:p[0],w:p[3],...(p[5]?{anim:p[5]===2?(p[1]*7%10)/10:rnd()*2,gl:p[5]===2?1:0}:{})})}")
r("if(s.led&&list.length&&list[list.length-1].s===SPRITES[key])list[list.length-1].led=1}","if(list.length&&list[list.length-1].s===SPRITES[key]){if(s.led)list[list.length-1].led=1;if(s.gl)list[list.length-1].gl=+key.slice(-1)+1}}")
r("  if(LEDR)ledPost();\n","  if(LEDR)ledPost();\n  for(const it of list)if(it.gl)giroPost(it);\n")
r("function ledPost(){","""// giroflex do SAMU: clarão vermelho e branco que troca de lado e uma faixa de luz no chão
function giroPost(it){const sc=F/it.zz,w=it.w*sc,h=w*it.s.h/it.s.w,yb=Y0+(CAMH-it.z-it.r)*sc,cy=yb-h*.95,cx=it.X+(it.gl===1?-1:1)*w*.09,rad=clamp(w*.62,5,95);
  for(let y=Math.max(0,cy-rad|0);y<Math.min(VH,cy+rad);y++)for(let x=Math.max(0,cx-rad*1.25|0);x<Math.min(VW,cx+rad*1.25);x++){const o=y*VW+x;if(ZB[o]<it.zz-1)continue;const dx=(x-cx)/(rad*1.25),dy=(y-cy)/rad,q=dx*dx+dy*dy;if(q>=1)continue;const k=(1-q)*(1-q),c=PX[o],n=k>.72?(k-.72)*520:0;PX[o]=(255<<24|Math.min(255,(c>>16&255)+34*k+n)<<16|Math.min(255,(c>>8&255)+38*k+n)<<8|Math.min(255,(c&255)+190*k+n))>>>0}
  const L2=w*.75;for(let y=Math.max(0,yb|0);y<Math.min(VH,yb+h*.4);y++){const t=(y-yb)/(h*.4);for(let x=Math.max(0,cx-L2|0);x<Math.min(VW,cx+L2);x++){const o=y*VW+x;if(ZB[o]<it.zz-3)continue;const u=(x-cx)/L2,k=(1-u*u)*(1-t)*.5,c=PX[o];PX[o]=(c&0xffffff00|Math.min(255,(c&255)+120*k))>>>0}}}
function ledPost(){""")
# chão batido: textura (mata, brita da alameda, terra da trilha), tremida leve, poeira e aderência um pouco menor
i=s.index("    if(CIR.gravel)for(const i of ids)");j=s.index("    if(CIR.zebra)for(const zs");s=s[:i]+"""    if(CIR.gravel){const GR=[['#93857a','#a4968a','#82756b','#b4a89c','#6f645b'],['#a5775a','#b58768','#93684c','#c49a7c','#7c563e']],gk=i=>{const s0=i*DS;for(const q of CIR.gravel)if(s0>=q[0]&&s0<q[1])return q;return null};
      for(const i of ids){const q=gk(i);if(!q||!q[3])continue;quad(i,i=>-HWA[i]-q[3],i=>HWA[i]+q[3],'#4c5a2e');for(let k=0;k<44;k++){const d=HWA[i]+.2+rnd()*q[3],p=ptAt(i*DS+rnd()*DS,k&1?d:-d);g.fillStyle=['#5d5a30','#3e4d26','#6e5a38','#48622e','#7a6a40'][k%5];g.fillRect(p[0]-.3,p[1]-.2,.7,.5)}}
      for(const i of ids){const q=gk(i);if(!q)continue;const c=GR[q[2]|0];quad(i,i=>-HWA[i]-.3,i=>HWA[i]+.3,c[0]);for(const o of[-1.45,1.45])quad(i,()=>o-.42,()=>o+.42,c[2]);
        for(let k=0;k<30;k++){const p=ptAt(i*DS+rnd()*DS,(rnd()*2-1)*HWA[i]);g.fillStyle=c[1+(k&3)];g.fillRect(p[0]-.2,p[1]-.2,.45,.35)}
        for(let k=0;k<9;k++){const e=rnd()*2-1,p=ptAt(i*DS+rnd()*DS,Math.sign(e)*Math.pow(Math.abs(e),.55)*HWA[i]);g.fillStyle='#5c5049';g.fillRect(p[0]-.2,p[1]-.1,.6,.55);g.fillStyle=['#d8cfc4','#c2b8ac','#aaa096'][k%3];g.fillRect(p[0]-.2,p[1]-.2,.5,.45)}}}
"""+s[j:]
r("let cobK=0;function cobY(){","const onGrv=s=>!!(CIR&&CIR.gravel)&&CIR.gravel.some(q=>s>=q[0]&&s<q[1]);\nlet cobK=0;function cobY(){")
r("&&Math.abs(PL.d)<HWA[PL.idx]+.4;cobK+=((on?1:0)-cobK)*Math.min(1,dt*6);if(!on&&cobK<.01)cobK=0}","&&Math.abs(PL.d)<HWA[PL.idx]+.4,gv=!on&&PL.hz===0&&state!=='title'&&onGrv(PL.s);cobK+=((on?1:gv?.42:0)-cobK)*Math.min(1,dt*6);if(!on&&!gv&&cobK<.01)cobK=0}")
r("const G=GRIP*(1-.45*wt)*","const G=GRIP*(1-.45*wt)*(gv?.9:1)*")
r("  const wt=RAIN?wetAt(k.s):0;{","  const wt=RAIN?wetAt(k.s):0,gv=k.hz===0&&onGrv(k.s);if(gv&&k.v>9){k.po=(k.po||0)-dt;if(k.po<=0){k.po=.07;dust(k,Math.abs(adiff(k.a,k.m)))}}{")
r("(1-wt*.72)*(k.aq>0?.12:1);","(1-wt*.72)*(gv?.5:1)*(k.aq>0?.12:1);")
r("function splash(k,sd){","""// poeira e pedrinhas do chão batido
function dust(k,sl){const cx=k.x-cam.x,cy=k.y-cam.y;if(cx*cx+cy*cy>45*45)return;const c=Math.cos(k.m),n=Math.sin(k.m),e=Math.min(1,sl*5);
  for(const sd of[-1,1]){const o=sd*(.75+Math.random()*.3);SPL.push({du:.5+Math.random()*.35+e*.4,x:k.x-c*.5-n*o,y:k.y-n*.5+c*o,z:.05,vx:c*k.v*.72-n*sd*1.4,vy:n*k.v*.72+c*sd*1.4,vz:.9,t:.5+Math.random()*.2})}
  if(Math.random()<.35)SPL.push({pd:1,x:k.x,y:k.y,z:.1,vx:c*k.v*.8+(Math.random()-.5)*7,vy:n*k.v*.8+(Math.random()-.5)*7,vz:2.4+Math.random()*2.4,t:.8})}
function splash(k,sd){""")
r("p.vz-=14*dt;p.vx","p.vz-=(p.du?1.6:14)*dt;p.vx")
r("if(e2<42||e2>38*38)continue;p.wv?","if(e2<(p.du||p.pd?20:42)||e2>45*45)continue;p.du?add(p.x,p.y,p.z,SPRITES['po'+((p.t*6|0)&1)],p.du*(1.7-p.t*1.4)):p.pd?add(p.x,p.y,p.z,SPRITES.pedra60,.22):p.wv?")
# sirene: sobe e desce, volume pela distância
r("let sqG=null,cbG=null;","let sqG=null,cbG=null,sirG=null,sirO=null;")
r("src.connect(lp2);lp2.connect(cbG);","sirO=AC.createOscillator();sirO.type='triangle';sirO.frequency.value=700;const o2=AC.createOscillator();o2.type='sine';o2.frequency.value=.42;const og=AC.createGain();og.gain.value=330;o2.connect(og);og.connect(sirO.frequency);sirO.frequency.value=930;sirG=AC.createGain();sirG.gain.value=0;sirO.connect(sirG);sirG.connect(AC.destination);sirO.start();o2.start();src.connect(lp2);lp2.connect(cbG);")
r("if(cbG)cbG.gain.setTargetAtTime(cb*.32,AC.currentTime,.06);","if(cbG)cbG.gain.setTargetAtTime(cb*.32,AC.currentTime,.06);if(sirG){let sv=0;if(on&&!paused&&PL&&CIR&&CIR.siren)for(const q of CIR.siren){const d=q-PL.s,w=d>0?130:90;sv=Math.max(sv,1-Math.abs(d)/w)}sirG.gain.setTargetAtTime(sv>0?sv*sv*.085:0,AC.currentTime,.12);if(sirO)sirO.detune.setTargetAtTime(PL&&CIR&&CIR.siren&&PL.s>CIR.siren[0]?-90:0,AC.currentTime,.3)}")
r("sqG=cbG=null}","sqG=cbG=sirG=sirO=null}")
open(R+'game.js','w').write(s)
