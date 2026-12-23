# aplica no game.js o suporte a circuito aberto (largada e chegada em lugares diferentes) e a arte do circuito 5
import re,sys
f='game.js';s=open(f).read()
def r(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n:sys.exit(f'esperava {n}, achei {c}: {a[:90]}')
    s=s.replace(a,b)
# --- pista aberta: P2P liga; LF = tamanho da prova (da largada à chegada) ou da volta
r("let SLP=null,ELV=null,","let P2P=false,LF=1,HMP=null;let SLP=null,ELV=null,")
r("const elo=(x,y)=>{const p=proj(x,y,-1),e=elv(p.s);if(DKL&&e>.03&&(p.d>DKR[p.i]+.4||p.d<-DKL[p.i]-.4))return 0;return e};",
  "const elo=(x,y)=>{const p=proj(x,y,-1),e=elv(p.s);if(DKL){const h=HMP?hmp(p.s):e;if(h>.03&&(p.d>DKR[p.i]+.4||p.d<-DKL[p.i]-.4))return HMP?e-h:0}return e};\n// HMP: só a altura do viaduto ou da ponte, separada do relevo (circuito com relevo e ponte juntos); belv = chão embaixo da ponte\nconst hmp=s=>{if(P2P)s=Math.max(0,Math.min(L-DS*1.01,s));const q=(((s%L)+L)%L)/DS,i=Math.floor(q)%N,f=q-Math.floor(q);return HMP[i]*(1-f)+HMP[(i+1)%N]*f},belv=s=>HMP?elv(s)-hmp(s):0;")
r("const elv=s=>{const q=","const elv=s=>{if(P2P)s=Math.max(0,Math.min(L-DS*1.01,s));const q=")
r("TLA[i]=t[5];TRA[i]=t[6]}","TLA[i]=t[5];TRA[i]=t[6]}P2P=!!CIR.p2p;")
r("TNX[i]=dx/l;TNY[i]=dy/l}","TNX[i]=dx/l;TNY[i]=dy/l}\n  if(P2P){TNX[0]=TNX[1];TNY[0]=TNY[1];TNX[N-1]=TNX[N-2];TNY[N-1]=TNY[N-2]}")
r("/(8*DS)}\n  L=N*DS;","/(8*DS)}\n  if(P2P)for(let i=0;i<5;i++)K[i]=K[N-1-i]=0;\n  L=N*DS;LF=P2P?D.fin-D.s0:L;")
r("S0=SZ=CIR.sz;","S0=SZ=P2P?D.s0:CIR.sz;")
r("lim[i]=Math.max(0,HWA[i]-1.0);","lim[i]=P2P&&(i<30||i>=n-30)?0:Math.max(0,HWA[i]-1.0);")
r("/Math.max(1,ln)}}\nconst idxOf","/Math.max(1,ln)}\n  if(P2P)for(let i=0;i<12;i++)KR[i]=KR[n-1-i]=0}\nconst idxOf")
r("i=(k+N)%N,j=(i+1)%N,dx=TX[j]-TX[i],dy=TY[j]-TY[i],l=dx*dx+dy*dy,t=clamp(","i=(k+N)%N;if(P2P&&i===N-1)continue;const j=(i+1)%N,dx=TX[j]-TX[i],dy=TY[j]-TY[i],l=dx*dx+dy*dy,t=clamp(")
r("const i=Math.floor(s/DS)%N,j=(i+1)%N,f=s/DS-Math.floor(s/DS);","const i=Math.floor(s/DS)%N,j=P2P&&i===N-1?i:(i+1)%N,f=s/DS-Math.floor(s/DS);")
# textura
r("const ids=[];for(let i=0;i<N;i++)if(near(i,40))","const ids=[];for(let i=0;i<(P2P?N-1:N);i++)if(near(i,40))")
r("for(let i=0;i<=N;i++){const j=i%N;if(!cond(j)||!near(j,30))","for(let i=0;i<=(P2P?N-1:N);i++){const j=i%N;if(!cond(j)||!near(j,30)||(CIR.wood&&inW(j)))")
r("    const offLine=(fn,","    const inW=j=>CIR.wood&&CIR.wood.some(([a,b])=>j*DS>=a&&j*DS<=b);\n"
"    // tabuleiro de madeira da Ponte de Ferro: dormentes atravessados e as duas trilhas de tábuas compridas\n"
"    if(CIR.wood)for(const i of ids){if(!inW(i))continue;const s0=i*DS;quad(i,i=>-HWA[i]-.5,i=>HWA[i]+.5,'#3a3532');for(let k=0;k<5;k++){const a=ptAt(s0+k*.4,-HWA[i]-.4),b=ptAt(s0+k*.4,HWA[i]+.4);line([a[0],a[1],b[0],b[1]],.3,['#8a7f74','#7a7066','#94897d','#6f665d'][(i*3+k*7)&3])}\n"
"      for(const c0 of[-1.5,1.5])for(let k=-2;k<=2;k++){const d=c0+k*.38,a=ptAt(s0,d),b=ptAt(s0+DS,d);line([a[0],a[1],b[0],b[1]],.33,['#a89c8e','#9a8e81','#b3a798'][((i>>2)+k+9)%3])}}\n"
"    const offLine=(fn,")
r("    // largada quadriculada e grid\n","    if(P2P&&near(idxOf(D.fin),60)){const h=HWA[idxOf(D.fin)],n=Math.round(2*h),w=2*h/n;for(let r=0;r<4;r++)for(let k=0;k<n;k++){const d=-h+k*w,a=ptAt(D.fin+r,d),b=ptAt(D.fin+r,d+w),c2=ptAt(D.fin+r+1,d+w),e=ptAt(D.fin+r+1,d);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c2[0],c2[1]);g.lineTo(e[0],e[1]);g.fillStyle=(r+k)&1?'#111':'#fafafa';g.fill()}}\n    // largada quadriculada e grid\n")
# cenário: laço das laterais e calçada sem a emenda
r("for(let i=0;i<N;i++){const j=(i+1)%N;\n      if(XM[i]||XM[j])continue;","for(let i=0;i<(P2P?N-1:N);i++){const j=(i+1)%N;\n      if(XM[i]||XM[j])continue;")
r("SLP[i]=(ELV[(i+1)%N]-ELV[i])/DS}\n  if(CIR.hump){","SLP[i]=(ELV[(i+1)%N]-ELV[i])/DS}\n  HMP=null;if(CIR.hump&&D.elv){HMP=new Float32Array(N);for(let i=0;i<N;i++)HMP[i]=humpAt(i*DS)}\n  if(CIR.hump){")
r("SLP[i]=(ELV[(i+1)%N]-ELV[i])/DS;\n","SLP[i]=(ELV[(i+1)%N]-ELV[i])/DS;if(P2P)SLP[N-1]=SLP[N-2];const HE=HMP||ELV;\n")
r("DKL[i]=WLA[i]+HWA[i]+2.3}","DKL[i]=P2P?WLA[i]+.7:WLA[i]+HWA[i]+2.3}")
r("if(ELV[i%N]>.03)c=380;","if(HE[i%N]>.03)c=P2P?170:380;")
r("const j=(i+1)%N,e=(ELV[i]+ELV[j])/2;if(e<.4)continue;","const j=(i+1)%N,e=(ELV[i]+ELV[j])/2,eh=(HE[i]+HE[j])/2;if(eh<.4)continue;const IR=CIR.iron&&i*DS>=CIR.iron[0]-2&&i*DS<=CIR.iron[1];")
r("const a=ptAt(i*DS,DKR[i]),b=ptAt(i*DS+DS,DKR[j]);FAC.push(","const a=ptAt(i*DS,DKR[i]),b=ptAt(i*DS+DS,DKR[j]);if(P2P&&!IR){const a2=ptAt(i*DS,-DKL[i]),b2=ptAt(i*DS+DS,-DKL[j]);FAC.push({x1:a2[0],y1:a2[1],x2:b2[0],y2:b2[1],zb:-1.2,zt:1.6,el:e,col:CC2,aw:0,u0:i*DS,u1:i*DS+DS,k:8,lit:.95})}\n      if(P2P&&!IR)FAC.push({x1:a[0],y1:a[1],x2:b[0],y2:b[1],zb:-1.2,zt:1.6,el:e,col:CC2,aw:0,u0:i*DS,u1:i*DS+DS,k:8,lit:.8});else if(!IR)FAC.push(")
r("if(i%18===0&&e>2.2)","if(i%18===0&&eh>2.2)")
s=s.replace("zb:-e,zt:-1.6,el:e,","zb:-eh,zt:-1.6,el:e,")
r("  if(CTB)addBoxes();\n","  if(CTB)addBoxes();\n  if(CIR.iron)ironBridge();if(CIR.veg)plantVeg();if(P2P)finishGate();\n")
# câmera e chão
r("const lt=HV?2.2*smst(1,7,camE):0;","const lt=HV?2.2*smst(1,7,HMP?hmp(cs):camE):0;")
r("const e=mode===1?0:elv(cs+d);","const e=mode===1?belv(cs+d):elv(cs+d);")
r("if(mode===2&&e<=.03){","if(mode===2&&(HMP?hmp(cs+d):e)<=.03){")
r("zv=mode===2?d+.6:mode===1?1e9:d*1.2+3;","zv=mode===2?d+.6:mode===1&&!HMP?1e9:d*1.2+3;")
r("clamp(PL.prog/L,0,1)","clamp(PL.prog/LF,0,1)")
r("((S0-PL.s)%L+L)%L;if((PL.fin","(((P2P?D.fin:S0)-PL.s)%L+L)%L;if((PL.fin")
r("const i0=idxOf(S0);for(const sd of[-1,1]){const q=ptAt(S0+1.5,","const SF=P2P?D.fin:S0,i0=idxOf(SF);for(const sd of[-1,1]){const q=ptAt(SF+1.5,")
r("  for(const q of XTRA)add(","  if(CIR.br)drawBR(add,cs,ca,sa);\n  for(const q of XTRA)add(")
# corrida
r("Math.floor(k.prog/L)+1;if(k.prog>0&&nl>S.lap)","Math.floor(k.prog/LF)+1;if(k.prog>0&&nl>S.lap)")
r("const lapsDone=Math.floor((k.prog)/L);","const lapsDone=Math.floor((k.prog)/LF);")
r("const nl=Math.floor(k.prog/L)+1;// volta","const nl=Math.floor(k.prog/LF)+1;// volta")
r("{const Q=L/4;","{const Q=LF/4;")
r("P=n*L/4;","P=n*LF/4;")
r("PL.prog>=(LAPS>1?(LAPS-1)*L:.75*L)","PL.prog>=(LAPS>1?(LAPS-1)*LF:.75*LF)")
r("PL.prog>=(LAPS-1)*L+(LAPS>1?0:.75*L)","PL.prog>=(LAPS-1)*LF+(LAPS>1?0:.75*LF)")
r("inp.acc=k.v<14;inp.brk=k.v>16}","const vf=P2P?clamp((L-60-k.place*7-k.s)*.4,0,14):14;inp.acc=k.v<vf-.3;inp.brk=k.v>vf+(P2P?.6:2);if(P2P&&vf<=0){k.v=0;continue}}")
r("if(k.ai&&!k.fin||k.fin){","if(k.ai&&!k.fin||k.fin&&!P2P){")
r("const b=ELV[pr.i]>2;if(b&&!k.onB){msg='PONTE DO RIO TAQUARI';msgT=1.8}","const b=(HMP||ELV)[pr.i]>2;if(b&&!k.onB){msg=CIR.humpN?(pr.s<(CIR.hump[0][3]+CIR.hump[1][0])/2?CIR.humpN[0]:CIR.humpN[1]):'PONTE DO RIO TAQUARI';msgT=1.8}")
# textos
r("txt((QL?'QUALI · VOLTA ':'VOLTA ')+","if(P2P)txt((QL?'QUALI · ':'')+'KM '+(clamp(PL.prog,0,LF)/1000).toFixed(1).replace('.',',')+'/'+(LF/1000).toFixed(1).replace('.',','),HL+14,14,QL?9:12,'#ffd23f');else txt((QL?'QUALI · VOLTA ':'VOLTA ')+")
r("q===4?'VOLTA '+lp+' COMPLETA'","q===4?(P2P?'CHEGADA':'VOLTA '+lp+' COMPLETA')")
r("const s=ptAt(S0,0);ctx.fillStyle='#fff';ctx.fillRect(","if(P2P){const e=ptAt(D.fin,0),ex=(e[0]-m.x0)*m.sc,ey=(e[1]-m.y0)*m.sc;for(let a=0;a<4;a++)for(let b=0;b<3;b++){ctx.fillStyle=(a+b)&1?'#111':'#fff';ctx.fillRect(ex-6+a*3,ey-4+b*3,3,3)}}\n  const s=ptAt(S0,0);ctx.fillStyle='#fff';ctx.fillRect(")
r("i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.closePath();","i?ctx.lineTo(x,y):ctx.moveTo(x,y)}if(!P2P)ctx.closePath();")
r("ctx.beginPath();for(let i=0;i<=N;i+=3){const j=i%N;const x=(TX","ctx.beginPath();for(let i=0;i<=(P2P?N-1:N);i+=3){const j=i%N;const x=(TX")
r("const y=98+i*62;","const y=96+i*50;");r("ctx.fillRect(16,y-8,480,56);txt(C.n","ctx.fillRect(16,y-8,480,46);txt(C.n")
r("txt('('+fmt(r.lap)+')',x,y+16,7,","txt('('+fmt(r.lap)+')',x,y+14,7,");r("' corridas'),x,y+32,6,","' corridas'),x,y+27,6,")
r("txt('Suas voltas: '+","if(!P2P)txt('Suas voltas: '+")
r("+'  ·  volta '+fmt(r.lap),256,348","+(P2P?'':'  ·  volta '+fmt(r.lap)),256,348")
# faixa da chegada, treliça
r("function facCol(f,u,h){\n","function facCol(f,u,h){\n  if(f.k>=5)return ironCol(f,u,h);\n")
r("const ch=BAN[","const ch=(f.fin?BAN2:BAN)[")
r("let BAN,BANW;\nfunction buildBanner(){","let BAN,BAN2,BANW;\nfunction buildBanner(){BAN=banTxt('LARGADA');BAN2=banTxt('CHEGADA')}\nfunction banTxt(t){let BAN;")
r("g.fillText('LARGADA',6,0);","g.fillText(t,6,0);")
r("BAN[i]=d[i*4+3]>110?1:0}","BAN[i]=d[i*4+3]>110?1:0;return BAN}")
r("S.chimney=thresh(toSpr(c))}","S.chimney=thresh(toSpr(c))}\n  art5(S);")
r("const VERSION='0.24.1'","const VERSION='0.25.0'")
r("for(const i of c){const j=(i+1)%N;if(dseg(","for(const i of c){if(P2P&&i===N-1)continue;const j=(i+1)%N;if(dseg(")
r('camL=HV?2.2*smst(1,7,elv(cp.s)):0','camL=HV?2.2*smst(1,7,HMP?hmp(cp.s):elv(cp.s)):0')
# novo circuito, sempre o último da lista
data=open('scripts/circuito5/circ5.js').read();art=open('scripts/circuito5/cena5.js').read();mus=open('scripts/circuito5/musica5.js').read().rstrip()
r("const CIRCS=[\n",data+"const CIRCS=[\n")
m=re.search(r"(const CIRCS=\[\n(?:.*\n)*?.*)\];\n",s);s=s[:m.end(1)]+",\n"+"  CIRC5];\n"+s[m.end():]
r("let SPRITES={};\n","let SPRITES={};\n"+art)
i=s.index("const MTRS=[");j=s.index("}];\n",i);s=s[:j]+"},\n"+mus+"];\n"+s[j+4:]
open(f,'w').write(s);print('ok')
