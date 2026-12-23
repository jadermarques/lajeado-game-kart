# notas do Street View (posição em metros da rota; E = esquerda, D = direita) -> circ5.js
import json,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
P=json.load(open('pos5.json'));M=P['map']
def g(s):
    if(s/2>len(M)-1):return round(M[-1]+s-2*(len(M)-1))
    q=s/2;i=min(int(q),len(M)-2);return round(M[i]+(M[i+1]-M[i])*(q-i))
E,D=-1,1
# s0,s1,lado,altura,cor,estilo,cor 2,sem loja
SV=[(0,150,E,8,'#a4553a',26,'#8a2a20',1),(0,45,D,9,'#5a5f66',3,'#26292e',0),(48,82,D,5,'#f08a2a',0,'#1f4fa8',0),(84,130,D,30,'#e8e6e0',2,'#3a3f46',1),
(160,205,E,7,'#2a2a2c',12,'#1f7a3a',0),(150,210,D,5,'#3a7ac8',0,'#f4f4f2',0),(210,290,E,6,'#b4b4b0',0,'#7a7a78',1),(212,290,D,17,'#d9cbb0',2,'#8a6a3a',0),
(292,372,E,6,'#e8dcc4',0,'#a4553a',1),(292,372,D,17,'#f2f2f0',2,'#7a8088',1),(374,450,E,10,'#9aa0a6',2,'#3a3f46',0),(374,450,D,27,'#8d98a4',23,'#5a86b0',1),
(610,692,E,15,'#e3d08a',2,'#8a6a3a',1),(692,770,E,27,'#8d9196',2,'#3a3f46',1),(692,770,D,27,'#ece0c4',2,'#a08050',1),
(775,850,D,14,'#f0e8ea',2,'#d0509a',0),(852,930,E,14,'#eceef0',2,'#2a2e34',0),(852,900,D,30,'#e8ecf0',41,'#3a6ab0',1),(900,930,D,7,'#f0b4c0',0,'#b04a6a',1),
(932,1010,E,36,'#d8dcde',2,'#5a6068',1),(932,1010,D,30,'#e4d8c4',2,'#7a5230',1),(1190,1250,D,15,'#a4553a',26,'#1f7a3a',1),
(1255,1330,D,7,'#8a5a34',12,'#5a3a1c',1),(1332,1410,E,7,'#efe6d8',0,'#a4553a',1),(1332,1410,D,14,'#efe4c8',2,'#a08050',1),(1412,1490,E,10,'#a4a8ac',2,'#3a3f46',0),
(1500,1570,E,7,'#a43a2a',12,'#1e1e1e',0),(1502,1530,D,6,'#1e1e20',29,'#1e1e20',0),(1532,1570,D,7,'#7a4a2a',12,'#3a2a1a',1),
(1575,1650,E,7,'#3a7ac8',29,'#f08a2a',0),(1655,1730,D,7,'#f4f4f2',0,'#7a8088',1),(1735,1800,E,8,'#2c2e32',29,'#c8202a',0),(1802,1845,E,4,'#2a5ab8',0,'#2a5ab8',1),
(1950,2035,E,6,'#f08a2a',0,'#1f3f9a',0),(1950,2040,D,8,'#c8cbce',15,'#e8e8e6',0),(2040,2080,E,7,'#6a3a24',12,'#1e1e1e',0),(2082,2125,E,7,'#f2d05a',0,'#a4553a',1),
(2130,2215,E,24,'#f2f2f0',27,'#4a4f55',0),(2215,2300,D,7,'#e8dcc4',0,'#8a2a20',0),(2290,2372,E,7,'#f08a2a',0,'#f2d020',0),(2380,2432,E,14,'#a4a8ac',30,'#8a8f96',0),(2434,2480,E,7,'#f4f4f2',3,'#c8202a',0),
(2510,2700,D,7,'#f2ece0',0,'#a4553a',1),(2510,2700,E,7,'#eceef0',3,'#3a3f46',1),(2702,2900,D,8,'#f4f4f2',3,'#5a6068',1),(2702,2900,E,7,'#e6d6b8',0,'#a4553a',1),(2902,3210,D,7,'#f4f4f2',0,'#a4553a',1),
(3520,3655,E,16,'#f0f2f2',2,'#2f8a6a',0),(3520,3570,D,14,'#f0843a',3,'#f4f4f2',0),(3575,3650,D,14,'#a4a8ac',2,'#f0843a',0),(3660,3735,E,40,'#3a3f46',40,'#2a5ab8',1),(3740,3810,D,8,'#f4f4f2',3,'#4a8a5a',0),
(3815,3900,D,27,'#f4f4f2',2,'#2a5ab8',0),(3740,3900,E,7,'#efe6d8',0,'#a4553a',1),(3905,3960,E,8,'#f4f4f2',29,'#7a8088',0),(3905,3960,D,7,'#f4f4f2',0,'#a4553a',1),
(4010,4160,E,7,'#f4f4f2',3,'#5a6068',1),(4010,4160,D,7,'#e6d6b8',0,'#a4553a',1),(4162,4380,E,6,'#f0e8d8',0,'#a4553a',1),(4162,4370,D,7,'#f4f4f2',3,'#8a8f96',1),(4372,4450,D,17,'#8d9196',2,'#4a4f55',1),
(4610,4700,E,7,'#eceef0',3,'#3a3f46',1),(4690,4770,D,7,'#a4553a',26,'#f0e8d8',1),(4772,4850,D,8,'#c8a24a',0,'#8a5a2a',1),(4852,4925,D,6,'#b03a2a',12,'#7a2a1a',1),
(4940,5010,D,7,'#f4f4f2',15,'#1f5fb8',0),(5012,5100,D,8,'#f4f4f2',15,'#1f4fa8',0),(5170,5240,E,8,'#f4f4f2',29,'#f08a2a',0),(5242,5320,E,9,'#a4553a',26,'#f2c230',0),(5340,5420,E,6,'#f08a3a',0,'#a4553a',1),
(5450,5530,D,7,'#f4f4f2',29,'#d02a2a',0),(5560,5640,D,14,'#4a4f55',2,'#2a2e34',1),(5560,5700,E,6,'#e6d6b8',0,'#a4553a',1),(5780,5870,D,6,'#f2d05a',0,'#a4553a',1),(5890,5970,E,6,'#f0e8d8',0,'#a4553a',1),
(5960,6020,D,7,'#f2e6c8',0,'#8a2a20',0),(6000,6080,E,17,'#eceef0',2,'#8d9196',1),(6110,6200,E,8,'#a4a8ac',15,'#c8202a',0),(6330,6410,D,5,'#7a5a3a',12,'#5a3a1c',1),(6440,6540,E,7,'#3a7ac8',0,'#f4f4f2',1)]
SG=[('DIAMOND IMOBILIARIA',10,D,'#1e2126','#ffffff'),('BEUREN FERRAMENTAS',64,D,'#1f4fa8','#ffffff'),("QUEEN'S CASTLE PUB",180,E,'#141414','#5ad07a'),('MINATO MIRAI SUSHI',1512,D,'#141414','#ffffff'),
('DR. PET VETERINARIO 24H',1610,E,'#1f5fb8','#ffffff'),('FLYUP',1765,E,'#141414','#f2c230'),('FLORICULTURA AQUARELA',1820,E,'#2a5ab8','#ffffff'),('SUPERGASBRAS',1990,E,'#f07a1a','#1f3f9a'),('O PATEO STEAKHOUSE',2062,E,'#141414','#f2e6c8'),
('VALLER PARQUE HOTEL',2172,E,'#2a2e34','#ffffff'),('PANORAMICO',2255,D,'#8a2a20','#ffffff'),('PIZZARIA DUCAIS',2330,E,'#f2c230','#b8202a'),('ROTESMA',2408,E,'#4a4f55','#ffffff'),('RADIO INDEPENDENTE',2456,E,'#c8202a','#ffffff'),
('UNIVATES',3600,E,'#1f4fa8','#ffffff'),('UNIVATES',3545,D,'#f0843a','#ffffff'),('OLI CENTER',3772,D,'#f4f4f2','#2f7a4a'),('PISCINAS E FERRAGENS',4975,D,'#1f5fb8','#ffffff'),('INDUFRIO',5055,D,'#1f4fa8','#ffffff'),
('BENOIT',5208,E,'#f08a2a','#ffffff'),('VERSALE MERCADO DE BAIRRO',5490,D,'#d02a2a','#ffffff'),('PADARIA SCHUSTER',5988,D,'#8a2a20','#f2e6c8'),('MOBILLA',6152,E,'#c8202a','#ffffff')]
# lugares que aparecem no aviso amarelo do alto
LM=[('AV. ACVAT',60,E),('VIADUTO DA BR-386',1800,D),('PARQUE DO IMIGRANTE',2300,D),('AV. ALBERTO MÜLLER',2520,D),('UNIVATES',3500,E),('RUA SABIÁ',3985,D),('AV. ALBERTO PASQUALINI',4960,D),('PONTE DE FERRO',7050,E),('ARROIO DO MEIO',7300,D)]
# objetos soltos: sprite, s, distância lateral (− = esquerda), largura
PR=[('caixadagua',36,-19,5),('chimney',95,-17,2.4),('caixadagua',1640,30,6),('caixadagua',1652,38,6),('certel',5160,17,10),('torre',4985,22,5),('torre',5190,34,6),('univ5',3478,-11,2.6),('parque5',2268,9.5,7),('play5',2462,13,7),('play5',2490,16,7),
('igreja5',5782,-60,11),('boibrasa',1838,24,5),('placario',7075,8.5,2.6),('placaam',7262,8.5,3.4),('placarot',3420,8.2,2.6),('stop',3605,10,4),('stop',4252,-8.5,4),('stop',5385,8.5,4),('redbarn',7575,-22,14)]
for s in (3365,3377,3389,3401,3413,3425,3437):PR.append(('jcar%d'%(s%3),s,-6.6,4.2))
for s in (24,38,52,70,110,126,142):PR.append(('jcar%d'%(s%3),s,-7.4 if s%4 else 7.4,4.2))
# vegetação: s0,s1,lado(0=2 lados),tipo,passo,dist. mínima da beira,fileiras,chance
VG=[(455,600,E,'t',7,3,3,.8),(455,560,D,'t',11,3,1,.6),(1030,1090,E,'p',11,3,2,.9),(1100,1240,E,'t',12,5,1,.6),(1255,1330,0,'t',9,4,2,.7),(1412,1490,D,'t',7,3,2,.8),(1640,1735,E,'p',13,3,1,.9),(1660,1800,D,'t',14,9,2,.5),
(2215,2420,D,'t',6,5,4,.8),(2300,2560,D,'p',13,2.5,1,.95),(2420,2560,D,'t',8,9,3,.7),(2430,3200,0,'t',17,2.4,1,.75),(2600,3200,D,'p',34,3,1,.9),(3205,3500,D,'t',5,3,4,.9),(3205,3480,E,'t',15,9,2,.6),(3490,3520,D,'p',9,3,1,.9),
(3960,4010,D,'p',12,3,1,1),(4165,4245,E,'c',6,2.6,1,.95),(4385,4450,E,'t',5,3,4,.9),(4530,4605,E,'t',5,3,4,.9),(4705,4770,E,'t',5,3,4,.9),(4900,4930,D,'p',12,3,1,1),(5020,5160,E,'t',8,3,2,.8),(5110,5200,D,'t',9,12,2,.7),
(5640,5780,0,'t',7,4,3,.75),(5790,5880,D,'p',18,3,1,.9),(6000,6440,0,'t',26,5,1,.6),(6420,6590,D,'m',2.4,2.5,5,1),(6590,6800,E,'m',2.4,2.5,5,1),(6600,6780,D,'t',28,12,2,.6),(6800,6930,D,'m',2.4,2.5,5,1),(6810,6940,E,'t',30,14,2,.6),
(6930,7050,E,'m',2.4,2.5,4,1),(7040,7112,0,'t',5,2.5,5,.95),(7230,7470,0,'t',5.5,2.6,5,.92),(7440,7657,E,'e',12,4,2,.9),(7480,7900,D,'t',12,8,2,.7),(7657,7950,E,'t',9,4,2,.8)]
j=lambda x:json.dumps(x,ensure_ascii=False)
o='const SV5='+j([[g(a),g(b),sd,h,c,st,aw,nl] for a,b,sd,h,c,st,aw,nl in SV])+';\n'
o+='const SIGNS5='+j([[t,g(s),sd,bg,fg,3.0,1.25,22] for t,s,sd,bg,fg in SG])+';\n'
o+='const PROPS5='+j([[a,g(s),l,w] for a,s,l,w in PR])+';\n'
o+='const LM25='+j([[t,g(s),sd] for t,s,sd in LM])+';\n'
o+='const VEG5='+j([[g(a),g(b),*r] for a,b,*r in VG])+';\n'
o+="const SPEC5=Object.assign({},SPEC1,SPEC2,SPEC4);\n"
KM=f"{(P['FIN']-P['S0'])/1000:.1f}".replace('.',',')
off=[620,1330,2120,2900,3500,4300,5200,6100,6850]
iron=[P['hump'][1][1]-2,P['hump'][1][2]+4]
o+=f"""// circuito 5 (pedido de Jader, 22 dez): aberto, só largada e chegada, da Av. ACVAT até o outro lado da Ponte de Ferro
const CIRC5={{n:'CIRCUITO DA PONTE DE FERRO',sub:'ACVAT · Imigrante · Univates · Sabiá · Ponte de Ferro',file:'data5.json',km:'{KM} km · só largada e chegada · sobe e desce',laps:1,p2p:1,vmul:[1.7,1.65,1.65],sk:2.4,dmax:1.2,draft:1,svd:45,wx:1,party:1,vary:[[0,9000,VPQ,VPQT,.3]],
 hump:{j(P['hump'])},humpN:['VIADUTO DA BR-386','PONTE DE FERRO'],iron:{j(iron)},wood:[{j(iron)}],br:1,cobble:[[{P['S0']-60},{g(168)}]],veg:VEG5,sz:{P['S0']},boxs:{j([g(x) for x in off])},res:2,tex:140,hill:0,fans:.25,hw2:1,stu:[[{g(3480)},{g(3860)}]],crowd:[[{g(0)-25},{g(70)}],[{g(2240)},{g(2300)}],[{P['FIN']-45},{P['FIN']+20}]],SV:SV5,SPEC:SPEC5,SIGNS:SIGNS5,LM2:LM25,PROPS:PROPS5}};
"""
open('circ5.js','w').write(o);print(len(o),P['S0'],P['FIN'])
