import json,math,hashlib,collections
import numpy as np
from shapely.geometry import Polygon,LineString,Point
from shapely.strtree import STRtree
lat0=-29.462;lon0=-51.965;mx=111320*math.cos(math.radians(lat0));my=110540
def M(lo,la):return ((lo-lon0)*mx,-(la-lat0)*my)
T=json.load(open('track4.json'))
def clean(T):
    ch=True
    while ch:
        ch=False;n=len(T);out=[]
        for i in range(n):
            a,b,c=T[i-1],T[i],T[(i+1)%n]
            v1=(b[0]-a[0],b[1]-a[1]);v2=(c[0]-b[0],c[1]-b[1]);l1=math.hypot(*v1);l2=math.hypot(*v2)
            if l1<1.5 or l2<0.01:ch=True;continue
            if (v1[0]*v2[0]+v1[1]*v2[1])/(l1*l2)<-0.5:ch=True;continue
            out.append(b)
        T=out
    return T
def resample(p,ds):
    o=[p[0]];acc=0;n=len(p)
    for i in range(n):
        a=p[i];b=p[(i+1)%n];seg=math.dist(a,b);t=0
        while acc+seg-t>=ds:
            t+=ds-acc;acc=0;f=t/seg;o.append((a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f))
        acc+=seg-t
    if math.dist(o[-1],o[0])<ds*.5:o.pop()
    return o
def smooth(p,w):
    a=np.array(p);o=np.zeros_like(a)
    for k in range(-w,w+1):o+=np.roll(a,-k,axis=0)
    return [tuple(x) for x in o/(2*w+1)]
def tangents(P):
    tg=np.roll(P,-1,0)-np.roll(P,1,0);tg/=np.linalg.norm(tg,axis=1)[:,None];return tg,np.stack([-tg[:,1],tg[:,0]],1)
T=clean(T)
# começa na frente da Fruki (o trecho A já começa lá)
p=resample(T,1);p=smooth(p,10);p=smooth(p,8);p=resample(p,2);P=np.array(p);N=len(P)
tg,nr=tangents(P)
# trechos de mão dupla na mesma rua (Pasqualini): desloca cada sentido para a sua direita
from scipy.spatial import cKDTree
kd=cKDTree(P);shared=np.zeros(N)
for i in range(N):
    for j in kd.query_ball_point(P[i],7):
        ds=min(abs(i-j),N-abs(i-j))*2
        if ds>80 and tg[i]@tg[j]<-.6:shared[i]=1;break
def avg(a,w):return np.mean(np.stack([np.roll(a,k) for k in range(-w,w+1)]),0)
def minf(a,w):return np.min(np.stack([np.roll(a,k) for k in range(-w,w+1)]),0)
def maxf(a,w):return np.max(np.stack([np.roll(a,k) for k in range(-w,w+1)]),0)
sw=avg(maxf(shared,6),8)
P=P+nr*(sw*3.7)[:,None]
p=[tuple(x) for x in P];p=resample(p+[],2);P=np.array(p);N=len(P);tg,nr=tangents(P)
# recalcula shared na nova amostragem
kd=cKDTree(P);shared=np.zeros(N)
for i in range(N):
    for j in kd.query_ball_point(P[i],10):
        ds=min(abs(i-j),N-abs(i-j))*2
        if ds>80 and tg[i]@tg[j]<-.6:shared[i]=1;break
shared=minf(maxf(shared,3),3)
line=LineString([tuple(x) for x in P]+[tuple(P[0])])
print('N',N,'L',N*2,'shared m',int(shared.sum()*2))
# classe da via em cada amostra
R=json.load(open('roads.json'));segs=[];info=[]
for r in R:
    q=[M(*c) for c in r['p']]
    for a,b in zip(q,q[1:]):segs.append(LineString([a,b]));info.append((r['c'],r['n'] or ''))
st=STRtree(segs)
cls=[]
for i in range(N):
    pt=Point(*P[i]);k=st.nearest(pt);cls.append(info[k])
isBR=np.array([c=='trunk' and 'Brizola' in n for c,n in cls]);isLink=np.array([(c in('trunk','secondary','primary') and not n) for c,n in cls])
isBR=minf(maxf(isBR.astype(float),4),4)>0;isLink=minf(maxf(isLink.astype(float),4),4)>0
# prédios
B=json.load(open('blds.json'))
hsh=lambda s:int(hashlib.md5(s.encode()).hexdigest()[:8],16)/2**32
blds=[];far=[]
Hk={'Edifício Lyall':None}
for b in B:
    q=[M(*c) for c in b['p']]
    try:G=Polygon(q).buffer(0)
    except:continue
    if G.area<20:continue
    dist=G.distance(line)
    if dist>120:
        if (b['h'] or 0)>45 or (b['n'] and 'Lyall' in b['n']):far.append((b['h'] or 0,b['n'] or '',G))
        continue
    r=hsh(str(q[0]));A=G.area
    mrr=G.minimum_rotated_rectangle;xs=list(mrr.exterior.coords);s1=math.dist(xs[0],xs[1]);s2=math.dist(xs[1],xs[2]);comp=min(s1,s2)/max(s1,s2,1e-6)
    if b['h']:h=b['h']
    elif b['f']:h=b['f']*3.1+1
    elif A<60:h=3.2+r*1.5
    elif A<160:h=[3.8,4.2,6.8,6.8,7.2][int(r*5)]
    elif A>2500:h=[8,9.5,11,7.5][int(r*4)]   # galpões
    elif A<900 and comp>.4:h=(3.1*(4+int(r*8))+1) if r<.3 else (3.1*(2+int(r*3))+1)
    else:h=3.1*(2+int(r*3))+1
    G=G.difference(line.buffer(9.0))
    for g in (G.geoms if hasattr(G,'geoms') else [G]):
        if g.geom_type=='Polygon' and g.area>12:
            blds.append((round(h,1),'',b['n'] or '',g.simplify(.4)))
