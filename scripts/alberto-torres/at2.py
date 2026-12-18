import sys
p=sys.argv[1];s=open(p).read()
def rep(a,b,cnt=1):
    global s
    assert s.count(a)==cnt,(a[:60],s.count(a));s=s.replace(a,b)
SPR=r"""  // sinaleira da Júlio (0 vermelho, 1 amarelo, 2 verde)
  for(let st=0;st<3;st++){const [c,g]=c2(9,44);g.fillStyle='#5a5f63';g.fillRect(3.6,10,1.8,34);g.fillStyle='#1c1c1c';g.fillRect(1,0,7,15);g.fillStyle='#e8c21a';g.fillRect(1,0,7,.8);
    const cols=[['#ff3a2a','#3a1210'],['#ffc21a','#3a2a08'],['#3aff6a','#0f2a14']];for(let k=0;k<3;k++){g.fillStyle=cols[k][st===k?0:1];g.beginPath();g.arc(4.5,2.6+k*4.6,1.7,0,7);g.fill()}S['tl'+st]=thresh(toSpr(c))}
  // carros parados na Júlio, de lado
  for(let n=0;n<3;n++){const [c,g]=c2(42,15);const bc=['#c8ccd0','#b8261f','#2a2e36'][n];g.fillStyle=bc;g.fillRect(2,6,38,6);g.beginPath();g.moveTo(10,6.2);g.lineTo(14,1);g.lineTo(29,1);g.lineTo(34,6.2);g.fill();
    g.fillStyle='#9cc4dc';g.fillRect(14.5,2,6.5,4);g.fillRect(22,2,6.5,4);g.fillStyle='#ffe9a0';g.fillRect(38.5,7,1.5,1.6);g.fillStyle='#d42a2a';g.fillRect(2,7,1.2,1.6);
    g.fillStyle='#151515';for(const x of [10,32]){g.beginPath();g.arc(x,12,2.8,0,7);g.fill()}g.fillStyle='#9a9a9a';for(const x of [10,32]){g.beginPath();g.arc(x,12,1.2,0,7);g.fill()}S['jcar'+n]=thresh(toSpr(c))}
  // igreja da esquina da Júlio: torre branca com coruchéu vermelho, nave com porta em arco
  {const [c,g]=c2(40,96);g.fillStyle='#f2f0ea';g.fillRect(16,26,10,70);g.fillStyle='#dcd9d0';g.fillRect(16,26,2.5,70);
    g.fillStyle='#b8261f';g.beginPath();g.moveTo(14.5,27);g.lineTo(21,2);g.lineTo(27.5,27);g.closePath();g.fill();g.fillStyle='#8e1c16';g.beginPath();g.moveTo(14.5,27);g.lineTo(21,2);g.lineTo(19,27);g.closePath();g.fill();
    g.fillStyle='#d8c36a';g.fillRect(20.5,0,1,4);g.fillRect(19.3,1,3.4,1);g.fillStyle='#f8f6f0';g.fillRect(15,26,12,2);g.fillRect(15,44,12,1.5);
    g.fillStyle='#3a3530';g.fillRect(18.5,30,5,9);g.beginPath();g.arc(21,30,2.5,Math.PI,0);g.fill();g.fillStyle='#f2f0ea';g.fillRect(20.6,30,.8,9);
    g.fillStyle='#2a2a2a';g.beginPath();g.arc(21,49,2.2,0,7);g.fill();g.fillStyle='#f8f6f0';g.beginPath();g.arc(21,49,1.6,0,7);g.fill();
    g.fillStyle='#ece9e0';g.beginPath();g.moveTo(0,64);g.lineTo(8,56);g.lineTo(16,64);g.lineTo(16,96);g.lineTo(0,96);g.closePath();g.fill();g.fillRect(26,64,14,32);g.beginPath();g.moveTo(26,64);g.lineTo(33,57);g.lineTo(40,64);g.fill();
    g.fillStyle='#b8261f';g.fillRect(0,63,16,1.4);g.fillRect(26,63,14,1.4);g.fillStyle='#8a5a32';g.fillRect(18.2,80,5.6,16);g.beginPath();g.arc(21,80,2.8,Math.PI,0);g.fill();
    g.fillStyle='#6a7f92';for(const x of [4,9,30,35]){g.fillRect(x,72,2.6,8);g.beginPath();g.arc(x+1.3,72,1.3,Math.PI,0);g.fill()}S.church2=thresh(toSpr(c))}
  // faixa azul vertical "130" do CEAT
  {const [c,g]=c2(10,52);g.fillStyle='#2a55b8';g.fillRect(0,0,10,52);g.fillStyle='#ffffff';g.font='bold 8px sans-serif';g.textAlign='center';for(const [k,ch] of ['1','3','0'].entries())g.fillText(ch,5,12+k*9);
    g.font='bold 3px sans-serif';g.fillText('ANOS',5,40);g.fillRect(2,44,6,.6);S.b130=thresh(toSpr(c))}
"""
i=s.index("  {const [c,g]=c2(8,40);g.fillStyle='#2f9a4a'");s=s[:i]+SPR+s[i:]
# lombada do cruzamento
rep("  DKL=DKR=HV=null;","  if(CIR.bump){for(const [a,b,hh] of CIR.bump)for(let i=0;i<N;i++){const s0=i*DS;if(s0>a&&s0<b)ELV[i]+=hh*Math.pow(Math.sin(Math.PI*(s0-a)/(b-a)),2)}for(let i=0;i<N;i++)SLP[i]=(ELV[(i+1)%N]-ELV[i])/DS}\n  DKL=DKR=HV=null;")
# pulinho
rep("  if(k===PL&&k.fin&&CIR.party&&k.place<=3)vmax=Math.min(vmax,7.5);","""  if(CIR.bump){if(k.hz===0&&k.ls!==undefined)for(const [a,b] of CIR.bump){const c=(a+b)/2;if(k.ls<c&&pr.s>=c&&pr.s-k.ls<15&&k.v>17){k.hv=Math.min(6,(k.v-15)*.4);k.hz=.01;if(k===PL){sfx('hop');if(msgT<=0){msg='PULINHO NA JÚLIO!';msgT=1}}}}k.ls=pr.s}
  if(k===PL&&k.fin&&CIR.party&&k.place<=3)vmax=Math.min(vmax,7.5);""")
