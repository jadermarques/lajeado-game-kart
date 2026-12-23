# monta o bloco do circuito 7 (//<C7 ... //C7>) a partir de sv7.json, night.js e scenes.js e grava no game.js do repo
import json,re,sys
R='/home/user/lajeado-game-kart/';Q=json.load(open('sv7.json'));FIN=json.load(open('data7.json'))['fin'];KS=FIN-8270;MA=json.load(open('data7.json'))['mall'];z=lambda s:s+KS if s>5900 else s;J=lambda v:json.dumps(v,ensure_ascii=False)
W='#ffffff';K='#141414'
X=[('BANRISUL',3850,1,'#0a4aa0',W),('CLARO',3884,-1,'#d8121c',W),('JOALHERIA HEXSEL',3900,1,'#2a1a3a','#f0d890'),('CASA AMERICANA',3926,-1,'#1f3f8a',W),('LOJAS CALCI',3940,1,'#f2c230','#1c1c1c'),('PLAYCELL',3984,1,'#1a1a2a','#60e0a0'),('MULTISOM',4010,-1,'#e06a10',W),('AÇAÍ DA BARRA',4040,1,'#5a1f7a',W),('BANCO DO BRASIL',4088,-1,'#ffe600','#1f3f9a'),('O BOTICÁRIO',4090,1,'#0f5a3c',W),('ÓPTICA WILSON',4110,1,'#1f4fa0',W),('MAXXI ECONÔMICA',4132,-1,'#d8121c','#ffe45a'),('LOJA CHARMOSA',4150,1,'#d8408a',W),('MULTICELL',4172,-1,'#20242c','#60c8ff'),('ÓTICAS DINIZ',4172,1,'#c8161c',W),('CACAU SHOW',4206,-1,'#4a2414','#f0d0a0'),('ALOHA FASHION',4226,-1,'#1c8a8a',W),('DON JUAN',4244,-1,'#1c1c1f','#e8d9a8'),('ÓTICA SUÍÇA',4276,1,'#d8121c',W),("YOUNG'S",4290,1,'#26292d',W),('DEIA SORVETERIA',4288,-1,'#ff7ad9','#5a2a6a'),('VIVO',4316,-1,'#6a1f9a',W),('CAIXA',4318,1,'#1f5fb0',W),
 ('CORREIOS',560,-1,'#ffd21a','#1f3f8a'),('MERLIN GASTROPUB',2690,-1,'#1c1c1f','#ffd23f'),('LANCHERIA DO PARQUE',1472,-1,'#d84a2a',W),('COSTANEIRA',6236,1,'#d8381c',W),('OUTLET',6312,-1,'#e8a020','#8a1c1c'),('EU QUERO PANQUECAS',6748,-1,'#e8b030','#3a2010'),('FARMÁCIA SÃO JOÃO',6664,1,'#c8161c',W),('DOCES MOMENTOS',6706,1,'#ff9ac0','#5a1a3a')]
