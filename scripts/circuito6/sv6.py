# Circuito 6: notas do Street View (metros do percurso; E = esquerda, D = direita) + prédios e letreiros que já existem nos circuitos 1 e 3
import json,math,numpy as np
from scipy.spatial import cKDTree
P=json.load(open('pos6.json'));M=P['map'];S=json.load(open('src.json'));REPO='/home/user/lajeado-game-kart/'
def g(s):
    i=s/2;k=int(i)
    if k>=len(M)-1:return round(M[-1]+(s-2*(len(M)-1)),1)
    return round(M[k]+(M[k+1]-M[k])*(i-k),1)
E,D=-1,1
TK=json.load(open('data6.json'))['tk'];P6=np.array([t[:2] for t in TK]);kd=cKDTree(P6);t6=np.gradient(P6,axis=0);t6/=np.linalg.norm(t6,axis=1)[:,None]
T={c:np.array([t[:2] for t in json.load(open(REPO+f))['tk']]) for c,f in((1,'data.json'),(3,'data3.json'))}
RG={1:[(0,480),(2175,2515)],3:[(480,850),(1180,1400)]};RG={c:[(g(a),g(b)) for a,b in v] for c,v in RG.items()}
def mp(c,s):   # posição no circuito c -> (posição no circuito 6, 1 mesmo sentido / -1 sentido contrário)
    A=T[c];n=len(A);i=int((s%(2*n))//2)%n;p=A[i];v=A[(i+1)%n]-A[i-1];v=v/np.linalg.norm(v);b=None
    for j in kd.query_ball_point(p,7):
        c0=float(t6[j]@v);d=math.dist(p,P6[j])
        if abs(c0)<.75 or not any(a<=j*2<=e for a,e in RG[c]):continue
        if b is None or d<b[0]:b=(d,j*2,1 if c0>0 else -1)
    return b and b[1:]
SV=[];SG=[];LM=[];PR=[];Lc={c:2*len(T[c]) for c in T}
for c in(1,3):
    for z in S['SV%d'%c]:
        a,b=z[0],z[1]+(Lc[c] if z[1]<z[0] else 0);m=[mp(c,x) for x in np.arange(a,b+.1,2)];ok=[x for x in m if x]
        if len(ok)<max(2,.5*len(m)):continue
        u=[x[0] for x in ok];f=ok[0][1]
        if max(u)-min(u)>(b-a)*1.5+16:continue
        SV.append([min(u),max(u)+1,z[2]*f]+z[3:])
    for k,o in(('SIGNS',SG),('LM',LM)):
        for z in S[k+str(c)]:
            m=mp(c,z[1])
            if m:o.append([z[0],m[0],z[2]*m[1]]+z[3:])
    for z in S['PROPS%d'%c]:
        if len(z)>4:
            d,j=kd.query(z[1:3])
            if c==3 and 6<d<60:PR.append(z)
        else:
            m=mp(c,z[1])
            if m:PR.append([z[0],m[0],z[2]*m[1]]+z[3:])
print('dos circuitos 1 e 3: fachadas',len(SV),'letreiros',len(SG),'avisos',LM,'objetos',len(PR))
# s0,s1,lado,altura,cor,estilo,cor 2,sem loja
N=[(860,892,E,5,'#e8ecf0',0,'#1f4fa8',1),(900,980,E,8,'#f0f2f4',3,'#2a3038',1),(870,925,D,14,'#2f6fb8',3,'#f4f6f8',1),(925,990,D,14,'#a8643a',2,'#d42a2a',0),
(1000,1022,E,6,'#a8adb2',0,'#3a3f46',0),(1024,1050,E,6,'#f0d070',5,'#a4553a',1),(1075,1105,E,9,'#4a4f56',3,'#f4f4f2',0),(1066,1106,D,18,'#eceef0',2,'#8a9098',1),
(1120,1150,D,7,'#c4c8cc',3,'#3a3f46',1),(1290,1322,E,8,'#c4c4c0',0,'#c8202a',0),(1322,1350,E,8,'#8a8f5a',3,'#4a5030',1),(1392,1424,E,14,'#f2f2f0',2,'#a08050',1),(1424,1470,E,8,'#f0c84a',5,'#8a4a2a',0),(1400,1470,D,8,'#f2d470',5,'#b8622a',0),
(1530,1600,E,16,'#e6dccb',2,'#4f8f94',0),(1530,1600,D,9,'#f4f1ea',0,'#1f7a5a',0),(1610,1690,E,7,'#d8c4a0',0,'#b8312f',0),(1610,1690,D,24,'#d9dbdc',2,'#2a5aa0',0),(1700,1790,E,28,'#4a7a94',45,'#e8e4da',1),(1700,1790,D,8,'#f2c230',0,'#1d1d1f',0),
(1800,1880,E,8,'#eef1f4',3,'#1f4fb8',0),(1800,1880,D,14,'#e3d6bf',2,'#8a6a3a',0),(1890,1970,E,20,'#f2f2f0',42,'#6f7f74',0),(1890,1970,D,9,'#c8d0d4',0,'#d86a3a',0),(1980,2070,E,8,'#e8b4b8',5,'#b8312f',0),(1980,2070,D,26,'#3a4a58',46,'#eceae4',1),(2080,2160,E,14,'#efe6c8',2,'#2f8a6a',0),(2080,2160,D,8,'#8d9196',0,'#f2c230',0),
(2545,2590,E,6,'#4ac0c8',0,'#2f9a4a',0),(2520,2580,D,14,'#a4a8ac',2,'#f2d02a',1),(2595,2650,D,7,'#1c1c1f',0,'#ffffff',0),(2655,2740,E,9,'#e8e2d6',0,'#2a6ab8',0),(2655,2740,D,11,'#d8d2c4',2,'#7a8088',0),
(2750,2815,E,14,'#e6d8bc',2,'#c8202a',0),(2750,2820,D,6,'#8a5a3a',0,'#1f5fb8',0),(2825,2895,E,9,'#6f9a7a',3,'#c4c8cc',0),(2825,2895,D,14,'#7ab08a',2,'#f4f4f2',1),(2960,2995,E,9,'#f4f4f2',18,'#e8622a',0),(2905,2975,D,14,'#9aa0a6',2,'#1f5fb8',0),
(3000,3060,E,6,'#eef2f6',3,'#2a6ab8',1),(3075,3135,E,6,'#f4f4f2',0,'#2f9a4a',0),(3070,3135,D,9,'#7fb4cc',3,'#1f5fb8',0),(3140,3225,E,8,'#d8cdb8',0,'#8a4a2a',0),(3140,3225,D,12,'#e8ecf0',2,'#3a6ab0',0),
(3235,3290,E,8,'#a8553a',5,'#5a2a1a',0),(3235,3290,D,8,'#f2f6f2',3,'#2f9a3a',0),(3305,3370,E,10,'#f0f0ee',3,'#26282c',1),(3305,3370,D,9,'#b4b8bc',0,'#c8202a',0),(3385,3425,E,31,'#f4f4f2',42,'#8a9098',1),(3385,3410,D,6,'#e8d8c8',0,'#c84a8a',0),(3415,3480,D,5,'#d8b48a',5,'#a4553a',1),(3470,3550,E,14,'#f4f4f2',2,'#9aa0a6',1),
(3560,3575,E,6,'#f2c230',0,'#1d1d1f',0),(3578,3610,E,7,'#e88ab0',0,'#2f9a4a',0),(3560,3610,D,17,'#9aa0a6',2,'#5a6068',1),
(3640,3700,E,8,'#f4f6f4',0,'#2f9a4a',0),(3625,3655,D,5,'#f0f0ee',0,'#8a9098',1),(3658,3700,D,7,'#4ac0d0',0,'#ffffff',0),(3715,3770,E,7,'#f08a2a',0,'#1f4fa8',0),(3710,3775,D,7,'#f4f4f2',5,'#a4553a',1),(3795,3825,E,13,'#7a8088',3,'#8a3a2a',1),(3790,3850,D,9,'#eceef0',3,'#3a3632',0),
(3875,3930,E,6,'#e4e8ec',5,'#6a7078',1),(3870,3935,D,20,'#5a94c0',41,'#8fd0b0',1),(3945,3965,E,14,'#eceae4',2,'#8a4a3a',1),(3945,4000,D,13,'#7a8490',2,'#3a4048',1),(3985,4025,E,5,'#c8784a',5,'#8a3a20',1),(4030,4100,E,5,'#e8e2d6',5,'#a4553a',1),(4030,4095,D,15,'#f2f2f0',2,'#9aa0a6',1),
(4115,4160,E,14,'#eceef0',2,'#a8b0b8',1),(4260,4345,E,14,'#c46a40',2,'#7a4a5a',1),(4360,4420,E,6,'#eeeae0',5,'#8a6a4a',1),(4430,4475,E,10,'#ecd8a8',2,'#a4553a',1),(4477,4505,E,15,'#f4f4f2',2,'#e8604a',1),(4515,4580,E,8,'#e8dcc4',5,'#a4553a',1),(4515,4550,D,12,'#f4f0ea',5,'#c4b49a',1),(4600,4640,D,5,'#eceae4',5,'#5a5f66',1),(4642,4675,D,14,'#f4f4f2',2,'#a8b0b8',1),(4600,4665,E,5,'#b8543a',5,'#7a3a2a',1),(4680,4750,D,5,'#d8c8a8',5,'#8a4a30',1),
(4760,4800,D,7,'#f4f4f2',2,'#3a3f46',1),(4803,4840,D,5,'#4a6a8a',5,'#5a4030',1),(4845,4872,E,6,'#2a3a7a',0,'#f4f4f2',0),(4850,4910,D,6,'#dcdcd8',5,'#6a4a3a',1),(4920,4960,E,8,'#f4f6f8',3,'#3a4048',1),(4962,4985,E,8,'#c4b49a',5,'#6a5a4a',1),(4930,4975,D,5,'#4a6484',1,'#2a3a50',1),(4995,5055,E,10,'#c4c8cc',1,'#e4dccc',1),
(5080,5130,D,9,'#5a5f66',3,'#e08a60',0),(5150,5195,D,7,'#b4b8bc',1,'#8a9098',1),(5150,5200,E,5,'#a4553a',5,'#6a3a2a',1),
(5400,5415,E,5,'#2f9a4a',0,'#d42a5a',0),(5417,5462,E,7,'#1f2f5a',3,'#f4f4f2',0),(5400,5450,D,11,'#d8c898',2,'#6a5030',1),(5470,5540,E,8,'#b4b4b0',0,'#c8202a',0),(5480,5520,D,8,'#c8cc9a',2,'#6a7a4a',1),
(5715,5785,E,7,'#e86a2a',0,'#c8202a',0),(5712,5745,D,7,'#a8c0d4',1,'#1f4fa8',1),(5746,5790,D,8,'#8a94a0',5,'#3a3f46',1),(5800,5842,E,9,'#f4f4f2',3,'#22252a',1),(5875,5925,E,5,'#f0f2f4',0,'#1f4fa8',0),(5950,5985,E,8,'#ecdca8',5,'#a4553a',1),(5987,6015,E,8,'#26282c',3,'#f4f4f2',0),
(6040,6068,D,6,'#b8543a',0,'#8a94a0',0),(6200,6250,E,6,'#c4c8cc',0,'#3a3f46',0),(6200,6235,D,7,'#8a94a0',5,'#c8a878',1),(6295,6350,E,11,'#f0ece4',2,'#d86a4a',1),
(6365,6410,E,16,'#c8ccd0',2,'#8a9098',1),(6520,6600,E,12,'#b4b8bc',1,'#c8202a',1),(6602,6690,E,10,'#e4e6e8',1,'#2f7a4a',1),(6590,6620,D,4,'#c8202a',0,'#f4f4f2',0),(6622,6650,D,5,'#4a9a6a',0,'#2f6a4a',0),(6690,6712,E,8,'#eceef0',0,'#e8622a',0),
(7235,7280,E,8,'#4ab08a',2,'#b8543a',1),(7270,7310,D,6,'#8a5a40',0,'#c8ccd0',0),(7325,7350,E,8,'#3a3f4a',3,'#f0905a',0),(7330,7390,D,5,'#ecdcb8',5,'#a4553a',1),(7395,7450,D,8,'#3a3f46',0,'#6ab42a',0),(7480,7520,E,9,'#a8c8b8',2,'#3a6a4a',1),(7560,7600,E,7,'#b8603a',5,'#f4f4f2',1),(7560,7590,D,4,'#5a3a2a',1,'#f4f4f2',1),(7690,7772,E,5.4,'#f4f4f0',0,'#a8c47a',0),(7773,8330,E,4,'#a4553a',5,'#7a3a2a',1),(7773,8330,D,4,'#a4553a',5,'#7a3a2a',1)]
N=[r for r in N if r[0]<2500 or r[0]>7772]
SV+=[[g(a),g(b),*r] for a,b,*r in N]
for t,s,sd,bg,fg in [('UBS CENTRO',878,E,'#1f4fa8','#ffffff'),('CHARRUA',1190,E,'#1f7a3a','#ffffff'),('BRINCASA',2622,D,'#141414','#ffffff'),('MARASCA IMOBILIÁRIA',2782,E,'#c8202a','#ffffff'),('CENTER',2785,D,'#1f5fb8','#ffffff'),('KIKO SULZBACH',2845,E,'#4a5a50','#ffffff'),('HOPE',2872,E,'#f4f4f2','#3a4a40'),
 ('UPA 24H',7735,E,'#2a6ab8','#ffffff'),('IMEC',2975,E,'#e8622a','#ffffff'),('DRIVE THRU',3100,D,'#1f5fb8','#ffffff'),('SICREDI',3262,D,'#2f9a3a','#ffffff'),('FFC CHURCH',3338,E,'#26282c','#ffffff'),('MOTOVALE',3338,D,'#b4b8bc','#c8202a'),('MODA JOVEM',3397,D,'#c84a8a','#ffffff'),('COMAT',3594,E,'#e85a90','#ffffff'),
 ('APOLO AUTO PEÇAS',3668,E,'#1f7a3a','#ffffff'),('QUINTA RODA',3742,E,'#1f4fa8','#f2a03a'),('STABILIZE',3835,D,'#26282c','#5ac0a0'),('GARÇA MECÂNICA DE MOTOS',4858,E,'#2a3a7a','#ffffff'),('VIVANCE',5108,D,'#e08a60','#ffffff'),('NEURI VEÍCULOS',5440,E,'#1f2f5a','#ffffff'),('CHAPEAÇÃO E PINTURA',5500,E,'#3a3f46','#ffffff'),
 ('PORTÕES E GRADES',5745,E,'#c8202a','#ffffff'),('FUNDO REGIONAL DO VALE DO TAQUARI',5820,E,'#f4f4f2','#22252a'),('PORTOSEG',5890,E,'#1f4fa8','#ffffff'),('LANCHES',6605,D,'#c8202a','#ffffff'),('TORNEARIA AGROPECUÁRIA',6638,D,'#f4f4f2','#1f7a3a'),('JARDIM BOTÂNICO MATERIAIS',7422,D,'#26282c','#8ad43a')]:
    if s<2500:SG.append([t,g(s),sd,bg,fg,3.0,1.25,22])
have={l[0] for l in LM}
for t,s,sd in [('PREFEITURA DE LAJEADO',1010,D),('PRAÇA DA MATRIZ',1235,D),('IGREJA MATRIZ',1250,E),('RUA JÚLIO DE CASTILHOS',1470,D),('POSTO FALEIRO',2470,D),('AV. BENJAMIN CONSTANT',2600,E),('AV. 7 DE SETEMBRO',3680,E),('RUA CARLOS SPOHR FILHO',5290,D),('VIADUTO DA RS-130',6900,E),('UPA 24H',7690,E),('JARDIM BOTÂNICO DE LAJEADO',7790,D)]:
    LM=[l for l in LM if l[0]!=t];LM.append([t,g(s),sd])
for t,s,sd in [('ALAMEDA DO JARDIM BOTÂNICO',7845,D),('ESTUFAS E VIVEIRO',7945,D),('LAGOA DO JARDIM',8050,D),('SEDE DO JARDIM BOTÂNICO',8176,D),('PONTE DO RIACHO',8230,D),('CASCATA DO JARDIM',8325,D),('AÇUDE DA MATA',8695,D)]:LM.append([t,g(s),sd])
Q=[('torre',884,-30,5),('torre',6036,-26,6),('torre',6060,-34,7),('torre',6084,-28,6),('charrua',1185,-15,15),('statue0',0,0,0),('arau',3112,-16,9),('arau',3120,-22,10),('arau',4372,15,10),('arau',4384,22,11),('arau',4396,14,9),('arau',5975,17,11),('arau',5984,24,9),('arau',6786,-0,0),
 ('igreja6',5212,24,12),('cruz6',5268,13,3),('jbplaca',7790,-9.5,6),('gate6',7838,0,22),('jbmapa',7850,7.4,3.2),('jbseta',7866,-7.2,1.7),('escult',7862,-10,2.4),('escult',7902,10.5,2.4),('banco6',7884,8.4,2.4),('banco6',7898,-8.4,2.4),
 ('jbseta',8022,7,1.7),('banco6',8034,7.6,2.4),('banco6',8052,7.4,2.4),('banco6',8112,7.6,2.4),('banco6',8138,7.6,2.4),('escult',8160,-8.6,2.4),('jbmapa',8172,7.2,3.2),('jbseta',8226,-7,1.7),('banco6',8706,8.4,2.4),
 ('certel',2700,-13,8)]
Q=[q for q in Q if q[3]]
for s,o in((6455,14),(6470,19),(6480,15),(6545,-17)):Q.append(('br%d00'%((s//5)%3),s,o,14))
for a,b,o,st in((890,1000,-6.2,17),(1290,1385,6.4,13),(1420,1510,-7,15),(2560,2600,7.6,12),(2900,2955,-13,9),(3420,3460,-14,9),(3650,3700,11,9),(5080,5130,7.4,12),(5160,5200,-7.4,13),(6295,6340,15,8),(6610,6670,-16,8),(7560,7600,-9,8),(7700,7730,-16,8)):
    for k,s in enumerate(range(a,b,st)):Q.append(('jcar%d'%((s//3+k)%3),s,o,4.2))
for s in list(range(2550,3625,37))+list(range(3660,5190,41))+list(range(5230,6740,43))+list(range(7250,7760,43)):Q.append(('poste6',s,(6.9 if s<3625 or s>7200 else 7.1)*(1 if (s<5190 or 7200<s) else -1),2.1))
_c={};exec(open('fx6.py').read(),_c);_cars=0
for f in _c['FX']:   # carros nos recuos de estacionamento das lojas
    if f.get('S') and f['S'][0][0] and 13<=f.get('d',9)<=26 and f['s1']-f['s0']>8 and f['s0']>2500 and f.get('k')!='p' and not any(q[0].startswith('jcar') and f['s0']-6<q[1]<f['s1']+6 and q[2]*f['sd']>0 for q in Q):
        s=f['s0']+2.5
        while s<f['s1']-2:
            if int(s*7)%4:Q.append(('jcar%d'%(int(s*3)%3),s,f['sd']*(f['d']-3.2),4.2));_cars+=1
            s+=5.4
PR+=[[a,g(s),l,w] for a,s,l,w in Q]
# ambulâncias do SAMU com o giroflex ligado, na frente da UPA (2 = pisca e faz clarão)
AMB=[('samuf',7716,-8.3,5.6),('samus',7729,-15.4,6),('samug',7752,-8.2,5.6)]
PR+=[[a,g(s),l,w,'',2] for a,s,l,w in AMB]
for s in (7725,7732,7749,7754.5,7760):PR.append(['treepalm',g(s),-17.6,2.5])
# dentro do parque: lagoa com chafariz, cascata, orquidário (posição real, em x/y) e pedrinhas soltas na beira do chão batido
PR+=[['fonte6',-3166,-364,15,'xy',1],['cascata',-3037,-575,13,'xy',1],['orquid6',-3069,-343,12,'xy']]
for k,(x,y) in enumerate([(-3196,-376),(-3186,-374),(-3174,-378),(-3160,-381),(-3148,-383),(-3209,-346),(-3209,-360)]):PR.append(['iris6',x,y,2.6,'xy'])
for k,s in enumerate(range(7846,7922,6)):PR.append(['canteiro6',g(s),6.1 if k%2 else -6.1,4.2])
for k,s in enumerate(range(8000,8220,31)):PR.append(['agap6',g(s),6.4 if k%2 else -6.4,1.8])
for k,s in enumerate(range(7925,8880,13)):PR.append(['pedra6%d'%(k%3),g(s),(1 if k*7%3 else -1)*(5.3+(k*5%7)*.22),.7+(k*3%5)*.16])
for k,s in enumerate(range(7842,9100,7)):PR.append(['pedrisco6',g(s),((k*37)%83/83*2-1)*4.1,.55])
# vegetação: s0,s1,lado(0=2 lados),tipo,passo,dist. mínima da beira,fileiras,chance
VG=[(1205,1290,D,'t',8,3,2,.8),(1300,1385,D,'t',8,4,3,.85),(1210,1385,D,'p',26,2.6,1,.9),(2621,2646,E,'t',9,3,1,.9),(3060,3075,E,'t',6,3,2,.8),(3495,3560,D,'t',14,10,2,.4),
 (3835,3868,E,'t',6,3,2,.9),(3855,3870,D,'p',7,3,1,1),(3640,4100,E,'t',44,2.2,1,.8),(4112,4240,D,'t',7,4,3,.85),(4170,4250,E,'t',6,3,3,.9),(4240,4350,D,'t',10,5,3,.7),(4350,4515,D,'t',6,4,3,.9),(4560,4595,D,'c',5,3,1,.9),(4555,4595,D,'t',8,6,2,.9),(4680,4840,E,'t',5,3,4,.9),(4700,4830,E,'p',36,3,1,.9),
 (5010,5075,D,'t',9,4,2,.8),(5080,5140,E,'t',16,9,2,.5),(5205,5400,E,'t',9,4,2,.75),(5215,5290,D,'c',13,5,1,.9),(5300,5395,D,'t',7,5,2,.8),(5525,5570,D,'t',7,4,2,.85),(5570,5615,E,'p',12,4,1,.8),(5620,5710,0,'t',5,3,4,.9),(5850,5872,E,'t',6,4,2,.9),(5880,5930,E,'p',14,4,1,.9),(5800,5965,D,'t',26,12,2,.6),
 (6010,6040,E,'t',10,8,1,.7),(6070,6195,D,'t',6,4,3,.9),(6130,6200,E,'t',14,20,2,.7),(6250,6300,D,'t',6,4,2,.9),(6260,6295,E,'t',7,3,2,.9),(6300,6345,D,'p',18,4,1,1),(6350,6420,D,'t',6,3,3,.9),(6425,6510,E,'t',7,4,2,.85),(6500,6590,D,'t',9,8,2,.8),(6652,6715,D,'t',5,3,3,.9),
 (6750,6860,D,'t',9,8,2,.8),(6995,7210,D,'t',9,8,2,.85),(7285,7325,E,'t',6,3,2,.85),(7300,7345,E,'t',5,3,3,.95),(7452,7560,D,'t',10,6,2,.7),(7510,7600,E,'t',7,5,2,.8),(7600,7700,E,'m',2.4,4,5,1),(7600,7765,D,'t',7,5,3,.85),
 # parque: jerivás da alameda, ipês do canteiro redondo, bosque, margem da lagoa e a mata da trilha
 (7844,7916,0,'j',7.5,2.4,1,1),(7850,7900,D,'i',9,11,2,.8),(7846,7925,E,'t',11,10,2,.7),(7905,7930,0,'t',9,8,2,.8),(7990,8040,E,'t',9,16,2,.7),(8030,8070,E,'t',9,6,2,.8),(8090,8175,E,'t',9,6,2,.8),(8060,8072,D,'p',6,3,1,.8),(8176,8222,D,'j',9,2.6,1,1),(8180,8235,E,'t',8,7,3,.8),
 (8250,8322,0,'t',7,2.8,2,.9),(8322,8366,E,'t',7,2.8,2,.9),(8366,8700,0,'t',7,2.8,2,.9),(8326,8364,D,'t',5,19,2,1),(8255,8330,0,'b',12,3.6,1,.8),(8385,8470,0,'b',14,3.4,1,.7),(8560,8690,0,'b',17,3.6,1,.6),(8700,8745,E,'t',7,3,2,.9),(8748,9120,0,'t',7.5,2.8,2,.9),(8780,8840,0,'b',12,3.4,1,.7)]
BANK=[(6745,6900,D,3.4),(6990,7205,D,4.6)]
W=lambda v:json.dumps(v,ensure_ascii=False)
j=lambda x:W(x)
o='const SV6='+j(SV)+';\nconst SIGNS6='+j(SG)+';\nconst PROPS6='+j(PR)+';\nconst LM26='+j(sorted(LM,key=lambda l:l[1]))+';\nconst VEG6='+j([[g(a),g(b),*r] for a,b,*r in VG])+';\n'
o+="const SPEC6=Object.assign({},SPEC3,SPEC4);\n"
KM=f"{(P['FIN']-P['S0'])/1000:.1f}".replace('.',',');X=P['X']
o+=f"""// circuito 6 (pedido de Jader, 22 dez): sai da largada do centro, contorna a Praça da Matriz e termina dentro do Jardim Botânico
const CIRC6={{n:'CIRCUITO DO JARDIM BOTÂNICO',sub:'Prefeitura · Matriz · 7 de Setembro · UPA · trilha da cascata',file:'data6.json',km:'{KM} km · só largada e chegada · sobe e desce',laps:1,p2p:1,vmul:[1.7,1.65,1.65],sk:2.4,dmax:1.2,draft:1,svd:45,wx:1,party:1,vary:[[0,{g(7200)},VPQ,VPQT,.3]],
 xb:[],fx:FX6,flatX:{j([[0,70],[X[0]-60,X[0]+60],[X[1]-60,X[1]+60],[g(2480),g(2640)]])},over:1,bank:{j([[g(a),g(b),*r] for a,b,*r in BANK])},cobble:{j([[g(862),g(1000)],[g(1290),g(1392)]])},wood:{j([[g(8071),g(8085)],[g(8232),g(8246)]])},gravel:[[{g(7836)},{g(7925)},0],[{g(7925)},{g(8246)},0],[{g(8246)},{2*len(TK)},1,7]],siren:{j([g(7716),g(7729),g(7752)])},zebra:{j([g(1100),g(1278),g(2160),g(3610),g(5170)])},veg:VEG6,sz:{P['S0']},boxs:{j([g(x) for x in (420,1160,1750,2430,3200,3950,4700,5500,6300,7150)])},res:2,tex:140,hill:0,fans:.25,hw2:1,crowd:{j([[55,275],[g(1210),g(1380)],[P['FIN']-70,P['FIN']+20]])},cut:['BRADESCO','CASAS BAHIA','DROGA RAIA','CHIQUINHO SORVETES','LOJAS COLOMBO','CONNECT'],logo:{{'BANCO DO BRASIL':['#ffe600','#1f3f9a']}},SV:SV6,SPEC:SPEC6,SIGNS:SIGNS6,LM2:LM26,PROPS:PROPS6}};
"""
_f={};exec(open('fx6.py').read(),_f);FX=_f['FX']
TK2=json.load(open('data6.json'))['tk']
def wall(s,sd):
    i=min(len(TK2)-1,max(0,int(round(s))));return max(TK2[k][3 if sd<0 else 4] for k in range(max(0,i-6),min(len(TK2),i+7)))
for f in FX:
    f['s0']=round(g(f['s0']),1);f['s1']=round(g(f['s1']),1)
    f['d']=round(max(f.get('d',9),max(wall(s,f['sd']) for s in (f['s0'],(f['s0']+f['s1'])/2,f['s1']))+.25),1)
    if not f.get('n'):f.pop('n',0)
o='const FX6='+json.dumps(FX,ensure_ascii=False).replace('}, {','},\n{')+';\n'+o
open('circ6.js','w').write(o);print(len(o),P['S0'],P['FIN'],KM)
