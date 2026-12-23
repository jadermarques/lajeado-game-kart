# aplica o circuito 6 no game.js da 0.25.0 (uma vez só; depois editar o game.js direto)
import re
R='/home/user/lajeado-game-kart/';s=open(R+'game.js').read();D=__file__.rsplit('/',1)[0]+'/'
def sub(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]);s=s.replace(a,b)
sub("const CIRCS=[\n","//<C6\n"+open(D+'circ6.js').read()+"//C6>\nconst CIRCS=[\n");sub("  CIRC5];","  CIRC5,CIRC6];")
sub("let SPRITES={};\n","let SPRITES={};\n"+open(D+'cena6.js').read())
sub("  art5(S);","  art5(S);art6(S);")
m5=open(R+'game.js').read();e="12 - - - 7 - 12 -|14 - - - 11 - 14 - 19 - - - - - . .'}];";sub(e,e[:-2]+open(D+'musica6.js').read().rstrip('\n'))
sub("function centroBoxes(){const B=[];\n  const rua=(s0,s1,d,dep,o)=>{","function ruaBox(B,s0,s1,d,dep,o){")
sub("B.push({q:[a[0],a[1],b[0],b[1],b[0]+nx*dep,b[1]+ny*dep,a[0]+nx*dep,a[1]+ny*dep],s0,s1,sd:sg,...o})};\n","B.push({q:[a[0],a[1],b[0],b[1],b[0]+nx*dep,b[1]+ny*dep,a[0]+nx*dep,a[1]+ny*dep],s0,s1,sd:sg,...o})}\nfunction centroBoxes(){const B=[];\n  const rua=(s0,s1,d,dep,o)=>ruaBox(B,s0,s1,d,dep,o);\n")
sub("function buildScene(){CTB=CIR.centro?centroBoxes():null;","function buildScene(){CTB=CIR.centro?centroBoxes():null;if(D.bx){CTB={B:D.bx.slice()};for(const b of CIR.xb||[])ruaBox(CTB.B,...b)}")
sub("put([-381,-268],'antena',8,0,{blk:1});","if(CTB.A)put([-381,-268],'antena',8,0,{blk:1});")
sub("for(const E of[CTB.A,CTB.C])for(let t","for(const E of CTB.A?[CTB.A,CTB.C]:[])for(let t")
sub("if(CIR.iron)ironBridge();","if(CIR.iron)ironBridge();if(CIR.over)rsBridge();if(CIR.bank)bankWalls();")
sub("function ironCol(f,u,h){const w=f.ln;","function ironCol(f,u,h){if(f.k>=9)return col6(f,u,h);const w=f.ln;")
sub("if(CIR.br)drawBR(add,cs,ca,sa);","if(CIR.br)drawBR(add,cs,ca,sa);if(CIR.over)drawRS(add,cs,ca,sa);")
sub("e:['treeeuc']},Z={","e:['treeeuc'],i:['treeipe']},Z={i:[5,6],")
sub("if(T>=2||W-HWA[i]<1.1||rnd()<.45)continue;","if((T>=2&&!(CIR.over&&T===4))||W-HWA[i]<1.1||rnd()<.45)continue;")
# chão de saibro da alameda
sub("    if(CIR.zebra)for(const zs of CIR.zebra){","    if(CIR.gravel)for(const i of ids){const s0=i*DS;if(!CIR.gravel.some(([a,b])=>s0>=a&&s0<b))continue;quad(i,i=>-HWA[i]-.3,i=>HWA[i]+.3,'#b08a62');\n      for(let k=0;k<26;k++){const q=ptAt(s0+rnd()*DS,(rnd()*2-1)*HWA[i]);g.fillStyle=['#a07a54','#bf9a70','#957048','#c8a67c'][k&3];g.fillRect(q[0]-.2,q[1]-.2,.4,.3)}}\n    if(CIR.zebra)for(const zs of CIR.zebra){")
sub("!near(j,30)||(CIR.wood&&inW(j))","!near(j,30)||(CIR.wood&&inW(j))||(CIR.gravel&&CIR.gravel.some(([a,b])=>j*DS>=a&&j*DS<=b))")
# Prefeitura
sub(" garcez:[200,70,",""" pref:[400,88,(g,w,h)=>{R_(g,'#e9ebec',0,0,w,h);R_(g,'#8a4a2a',0,0,92,h);for(let y=6;y<h;y+=11)R_(g,'#74391f',0,y,92,1.5);for(let x=22;x<92;x+=23)R_(g,'#a05a34',x,0,1.5,h);vit(g,12,40,66,20,'#2d4a5a');
   R_(g,'#f6f7f8',92,0,126,54);R_(g,'#1f4fa8',102,10,20,14);R_(g,'#d42a2a',102,24,20,6);R_(g,'#f2c230',107,14,10,10);R_(g,'#2f8a3a',109,30,6,6);T_(g,'LAJEADO',170,22,18,'#1d3a5a');T_(g,'PREFEITURA',170,40,9,'#5a6470');for(let i=0;i<4;i++)vit(g,96+i*30,58,27,28,'#7fb0c8');
   R_(g,'#3f7a34',218,0,46,h);for(let i=0;i<120;i++)R_(g,['#2f6a2a','#58a04a','#7ac05a'][i%3],218+(i*17)%44,(i*29)%86,3,2);for(let i=0;i<6;i++){vit(g,268+i*22,8,19,30,'#8fc0d8');vit(g,268+i*22,46,19,38,i===2?'#ffe9b0':'#6fa0b8')}R_(g,'#a8acb0',264,40,136,4);R_(g,'#c4c8cc',92,82,308,6)}],
 garcez:[200,70,""")
sub("const VERSION='0.25.0';","const VERSION='0.26.0';")
# recordes: 6 linhas
sub("const y=96+i*50;","const y=94+i*42;");sub("ctx.fillRect(16,y-8,480,46);txt(C.n","ctx.fillRect(16,y-7,480,40);txt(C.n");sub("txt(r.runs.length+(r.runs.length===1?' corrida':' corridas'),x,y+27,6","txt(r.runs.length+(r.runs.length===1?' corrida':' corridas'),x,y+25,6")
open(R+'game.js','w').write(s);print('ok',len(s))
