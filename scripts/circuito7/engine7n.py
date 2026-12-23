# aplica uma única vez no game.js 0.28.0
R='/home/user/lajeado-game-kart/';t=open(R+'game.js').read()
def sub(a,b):
    global t
    assert t.count(a)==1,(t.count(a),a[:70]);t=t.replace(a,b)
sub("  CIRC5,CIRC6];","  CIRC5,CIRC6,CIRC7];")
sub("//C6>\n","//C6>\n//<C7\n//C7>\n")
sub("  buildTrack();buildTexture();buildScene();cleanTrack();","  if(CIR.night){FOG=hex('#4a4680');FGA=170;FGB=600}NLT.length=0;MALL=null;\n  buildTrack();buildTexture();buildScene();cleanTrack();if(CIR.night)night7();")
sub("  DUSK=CIR&&CIR.dusk?","  if(CIR&&CIR.night){DUSK=1;NW=.62}else{DUSK=CIR&&CIR.dusk?")
sub("NW=DUSK<0?0:clamp((DUSK-.42)/.4,0,1);","NW=DUSK<0?0:clamp((DUSK-.42)/.4,0,1)}")
sub("  if(DUSK>=0)duskPost();","  if(CIR.night)nightPost(ca,sa);else if(DUSK>=0)duskPost();")
sub("      if(fog)c=mix(c,FOG,fog);PX[o]=c;ZB[o]=z}}}","      if(fog&&(c>>>24)!==0xfe)c=mix(c,FOG,fog);PX[o]=c;ZB[o]=z}}}")
sub("PX[o+x]=fog?mix(c,FOG,fog):c;ZB[o+x]=z}}}","PX[o+x]=fog&&(c>>>24)!==0xfe?mix(c,FOG,fog):c;ZB[o+x]=z}}}")
sub("if(NW>0&&!f.far&&!f.k){","if(NW>0&&!f.far&&!f.k&&(c>>>24)!==0xfe&&f.tr!==2){")
sub("  if(twoP)gpass(2);\n","  if(twoP)gpass(2);\n  if(MALL)mallPlane(ca,sa);\n")
sub("Y0=H0+F*camP-camL*F/CAMD}","Y0=H0+F*camP-camL*F/CAMD+(CIR.night&&state!=='title'?tilt7(cs)*RS:0)}")
sub("let LEDR=null,ledOrd=[];","//<N7\n//N7>\nlet LEDR=null,ledOrd=[];")
sub("const VERSION='0.28.0'","const VERSION='0.29.0'")
sub(" pref4:("," enx7:(R,T,P,O,L,H,v,o,g,sd)=>{const e=Math.max(2.9,H*.56),t='#7c1f22',n=Math.max(2,Math.round(L/3));R(t,.4,0,L-.8,.4);R(t,.4,e-.3,L-.8,e);for(let i=0;i<=n;i++){const x=.45+i*(L-1.15)/n;R(t,x,0,.26,e)}const w=(L-1.15)/n;for(let i=0;i<n;i++){const x=.7+i*w;if(!sd&&i===(n>>1)){R('#5a3018',x+.2,0,w-.6,2.2)}else{R('#6aa0e8',x+w*.22,1,w*.42,2.1);R(t,x+w*.42,1,.08,2.1)}}},\n pref4:(")
# murmúrio dentro do shopping
sub("function engine(){if(!AC||!engG)return;","let mlG=null,mlA=null;\nfunction mallSnd(on){const q=MALL&&on&&!paused&&PL&&D.mall?clamp(Math.min((PL.s-D.mall[0]+25)/25,(D.mall[1]+25-PL.s)/25),0,1):0;if(!q&&!mlG)return;\n  if(!mlG||mlA!==AC){mlA=AC;const b=AC.createBuffer(1,AC.sampleRate*3,AC.sampleRate),a=b.getChannelData(0);let m=0;for(let i=0;i<a.length;i++){const e=.55+.45*Math.sin(i/AC.sampleRate*2*Math.PI*(2+Math.sin(i/AC.sampleRate*2.1)*.7));m+=(Math.random()*2-1-m)*.12;a[i]=m*e*2}const s=AC.createBufferSource(),f=AC.createBiquadFilter();s.buffer=b;s.loop=true;f.type='bandpass';f.frequency.value=620;f.Q.value=.8;mlG=AC.createGain();mlG.gain.value=0;s.connect(f);f.connect(mlG);mlG.connect(AC.destination);s.start()}\n  mlG.gain.setTargetAtTime(q*.16,AC.currentTime,.12)}\nfunction engine(){if(!AC||!engG)return;mallSnd(state==='race'||state==='done'||state==='count');")
open(R+'game.js','w').write(t)