# calçamento e faixas de pedestre
rep("    for(const r of runs)strip(r,.25,'#ece7da');for(const r of runs)strip(r,0,'#56585e');","""    for(const r of runs)strip(r,.25,'#ece7da');for(const r of runs)strip(r,0,'#56585e');
    if(CIR.cobble)for(const i of ids){const s0=i*DS;if(!CIR.cobble.some(([a,b])=>s0>=a&&s0<b))continue;quad(i,i=>-HWA[i],i=>HWA[i],'#6e6a63');
      for(let k=0;k<26;k++){const q=ptAt(s0+rnd()*DS,(rnd()*2-1)*HWA[i]);g.fillStyle=['#5f5b55','#7d786f','#57534d','#857f75'][k&3];g.fillRect(q[0]-.2,q[1]-.2,.38,.38)}}
    if(CIR.zebra)for(const zs of CIR.zebra){const i=idxOf(zs);if(!near(i,12))continue;const hw=HWA[i];for(let d=-hw+.3;d<hw-.2;d+=.9){const a=ptAt(zs-1.6,d),b=ptAt(zs-1.6,d+.5),c=ptAt(zs+1.6,d+.5),e=ptAt(zs+1.6,d);g.fillStyle='#efefe8';g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.lineTo(e[0],e[1]);g.closePath();g.fill()}}""")
open(p,'w').write(s)