X=[(q[0],z(q[1]),*q[2:]) for q in X];have={q[0] for q in Q['SG']}
SG=Q['SG']+[[n,s,d,b,f,3.2,1.2,16] for n,s,d,b,f in X if n not in have]
SG=[q for q in SG if q[0] not in('RIO TAQUARI','FARMÁCIAS SÃO JOÃO') and not 4395<q[1]<4590 or q[0]=='FARMÁCIAS SÃO JOÃO']
LM=[q for q in Q['LM'] if q[0] in('SAÚDE 60+','DIAMOND TOWER','RIO TAQUARI')]+[['PARQUE DOS DICK',980,1],['RIO TAQUARI',2480,1],['PARQUE NEY SANTOS ARRUDA',2820,-1],['PREFEITURA DE LAJEADO',3726,-1],['CASA DE CULTURA',3816,1],['RUA JÚLIO DE CASTILHOS',4060,1],['TRIÂNGULO DA FALEIRO',4500,-1],['LAJEADO SHOPPING',MA[0]-34,-1],['SUPERMERCADO PASSARELA',MA[0]+74,1],['BURGER KING',MA[0]+146,-1],['TORRE DA LYALL',z(6384),1],['PARQUE HISTÓRICO',z(8262),1]]
LM=[q for i,q in enumerate(LM) if q[0] not in[z[0] for z in LM[:i]]]
pos=json.load(open('pos.json'));enx=[]
import itertools
for s0,s1,sd,h,c in[(8296,8309,1,6.6,'#fbf6ea'),(8298,8310,-1,5.4,'#f6efe0'),(8314,8324,-1,6.6,'#f8f0dc'),(8330,8340,1,5.6,'#f8f0dc'),(8356,8368,-1,7,'#fbf6ea'),(8364,8376,1,5.8,'#fbf6ea'),(8378,8390,-1,5.2,'#f6efe0'),(8384,8396,1,6.8,'#f6efe0'),(8400,8412,-1,6.2,'#fbf6ea'),(8406,8418,1,5.4,'#f8f0dc'),(8426,8436,-1,6.8,'#f8f0dc'),(8428,8440,1,6.2,'#fbf6ea'),(8450,8462,1,6.4,'#f8f0dc'),(8478,8490,-1,5.6,'#fbf6ea'),(8500,8512,1,6.6,'#f6efe0'),(8516,8528,-1,6.2,'#f8f0dc'),(8530,8542,1,5.6,'#fbf6ea'),(8552,8564,-1,6.8,'#fbf6ea'),(8562,8574,1,6.2,'#f6efe0')]:enx.append(dict(s0=z(s0),s1=z(s1),sd=sd,h=h,c=c,k='c',a='#a84a28',j='x',x='enx7',d=11.5,dep=8))
from fill7 import fill,torres
FX=pos['FX7']+enx;_D=json.load(open('data7.json'));NV=fill(_D,FX);FX=FX+NV
out='//<C7\n// circuito 7 (pedido de Jader, 22 dez): Lajeado à noite, do centro ao Parque Histórico, por dentro do shopping\n'
for n,v in(('SV7',Q['SV']),('SIGNS7',SG),('LM27',LM),('PROPS7',Q['PR']),('FX7',FX)):out+='const %s=%s;\n'%(n,J(v))
out+="""const CIRC7={n:'LAJEADO BY NIGHT',sub:'Dick · Taquari · Faleiro · shopping · Lyall',file:'data7.json',km:'8,4 km · só largada e chegada · noite de lua cheia',laps:1,p2p:1,night:1,rio:1,vmul:[1.7,1.65,1.65],sk:2.4,dmax:1.2,draft:1,svd:45,party:1,
 vary:[[0,%d,VPQ,VPQT,.55],[%d,%d,VPQ,VPQT,.3]],xb:[],fx:FX7,flatX:[],zebra:[1240,3700,3770,4400,%d],veg:[],crowd:%s,stu:%s,sz:150,boxs:[420,1210,1900,2560,3320,3960,4680,5560,%d,%d,%d],res:2,tex:140,hill:0,fans:.35,hw2:1,cobble:[[%d,9999]],
 cut:['BRADESCO','CASAS BAHIA','DROGA RAIA','CHIQUINHO SORVETES','LOJAS COLOMBO','CONNECT'],logo:{'BANCO DO BRASIL':['#ffe600','#1f3f9a']},SV:SV7.concat(SV6.filter(q=>q[1]<540)),SPEC:SPEC6,SIGNS:SIGNS7.concat(SIGNS6.filter(q=>q[1]<540)),LM2:LM27,PROPS:PROPS7};
//C7>
"""%(z(6120),z(6420),z(8262),z(6470),J([[z(a),z(b)] for a,b in pos['C7']]),J([[z(a),z(b)] for a,b in pos['S7']]),z(6250),z(6940),z(7700),z(8110))
t=open(R+'game.js').read()
a,b=t.index('//<C7\n'),t.index('//C7>\n')+6;t=t[:a]+out+t[b:]
a,b=t.index('//<N7\n'),t.index('//N7>\n')+6;t=t[:a]+'//<N7\n'+open('night.js').read()+open('scenes.js').read()+'//N7>\n'+t[b:]
open(R+'game.js','w').write(t);
from pos import sd as SD
D=json.load(open('data7.json'));n0=len(D['b3'])
def vila(q):
    p=q[3];x=sum(p[::2])/(len(p)/2);y=sum(p[1::2])/(len(p)/2);s,d=SD(x,y);return s>FIN+2 and abs(d)<60
D['b3']=[q for q in D['b3'] if not vila(q)];print('b3',n0,len(D['b3']))
torres(D,json.load(open('blds.json')))
json.dump(D,open(R+'data7.json','w'),ensure_ascii=False,separators=(',',':'))
# música escolhida: índice em M7OP
M=int(sys.argv[1]) if len(sys.argv)>1 else 0
m=open('musica7.js').read();i=m.index('const M7OP=[');fs=m[:i];ops=m[i+13:m.rindex('];')]
op=re.split(r"\n(?= \{n:'NOITE)",'\n'+ops.strip('\n'))[1:];assert len(op)==3,len(op)
t=open(R+'game.js').read()
if '//<M7' not in t:t=t.replace('const MTRK=MTRS.map','//<M7\n//M7>\nconst MTRK=MTRS.map',1)
a,b=t.index('//<M7\n'),t.index('//M7>\n')+6
fn=['stDisco','stAven','stFunk'];t=t[:a]+'//<M7\n'+fs+'MTRS.push('+re.sub(r"'NOITE \d'","'NOITE'",op[M].rstrip().rstrip(','))+');\n//M7>\n'+t[b:];open(R+'game.js','w').write(t);print('ok',len(out),len(SG),len(LM))
