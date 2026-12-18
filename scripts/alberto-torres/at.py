import re,sys
p=sys.argv[1];s=open(p).read()
def rep(a,b,cnt=1):
    global s
    assert s.count(a)==cnt,(a[:60],s.count(a));s=s.replace(a,b)
# 1. zonas da Alberto Torres / Bento (primeiro que casa vence: entram na frente)
SVN='''[588,606,1,8,"#2b2b2b",0,"#2fb3a3"],[606,644,1,6,"#e9a7b0",0,"#3a8a4a"],[644,671,1,9,"#f4f4f2",0,"#d42a2a"],[676,724,1,1.3,"#7fae5a",28,"#4a4f52",1],[724,772,1,5,"#f2f0ea",0,"#9a3a2a",1],[590,624,-1,5,"#e6a9bb",0,"#ffffff",1],[624,640,-1,6,"#d42a2a",0,"#ffffff"],[640,662,-1,15,"#dcdcd8",2,"#555555"],[662,671,-1,7,"#cdbb9a",5,"#e8b81c"],[676,690,-1,6,"#e8ecea",0,"#1f7a4a"],[690,749,-1,8,"#dccfb4",5,"#a8553c"],[749,772,-1,7,"#e6e6e2",0,"#2f6f9f"],[772,802,-1,4.5,"#e9b7ae",5,"#7a3a2a",1],[924,949,-1,7,"#ebebe8",0,"#c9853a"],[949,966,-1,7,"#ebebe8",0,"#c9853a"],'''
rep('const SV1=[','const SV1=['+SVN)
rep("const SPEC1={","const SPEC1={'CEAT':[20.5,'#a8553c',26,'#8f949a'],'Centro Clínico Albert Sabin':[30,'#3d6f9e',27,'#25292e'],")
SG='''["CARLOTA",596,1,"#1a1a1a","#3fc9b8",3,1.1,16],["LIGA FEMININA",612,-1,"#ffffff","#c2407a",2.4,.7,16],["MENTA DOCE",664,-1,"#f2e8d0","#2f7a5a",3,.8,16],["ÓTICAS",668,-1,"#f2c21c","#1e1e1e",3.4,.9,16],["O BOTICÁRIO",682,-1,"#1f7a4a","#ffffff",3,1.1,16],["BEEF HOUSE",786,-1,"#5a2a1e","#f4e2c0",2.7,.85,16],["VOVÓ FAZ BOLO",940,-1,"#ffffff","#8a4a2a",3,1.3,16],["VOVÓ FAZ BOLO",957,-1,"#ffffff","#8a4a2a",3,1.3,16],'''
rep('const SIGNS1=[','const SIGNS1=['+SG)
rep("['FRATELLI',934,-1,","['FRATELLI',908,-1,")
rep("const LM21=[","const LM21=[['VOVÓ FAZ BOLO',944,-1],['BEEF HOUSE',786,-1],['IGREJA',684,1],")
# 2. CIRCS do centro: cruzamento aberto, sinaleira, lombada, calçamento, letreiros por coordenada
rep("drop:[216],patio:[836,868]}","drop:[216],patio:[836,868],openX:[[664,684]],tl:[[665,-5.8],[665,5.8],[683,-5.8],[683,5.8]],xcars:[[673,11.5,0],[673,17.5,1],[673,23.5,2]],zebra:[666.5,681.5],bump:[[664,684,.6]],cobble:[[530,772]],church2:[687,14.5],xsigns:[['CEAT',125.4,134.9,'#8f949a','#ffffff',17.3,2.6,8],['CEAT',101.1,119.1,'#8f949a','#ffffff',17.3,2.4,8],['COLÉGIO EVANGÉLICO ALBERTO TORRES',135,127.6,'#8f949a','#ffffff',15.6,.9,8],['ALBERT SABIN',146,149,'#25292e','#ffffff',3.4,.9,10]],banner:[105.2,131.6]}")
# 3. cavaletes fora no cruzamento aberto
rep("if(T[i]===2&&i%2===0){","if(T[i]===2&&i%2===0&&!(CIR.openX&&CIR.openX.some(([a,b])=>i*DS>=a&&i*DS<=b))){")
# 4. props novos
rep("  for(const p of CIR.PROPS){","""  if(CIR.tl)for(const [ts,td] of CIR.tl){const q=ptAt(ts,td);SPR.push({x:q[0],y:q[1],z:0,img:'tl',tl:1,w:.85})}
  if(CIR.xcars)for(const [cs,cd,cn] of CIR.xcars){const q=ptAt(cs,cd);SPR.push({x:q[0],y:q[1],z:0,img:'jcar'+cn,w:4.2})}
  if(CIR.church2){const q=ptAt(CIR.church2[0],CIR.church2[1]);SPR.push({x:q[0],y:q[1],z:0,img:'church2',w:9})}
  if(CIR.banner)SPR.push({x:CIR.banner[0],y:CIR.banner[1],z:5.2,img:'b130',w:1.7});
  for(const p of CIR.PROPS){""")
