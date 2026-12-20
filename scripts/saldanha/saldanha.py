# Circuito 1: a curva à esquerda depois da Bento passa a ser na Rua Saldanha Marinho (antes era na Fialho de Vargas).
# Troca as amostras 464..565 do data.json por um trecho novo: Bento até a Saldanha, Saldanha até a Júlio.
# Mantém o mesmo número de amostras (o trecho novo fica com ~2,03 m entre amostras), então nada depois de s 1132 muda de lugar.
import json,math,sys
import numpy as np
from shapely.geometry import Polygon,LineString,Point
from shapely.strtree import STRtree
fn=sys.argv[1];d=json.load(open(fn));tk=d['tk']
A,B=463,566
C1=(-9.4,-79.0);C2=(-97.1,-27.0)
p0=tk[A][:2];p1=tk[B][:2]
def fillet(pts,cut):
    out=[pts[0]]
    for i in range(1,len(pts)-1):
        a,b,c=map(np.array,pts[i-1:i+2]);u=(a-b)/np.linalg.norm(a-b);v=(c-b)/np.linalg.norm(c-b)
        q0=b+u*cut;q1=b+v*cut
        for t in np.linspace(0,1,17):out.append(tuple((1-t)**2*q0+2*(1-t)*t*b+t*t*q1))
    out.append(pts[-1]);return out
poly=fillet([tuple(p0),C1,C2,tuple(p1)],9.0)
line=LineString(poly);Ln=line.length;n=B-A
new=[line.interpolate(Ln*k/n) for k in range(1,n)]
print('comprimento novo',round(Ln,1),'antigo',(B-A)*2,'passo',round(Ln/n,3))
P=np.array([[q.x,q.y] for q in new])
full=np.array([t[:2] for t in tk[:A+1]]+P.tolist()+[t[:2] for t in tk[B:]])
# prédios: recorta a 5,6 m do eixo novo
axis=LineString([tuple(x) for x in full[A-4:B+5]]);cutter=axis.buffer(5.6)
nb=0
for k,b in enumerate(list(d['b3'])):
    q=b[3];G=Polygon(list(zip(q[::2],q[1::2])))
    if not G.is_valid:G=G.buffer(0)
    if not G.intersects(cutter):continue
    H=G.difference(cutter);parts=[g for g in getattr(H,'geoms',[H]) if g.geom_type=='Polygon' and g.area>8]
    parts.sort(key=lambda g:-g.area);nb+=1
    def flat(g):return [round(v,1) for c in list(g.exterior.coords)[:-1] for v in c]
    if parts:b[3]=flat(parts[0])
    else:b[3]=[-9999,-9999,-9998,-9999,-9998,-9998]
    for g in parts[1:]:d['b3'].append([b[0],b[1],b[2],flat(g)])
print('prédios recortados',nb)
polys=[];
for b in d['b3']:
    q=b[3]
    if q[0]<-9000:continue
    G=Polygon(list(zip(q[::2],q[1::2])))
    polys.append(G if G.is_valid else G.buffer(0))
tree=STRtree(polys)
rsegs=[]
for r in d['roads']:
    if r[0] in('path','footway','steps','cycleway','service'):continue
    q=r[2]
    for i in range(0,len(q)-3,2):rsegs.append(LineString([(q[i],q[i+1]),(q[i+2],q[i+3])]))
rtree=STRtree(rsegs)
XS=[(32.0,-8.5)]  # Fialho cruza a Bento
N=len(full)
def tang(i):a=full[(i-1)%N];b=full[(i+1)%N];t=b-a;return t/np.linalg.norm(t)
def ray(o,dv,maxd=22):
    seg=LineString([tuple(o),tuple(o+dv*maxd)]);best=maxd
    for k in tree.query(seg):
        x=polys[k].intersection(seg)
        if not x.is_empty:best=min(best,Point(o).distance(x))
    return best
def crosses(o,dv,maxd):
    seg=LineString([tuple(o+dv*2.5),tuple(o+dv*maxd)])
    return any(rsegs[k].intersects(seg) for k in rtree.query(seg))
rows=[]
for j in range(A+1,B):
    o=full[j];t=tang(j);nr=np.array([-t[1],t[0]])
    f=min(1,(j-A)/6,(B-j)/6);hw=tk[A][2]*(1-f)+4.2*f if j-A<6 else (tk[B][2]*(1-f)+4.2*f if B-j<6 else 4.2)
    row=[round(float(o[0]),2),round(float(o[1]),2),round(float(hw),2)]
    ws=[];ts=[]
    for sd in(-1,1):
        b=ray(o,nr*sd)
        if b<15.5:w=max(b-.35,hw+1.2);ty=0
        elif crosses(o,nr*sd,16) or min(math.dist(o,X) for X in XS)<11:w=hw+3.6;ty=2
        else:w=hw+3.2;ty=1
        ws.append(round(float(w),2));ts.append(ty)
    rows.append(row+ws+ts)
# suaviza a largura das paredes (mínimo de vizinhos)
for c in(3,4):
    v=[r[c] for r in rows];rows=[r[:c]+[min(v[max(0,i-1):i+2])]+r[c+1:] for i,r in enumerate(rows)]
d['tk']=tk[:A+1]+rows+tk[B:]
assert len(d['tk'])==len(tk)
# polilinha de referência
d['track']=[t for t in d['track'] if not (math.dist(t,(32.0,-8.5))<1 or math.dist(t,(-22.1,23.7))<1 or math.dist(t,(-46.6,38.3))<1 or math.dist(t,(-56.4,44.4))<1 or math.dist(t,(-77.0,8.3))<1)]
i=[k for k,t in enumerate(d['track']) if math.dist(t,(-97.1,-27.0))<1][0];d['track'][i:i]=[[32.0,-8.5],[-9.4,-79.0]]
for j in range(A+1,B,6):print(j*2,d['tk'][j])
# onde ficam as lojas no trecho novo
for k,b in enumerate(d['b3']):
    if b[2] in('Vovó Faz Bolo','Panvel','Caixa Econômica Federal'):
        q=b[3];G=Polygon(list(zip(q[::2],q[1::2])));c=G.centroid
        j=min(range(len(full)),key=lambda i:math.dist(full[i],(c.x,c.y)));t=tang(j);v=np.array([c.x,c.y])-full[j]
        print(b[2],'s',j*2,'lado',1 if v@np.array([-t[1],t[0]])>0 else -1)
json.dump(d,open(fn,'w'),separators=(',',':'),ensure_ascii=False)
