import json,math,numpy as np
S='/tmp/claude-0/-home-user/b8b739ef-9e87-5b03-a03d-32a9c742eca3/scratchpad'
d=json.load(open(S+'/c4/data4.json'));tk=d['tk'];N=len(tk);L=2*N
P=np.array([t[:2] for t in tk]);T=np.roll(P,-2,0)-np.roll(P,2,0);T/=np.linalg.norm(T,axis=1)[:,None]
# notas no sentido de ida: [s, lado, meia-largura, h, cor, estilo, toldo, semLoja]
Z=[[4700,-1,40,15,'#f2f0ea',2,'#3a3a3a',1],[4700,1,40,9,'#d9cbb0',3,'#0f8a3c'],
[4800,-1,40,8,'#a6a6a4',3,'#d42a2a'],[4800,1,45,2.6,'#2a5ab8',0,'#2a5ab8',1],
[4900,-1,45,7,'#f2f0ea',0,'#1e1e1e'],
[5000,1,45,10,'#d8d8d8',4,'#d42a2a'],
[5100,-1,45,9,'#b89a7a',3,'#1f8a7a'],[5100,1,45,8,'#f4f4f2',0,'#e8762a'],
[5200,-1,45,14,'#5a7a90',4,'#3a3a3a',1],[5200,1,45,8,'#2a2a2c',3,'#1f4fb8'],
[5300,-1,45,5,'#ece9e2',0,'#3a3a3a',1],[5300,1,45,8,'#6a8aa0',4,'#3a9a3a'],
[5400,-1,45,5,'#8a5a3a',3,'#f08a12'],[5400,1,45,12,'#e8dcc0',2,'#b8563a',1],
[5500,1,45,7,'#f4f2ee',2,'#d42a6a'],
[5600,-1,45,12,'#f2f2f0',2,'#3a3a3a',1],[5600,1,45,6,'#2a2a2c',3,'#c9a96a'],
[5700,-1,45,10,'#e6e6e4',2,'#3a3a3a',1],
[5800,-1,45,6,'#f2c230',0,'#b8563a'],
[5950,-1,45,10,'#7a8a96',4,'#3a3a3a'],[5950,1,45,4,'#f4f4f2',0,'#f4f4f2',1],
[6050,-1,45,18,'#e8dcc8',2,'#8a5a3a',1],
[6150,-1,45,12,'#6a8090',4,'#3a3a3a',1],
[6250,-1,45,12,'#f4f4f2',1,'#3a3a3a',1],
[6350,-1,45,5,'#f2d060',0,'#3a7a2a'],[6350,1,45,14,'#f4f4f2',2,'#c46a3a',1],
[6750,-1,50,16,'#f4f4f2',2,'#1f4fa8',1],[6850,1,40,14,'#c46a3a',2,'#f4f4f2',1],[6850,-1,40,16,'#f4f4f2',4,'#e8762a',1],
[1370,-1,45,7,'#f4f4f4',0,'#e8562a'],
[1470,-1,45,10,'#b8a890',7,'#3a3a3a',1],[1470,1,45,9,'#5a8a6a',4,'#3aa040'],
[1570,-1,45,10,'#a8a8a6',0,'#3a3a3a',1],
[5050,-1,30,10,'#dfe6ea',4,'#1f4fb8'],[5250,1,30,8,'#f2f0ea',0,'#3a3a3a'],[5450,1,30,7,'#f2f0ea',0,'#1f8a8a'],[5650,-1,30,10,'#c8ccd0',3,'#3a3f46'],
[6000,-1,40,18,'#d9cbb8',2,'#3a3a3a',1],[6400,-1,40,14,'#eeeeec',2,'#8a4528',1],[1420,-1,25,8,'#e8dcc0',4,'#1f8ab8'],
[1520,-1,30,4,'#e8735a',0,'#e8735a',1],[1620,-1,30,8,'#d8606a',3,'#1e1e1e'],[1970,-1,40,12,'#b8bcc0',4,'#3a3f46',1]]
G=[['INTELBRAS',4700,1,'#0f8a3c','#ffffff',3,1.1,35],['CBMY',4790,-1,'#b4b4b2','#d42a2a',3.4,1.4,35],
['CANTINA DIVINO SABOR',4890,-1,'#141414','#f2e6c8',3,1.1,35],['CABELEIREIROS',4910,-1,'#141414','#f2c230',3,1.1,35],['IPIRANGA',4905,1,'#ffd23f','#1f3f9a',4.6,1.3,45],
['NOVACASA',4990,1,'#1e1e1e','#ffffff',3.4,1.2,35],['TUBÉTIO',5010,1,'#dcdcdc','#d42a2a',3.8,1.4,35],
['SICREDI',5100,-1,'#1f8a7a','#ffffff',3.4,1.3,40],['BANRISUL',5100,1,'#1f4fb8','#ffffff',3.4,1.3,35],
['LAB. HERRMANN',5190,1,'#1f4fb8','#ffffff',3,1.1,35],['BARBEARIA',5212,1,'#2a2a2a','#f4f4f4',3,1.1,35],
['BENLEVE',5290,1,'#f4f4f4','#3a9a3a',3,1.1,35],['ANIMAL CENTER',5306,1,'#f4f4f4','#1f3f9a',3,1.2,35],['LEALLI',5318,1,'#b8306a','#ffffff',3,1,30],
['SENAI',5400,-1,'#f08a12','#ffffff',3.4,1.3,40],['QIZ',5500,1,'#d42a6a','#ffffff',3,1.4,35],['EMPÓRIO GOURMET',5600,1,'#2a2a2c','#e8d9a0',3.4,1.3,35],
['VIVA',5800,-1,'#ffffff','#d42a2a',3,1.2,35],['WEB',5940,-1,'#3a3a3a','#ffffff',3.4,1.1,35],['ELEVATO',5960,-1,'#e6e6e4','#3a3a3a',3.4,1.2,35],
['MÜLLER',5040,-1,'#ffffff','#2a8a4a',3,1.1,16],['CERTEL',5058,-1,'#1f4fb8','#ffffff',3,1.1,16],['FOTO VISÃO',5250,1,'#2a2a2a','#f4f4f4',3,1.1,16],['AGROPET PASQUALINI',5450,1,'#1f8a8a','#ffffff',3,1.1,16],['PETSHOP',5640,-1,'#3a3f46','#ffffff',3,1,16],['ARRUDA & MUNHOZ',5660,-1,'#f4f4f4','#1f3f6a',3.4,1.1,16],['SICOOB',1415,-1,'#1f8ab8','#ffffff',3,1.2,16],['DI BENTO',1428,-1,'#e8402a','#ffffff',3,1.1,16],['MEU ESCRITÓRIO',1625,-1,'#1e1e1e','#f4f4f4',3,1.2,16],['ASTER',1370,-1,'#f4f4f4','#1f4fb8',4,1.4,40],['PETROBRAS',1375,1,'#0f8a3c','#ffd23f',4.4,1.2,40],['SICREDI',1470,1,'#3aa040','#ffffff',5.6,1.6,45]]
# props por (s, lado, distância): [img, s, lado*dist, largura]
PR=[['utotem',5700,14,2.4],['uboard',6150,13,9],['ccult',6510,48,46],['sicr',6750,22,16],['ubld',6750,-40,26],['ubld',6380,40,22],['truss',1670,-30,30],['chimney',1525,-28,2.6],['utotem',6000,12,2.4],['utotem',6860,10,2.4]]
for s in list(range(4980,5050,14))+list(range(5470,5540,14))+list(range(6440,6500,12))+list(range(6600,6700,10))+list(range(6200,6300,12)):
  PR.append(['tree',s,-(13+(s*7)%9),4.6+(s%5)*.3])