# 5. letreiros por coordenada
rep("function putSign(t,s,sd,bg,fg,z0,hg,big,reach){const i=idxOf(s),W=sd>0?WRA[i]:WLA[i];const P=ptAt(s,sd*(W-1));",
    "function putSign(t,s,sd,bg,fg,z0,hg,big,reach,P0){const i=idxOf(s),W=sd>0?WRA[i]:WLA[i];const P=P0||ptAt(s,sd*(W-1));")
rep("  const done=new Set();for(const [t,s,sd,bg,fg,z0,hg,rc] of SIGNS)if(putSign(t,s,sd,bg,fg,z0,hg,false,rc))done.add(t);",
    "  const done=new Set();for(const [t,s,sd,bg,fg,z0,hg,rc] of SIGNS)if(putSign(t,s,sd,bg,fg,z0,hg,false,rc))done.add(t);\n  if(CIR.xsigns)for(const [t,x,y,bg,fg,z0,hg,rc] of CIR.xsigns)putSign(t,0,1,bg,fg,z0,hg,false,rc,[x,y]);")
# 6. sprite loop: sinaleira
rep("if(s.light)key='light'+lightState;else if","if(s.light)key='light'+lightState;else if(s.tl){const c=(time%14);key='tl'+(c<8?2:c<10?1:0)}else if")
# 7. estilos de fachada
rep("  if(st===23){// torre moderna","""  if(st===26){// CEAT: tijolo, janelas em fita, faixa cinza no alto
    if(h>top-3.4)return shade(h>top-.35||h<top-3.2?WHITE:f.aw,f.lit);if(h<3.4){if(h<.3)return shade(DARKG,f.lit);return shade((u%3)<.2?WHITE:GLASS3,f.lit*.85)}
    const fy=(h-3.4)%3.3,uu=u%3.4;if(fy>.9&&fy<2.5&&uu>.5&&uu<2.9)return shade(uu<.62||fy>2.4?WHITE:(fy<1.3?DARKG:GLASS2),f.lit);return shade((((h*3|0)+(u*2|0))&3)?f.col:shade(f.col,.86),f.lit)}
  if(st===27){// vidro com grade escura (Centro Clínico Albert Sabin)
    if(h<3.8){if(h<.3)return shade(DARKG,f.lit);return shade((u%2.4)<.2||h>3.4?f.aw:GLASS,f.lit)}
    const fy=(h-3.8)%3.4,uu=u%2.4;if(fy<.32||uu<.22||(u%9.6)<.5)return shade(f.aw,f.lit);const rf=((u*.55+h*.45)%11);return shade(rf<1.4?GLASS2:(rf<2.2?GLASS4:f.col),f.lit*(.8+.35*h/top))}
  if(st===28){// grade da igreja com o gramado atrás
    if(h<.45)return shade(CREAM,f.lit);if(h>1.15||(u%.3)<.07)return shade(f.aw,f.lit);return shade((u*7|0)&1?f.col:shade(f.col,.9),f.lit)}
  if(st===23){// torre moderna""")
open(p,'w').write(s)
