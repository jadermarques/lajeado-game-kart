import json,math,numpy as np
S='/tmp/claude-0/-home-user/b8b739ef-9e87-5b03-a03d-32a9c742eca3/scratchpad'
SV=[[100,200,1,42,'#2a5aa8',23,'#f4f6f8',1],
[205,228,1,5,'#d63a7a',0,'#d63a7a'],[228,240,1,48,'#f2f2f0',2,'#9aa0a6',1],[240,272,1,21,'#f4f4f2',25,'#3aa04a',1],
[272,286,1,9,'#f4f4f2',0,'#1f3f9a'],[286,300,1,10,'#f4f4f2',0,'#3a3a3a'],[300,370,1,46,'#2d5fa8',23,'#d9c9a8'],
[430,446,1,30,'#3f7f8f',23,'#cfd8dc',1],[446,480,1,15,'#eeeeea',2,'#ffd23f'],
[240,262,-1,12,'#e6dccb',0,'#8a6a3a'],[262,284,-1,12,'#d8d2c4',0,'#3a7a4a'],[284,300,-1,10,'#1f2a4a',3,'#1f2a4a']]
G=[['ZEISS',188,1,'#1f3f9a','#ffffff',2.9,1,20],['SORVEBOM',214,1,'#d63a7a','#ffffff',3.2,1.3,20],['UNIMED',256,1,'#3aa04a','#ffffff',18.2,2.2,20],
['PERSONALLIS',290,1,'#f4f4f4','#3a3a3a',3,1.1,16],['SAPATO.COM',297,1,'#1e1e1e','#ffffff',3,1,16],['STAR MODAS',308,1,'#e8e4dc','#c8202a',3.1,1.2,20],
['O PASTELÃO',266,-1,'#3a7a4a','#ffffff',2.9,1.2,16],['CAMISARIA',292,-1,'#1f2a4a','#ffffff',3,1.3,16]]
PR=[['umtotem',244,8.6,1.7]]
json.dump({'SV':SV,'SIGNS':G,'PROPS':PR},open(S+'/bj/bj1.json','w'),ensure_ascii=False)
# mapeia para o circuito 3 (mesmo sentido descendo a Benjamin)
T1=json.load(open(S+'/v5/data.json'))['tk'];T3=json.load(open(S+'/v5/data3.json'))['tk']
P3=np.array([t[:2] for t in T3]);N3=len(P3)
def m3(s):
  i=int(s//2)%len(T1);a=np.array(T1[i][:2]);b=np.array(T1[(i+2)%len(T1)][:2]);t=(b-a)/np.linalg.norm(b-a)
  d=np.linalg.norm(P3-a,axis=1)
  for j in np.argsort(d)[:30]:
    if d[j]>9:break
    u=P3[(j+2)%N3]-P3[j];u/=np.linalg.norm(u)
    if u@t>.7:return int(j*2)
  return None
SV3=[];G3=[];PR3=[]
for z in SV:
  a=m3(z[0]);b=m3(z[1])
  if a is not None and b is not None and 0<b-a<(z[1]-z[0])*1.5+10:SV3.append([a,b]+z[2:])
for g in G:
  a=m3(g[1])
  if a is not None:G3.append([g[0],a]+g[2:])
for p in PR:
  a=m3(p[1])
  if a is not None:PR3.append([p[0],a]+p[2:])
json.dump({'SV':SV3,'SIGNS':G3,'PROPS':PR3},open(S+'/bj/bj3.json','w'),ensure_ascii=False)
print(len(SV3),len(G3),PR3)