print('b3',len(blds),'far',[(h,n) for h,n,g in far][:20])
tree=STRtree([b[3] for b in blds])
def ray(i,sd,maxd=22):
    o=P[i];d=nr[i]*sd;seg=LineString([tuple(o),tuple(o+d*maxd)]);best=maxd
    for k in tree.query(seg):
        x=blds[k][3].intersection(seg)
        if not x.is_empty:best=min(best,Point(o).distance(x))
    return best
# canteiro central: o outro sentido passa à esquerda, perto
kd=cKDTree(P);med=np.full(N,99.0)
for i in range(N):
    for j in kd.query_ball_point(P[i],34):
        ds=min(abs(i-j),N-abs(i-j))*2
        if ds>80 and tg[i]@tg[j]<-.8:
            v=P[j]-P[i];lat=v@nr[i]
            if lat<0 and abs(v@tg[i])<6:med[i]=min(med[i],-lat)
med=avg(minf(med,3),3)
print('median m',int((med<34).sum()*2))
bl=np.array([ray(i,-1) for i in range(N)]);br=np.array([ray(i,1) for i in range(N)])
hw=np.where(isBR,5.4,np.where(isLink,3.8,np.where(shared>0,3.4,5.0)))
hw=np.minimum(hw,np.clip(np.minimum(bl,br)-2.5,3.2,8));hw=avg(minf(hw,5),6)
wl=np.empty(N);wr=np.empty(N);tl=np.zeros(N,int);tr=np.zeros(N,int)
for i in range(N):
    for sd,b in((-1,bl[i]),(1,br[i])):
        if b<15.5:w=max(b-.35,hw[i]+1.2);t=0
        elif sd<0 and med[i]<34 and not isBR[i]:w=max(hw[i]+.4,med[i]/2-.2);t=4
        elif isBR[i] or isLink[i]:w=hw[i]+(1.1 if sd<0 else 2.4);t=3
        elif shared[i]>0 and sd<0:w=hw[i]+.5;t=3
        else:w=hw[i]+3.2;t=1
        if sd<0:wl[i]=w;tl[i]=t
        else:wr[i]=w;tr[i]=t
wl=minf(wl,1);wr=minf(wr,1)
print('hw',hw.min().round(1),hw.max().round(1),'types',np.bincount(tl),np.bincount(tr))
# pontos de referência
PL=json.load(open('places.json'))
want={'Univates':'UNIVATES','Praça da Lyall':'PRAÇA DA LYALL','Sicredi - Agência São Cristóvão':'SICREDI','Biblioteca Univates':'BIBLIOTECA UNIVATES','Faculdade De Medicina - Univates':'MEDICINA UNIVATES','FRUKI Guaraná':'FRUKI','Havan Lajeado':'HAVAN',"McDonald's":"McDONALD'S",'Galo Pneus Lajeado':'GALO PNEUS','Desco Super e Atacado':'DESCO','Posto Faleiro':'POSTO FALEIRO','Ponte do Rio Taquari':'PONTE DO RIO TAQUARI'}
lm=[];seen=set()
for n,la,lo,c in PL:
    if n in want and want[n] not in seen:
        x,y=M(lo,la);lm.append([want[n],round(x),round(y)]);seen.add(want[n])
x0=P[:,0].min()-170;x1=P[:,0].max()+170;y0=P[:,1].min()-170;y1=P[:,1].max()+170
inb=lambda q:x0<=q[0]<=x1 and y0<=q[1]<=y1
roads=[]
for r in R:
    q=[M(*c) for c in r['p']]
    if any(inb(v) for v in q):roads.append([r['c'],r['n'] or '',[round(v,1) for v2 in q for v in v2]])
# prédios planos (telhados ao longe) dentro da caixa
flat=[]
for b in B:
    q=[M(*c) for c in b['p']]
    if all(inb(v) for v in q):
        try:G=Polygon(q)
        except:continue
        if G.is_valid and G.distance(line)>120 and G.area>30:flat.append([b['h'] or 0,[round(v,1) for v2 in q for v in v2]])
# start: amostra mais perto da frente da Fruki
fx,fy=(-246,-200);i0=int(np.argmin(np.hypot(P[:,0]-fx,P[:,1]-fy)))
D={'lm':lm,'box':[round(x0),round(x1),round(y0),round(y1)],'roads':roads,'blds':flat,
   'tk':[[round(float(P[i,0]),2),round(float(P[i,1]),2),round(float(hw[i]),2),round(float(wl[i]),2),round(float(wr[i]),2),int(tl[i]),int(tr[i])] for i in range(N)],
   'b3':[[h,fc,n,[round(v,1) for c in list(g.exterior.coords)[:-1] for v in c]] for h,fc,n,g in blds],
   'far':[[h,n,[round(v,1) for c in list(g.exterior.coords)[:-1] for v in c]] for h,n,g in far if g.geom_type=='Polygon'],
   's0':i0*2,'water':json.load(open('water.json')),'sh':[int(x) for x in np.nonzero(shared)[0][::1]]}
json.dump(D,open('data4.json','w'),separators=(',',':'))
import os;print('size',os.path.getsize('data4.json'),'s0',i0*2,'lm',lm,'box',D['box'])
