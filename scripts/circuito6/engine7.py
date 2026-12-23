# v0.27: motor das fachadas por ficha (uma vez só)
R='/home/user/lajeado-game-kart/';s=open(R+'game.js').read()
def sub(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
sub("const PNTC={};",open('fxeng.js').read()+"const PNTC={};")
sub("for(const b of CIR.xb||[])ruaBox(CTB.B,...b)}","for(const b of CIR.xb||[])ruaBox(CTB.B,...b);if(CIR.fx){for(const k in PNTC)if(/^f[xs]\\d/.test(k))delete PNTC[k];fxBoxes(CTB.B)}}")
sub("      if(b.sl){if(i===0||i===2)","      if(b.tr){if(i===2)continue;if(i===0)f.tr=2;else{if(b.ca)f.zb=b.h-b.ca;if(b.ev)f.zt=b.h-b.ev}}\n      if(b.sl){if(i===0||i===2)")
sub("if(c||g.s.w===150||g.s.w===30)return c}","if(c||g.s.w===150||g.s.w===30||f.tr===2)return c}")
i=s.index(" pref:[400,88");j=s.index(" garcez:[200,70");s=s[:i]+s[j:]
open(R+'game.js','w').write(s)