for s in list(range(5780,5880,12))+list(range(6230,6310,12))+list(range(6600,6700,10))+list(range(1560,1620,10)):
  PR.append(['tree',s,(13+(s*5)%9),4.6+(s%4)*.35])
def maps(s):
  i=(s//2)%N;out=[(s,1)]
  for j in range(N):
    dd=abs(j-i);dd=min(dd,N-dd)
    if dd<60:continue
    if np.linalg.norm(P[j]-P[i])<28:
      dt=T[j]@T[i]
      if dt<-.7:out.append((j*2,-1))
      elif dt>.7:out.append((j*2,1))
  # reduz: um por grupo de passagem
  res=[];
  for sj,f in sorted(out):
    if res and abs(sj-res[-1][0])<40:
      a=P[(res[-1][0]//2)%N];b=P[(sj//2)%N]
      if np.linalg.norm(P[i]-b)<np.linalg.norm(P[i]-a):res[-1]=(sj,f)
      continue
    res.append((sj,f))
  return res
SV=[];SG=[];PP=[]
for z in Z:
  for sj,f in maps(z[0]):
    a=(sj-z[2])%L;b=(sj+z[2])%L
    if b<a:SV.append([a,L-1,z[1]*f]+z[3:]);SV.append([0,b,z[1]*f]+z[3:])
    else:SV.append([a,b,z[1]*f]+z[3:])
for g in G:
  g=g[:7]+[min(g[7],22 if g[0] in('IPIRANGA','PETROBRAS','SICREDI') else 16)]
  for sj,f in maps(g[1]):SG.append([g[0],sj,g[2]*f]+g[3:])
def pt(s,dd):
  i=(s//2)%N;t=T[i];n=np.array([-t[1],t[0]]);p=P[i]
  return p, t
# lado: no jogo d>0 = direita; direita em coords (x leste, y sul) com tangente t é (-t[1], t[0])
for p in PR:
  i=(p[1]//2)%N;t=T[i];n=np.array([-t[1],t[0]]);q=P[i]+n*p[2]
  PP.append([p[0],round(float(q[0]),1),round(float(q[1]),1),p[3],'xy'])
json.dump({'SV':SV,'SIGNS':SG,'PROPS':PP},open(S+'/c4/sv4.json','w'))
print(len(SV),len(SG),len(PP));print([m for m in [maps(4700),maps(5100),maps(6150),maps(1470)]])
