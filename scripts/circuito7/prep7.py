# -*- coding: utf-8 -*-
# gera data7.json: do centro (mesma largada do circuito 1) ao Jardim Botânico
# Circuito 5 (aberto: largada e chegada em lugares diferentes). Gera data7.json e pos7.json (metro do percurso -> metro do jogo)
import json,math,hashlib
import numpy as np
from shapely.geometry import Polygon,LineString,Point
from shapely.strtree import STRtree
from dem5 import elev
lat0=-29.462;lon0=-51.965;mx=111320*math.cos(math.radians(lat0));my=110540
M=lambda lo,la:((lo-lon0)*mx,-(la-lat0)*my)
T=[tuple(p) for p in json.load(open('track7n.json'))];R=json.load(open('roads.json'))
FINM=0   # chegada (metro do percurso): fim da trilha, no fundo do Jardim Botânico; depois só a área de parada
C=list(T)
def res(p,ds):
    l=LineString(p);n=int(l.length/ds);return np.array([l.interpolate(i*ds).coords[0] for i in range(n+1)])
def smo(a,w):
    pa=np.concatenate([2*a[0]-a[w:0:-1],a,2*a[-1]-a[-2:-w-2:-1]]);k=np.ones(2*w+1)/(2*w+1);return np.stack([np.convolve(pa[:,j],k,'valid') for j in (0,1)],1)
P=res(C,1);P=smo(smo(P,11),9);P=res(P,2);N=len(P)
tg=np.gradient(P,axis=0);tg/=np.linalg.norm(tg,axis=1)[:,None];nr=np.stack([-tg[:,1],tg[:,0]],1)
line=LineString(P);base=LineString(T)
def s2g(s):  # metro do percurso (Street View) -> metro do jogo
    q=base.interpolate(s);c=np.hypot(P[:,0]-q.x,P[:,1]-q.y)
    i=int(np.argmin(c));return i*2
S0=150;FIN=int(np.argmin(np.hypot(P[:,0]-1139,P[:,1]+696)))*2
g2s=np.array([base.project(Point(*p)) for p in P])
print('N',N,'L',N*2,'largada',S0,'chegada',FIN)
segs=[];info=[]
for r in R:
    q=[M(*c) for c in r['p']]
    for a,b in zip(q,q[1:]):segs.append(LineString([a,b]));info.append((r['c'],r['n'] or ''))
st=STRtree(segs)
hsh=lambda s:int(hashlib.md5(s.encode()).hexdigest()[:8],16)/2**32
REPO='/home/user/lajeado-game-kart/'
OLD=[(b[0],b[1],Polygon(np.array(b[3]).reshape(-1,2)).buffer(0),k==0 and i==216) for k,n in enumerate(('data.json','data3.json')) for i,b in enumerate(json.load(open(REPO+n))['b3'])]
otree=STRtree([o[2] for o in OLD])
def old(G):   # altura e estilo que o prédio já tem nos circuitos 1 e 3
    c=G.representative_point();k=sorted(int(i) for i in otree.query(c) if OLD[int(i)][2].contains(c));return OLD[k[0]] if k else None
B=json.load(open('blds.json'));blds=[];far=[];flat=[]
x0=P[:,0].min()-170;x1=P[:,0].max()+170;y0=P[:,1].min()-170;y1=P[:,1].max()+170
for b in B:
    q=[M(*c) for c in b['p']]
    try:G=Polygon(q).buffer(0)
    except Exception:continue
    if G.area<20:continue
    dist=G.distance(line)
    if G.contains(Point(-380,-1390)):MALL=[list(map(float,c)) for c in G.exterior.coords];continue
    if G.contains(Point(-100,-1625)) or G.distance(Point(-109,-1620))<4:LY=[list(map(float,c)) for c in G.exterior.coords];print('LY',G.area);continue
    if dist>110:
        if (b['h'] or 0)>45 or (b['n'] and 'Lyall' in b['n']):far.append((b['h'] or 160,b['n'] or '',G))
        if G.area>30 and dist<175:flat.append([0,[round(v,1) for v2 in q for v in v2]])
        continue
    r=hsh(str(q[0]));A=G.area;gs=g2s[int(np.argmin(np.hypot(P[:,0]-G.centroid.x,P[:,1]-G.centroid.y)))]
    mr=list(G.minimum_rotated_rectangle.exterior.coords);a1=math.dist(mr[0],mr[1]);a2=math.dist(mr[1],mr[2]);comp=min(a1,a2)/max(a1,a2,1e-6)
    if b['h']:h=b['h']
    elif b['f']:h=b['f']*3.1+1
    elif A<60:h=3.2+r*1.2
    elif A>2200:h=[8,9.5,11,7.5][int(r*4)]
    elif gs<2500 and 200<A<1100 and comp>.35:h=3.1*(3+int(r*6))+1     # centro: muitos prédios
    elif gs<4400 and 300<A<900 and comp>.45 and r<.35:h=3.1*(4+int(r*12))+1
    elif A<320:h=[3.9,4.2,4.6,6.8,7.2][int(r*5)]
    else:h=[5,6.5,7,8][int(r*4)]
    o=old(G)
    if o:
        h=o[0]
        if o[3]:continue
    if 1<0:h=3.6+r*1.2   # Jardim Botânico: só construções baixas
    G=G.difference(line.buffer(6.9))
    for g in (G.geoms if hasattr(G,'geoms') else [G]):
        if g.geom_type=='Polygon' and g.area>12:blds.append((round(h,1),o[1] if o else '',b['n'] or '',g.simplify(.4)))
print('b3',len(blds),'far',[(h,n) for h,n,g in far][:12],'flat',len(flat))
tree=STRtree([b[3] for b in blds])
def ray(i,sd,maxd=22):
    o=P[i];d=nr[i]*sd;seg=LineString([tuple(o),tuple(o+d*maxd)]);best=maxd
    for k in tree.query(seg):
        x=blds[k][3].intersection(seg)
        if not x.is_empty:best=min(best,Point(o).distance(x))
    return best
bl=np.array([ray(i,-1) for i in range(N)]);br=np.array([ray(i,1) for i in range(N)])
# largura por trecho (metro do percurso), medida pelo Street View: avenida, rua, avenida dupla, ponte de uma faixa só
W=[(-99,600,6.5),(600,1150,5.2),(1150,2100,5.8),(2100,3300,6.2),(3300,3850,5.8),(3850,4800,5.6),(4800,6000,6.4),(6000,6450,6),(6450,6700,5.6),(6700,9999,5.6)]
hw=np.empty(N)
for i in range(N):
    s=g2s[i]
    hw[i]=[w for a,b,w in W if a<=s<b][0]
def pad1(a,w,f):q=np.pad(a,w,mode='edge');return np.array([f(q[i:i+2*w+1]) for i in range(len(a))])
hw=np.minimum(hw,np.clip(np.minimum(bl,br)-2.2,3.4,8));hw=pad1(pad1(hw,4,np.min),5,np.mean)
# laterais abertas (mato, lavoura, gramado, canteiro central): sem muro
PK=lambda q:any(math.dist(q,c)<r for c,r in(((-420,360),150),((-430,480),120),((560,840),110),((480,760),90)))
OPEN={-1:[],1:[]}
wl=np.empty(N);wr=np.empty(N);tl=np.zeros(N,int);tr=np.zeros(N,int)
for i in range(N):
    s=g2s[i]
    for sd,b in((-1,bl[i]),(1,br[i])):
        q=P[i]+nr[i]*sd*30
        if b>=22 and (PK(q) or (q[1]>880 and s<4000)):w=hw[i]+3.2;t=4
        elif any(a<=s<e for a,e in OPEN[sd]):w=hw[i]+2.6;t=4
        elif b<14:w=max(b-.35,hw[i]+1.2);t=0
        else:w=hw[i]+2.9;t=1
        w=min(w,b-.2) if b-.2>hw[i]+.5 else w
        if sd<0:wl[i]=w;tl[i]=t
        else:wr[i]=w;tr[i]=t
wl=pad1(wl,1,np.min);wr=pad1(wr,1,np.min)
# trechos que já existem no jogo: mesma largura e mesmas laterais dos circuitos 1 e 3
from scipy.spatial import cKDTree
for n,rg in(('data.json',((0,470),(4100,4750))),('data3.json',((4600,5000),))):
    tk=json.load(open(REPO+n))['tk'];Pp=np.array([t[:2] for t in tk]);d,j=cKDTree(Pp).query(P);cnt=0
    for i in range(N):
        if any(a<=g2s[i]<=b for a,b in rg) and i*2>4 and d[i]<3:
            t=tk[j[i]];cnt+=1
            if t[5]<2:hw[i]=t[2];wl[i]=t[3];tl[i]=t[5]
            if t[6]<2:hw[i]=t[2];wr[i]=t[4];tr[i]=t[6]
    print(n,'amostras aproveitadas',cnt)
# corredor do parque: gramado e árvores
print('hw',hw.min().round(1),hw.max().round(1),np.bincount(tl),np.bincount(tr))
# relevo real: tiles de elevação, sem o ruído de árvores e telhados
e=np.array([elev(*p) for p in P])
from scipy.ndimage import gaussian_filter1d,median_filter
em=median_filter(e,25,mode='nearest')
lo=gaussian_filter1d(em,22,mode='nearest');hi=gaussian_filter1d(em,13,mode='nearest')   # 44 m e, na Alberto Müller, 26 m
k=np.clip((g2s-5200)/80,0,1);es=lo*(1-k)+hi*k
# viaduto e ponte: o tabuleiro liga as duas pontas em linha reta (o modelo mede o fundo do vale)
es=gaussian_filter1d(es,9,mode='nearest')
G=1.35;sl=np.clip(np.gradient(es)/2*G,-.105,.105);sl=gaussian_filter1d(sl,5,mode='nearest');ev=np.concatenate([[0],np.cumsum((sl[1:]+sl[:-1])/2*2)])

def at(s):return s2g(s)
XC=[]

hump=[];hp=np.zeros(N)
print('relevo (m do percurso, altura, rampa %)',[(s,round(float(ev[at(s)//2])),round(float(sl[at(s)//2]*100))) for s in range(0,8300,200)])
inb=lambda q:x0<=q[0]<=x1 and y0<=q[1]<=y1
roads=[]
for r in R:
    q=[M(*c) for c in r['p']]
    if r['c'] in('footway','path','steps','cycleway','track','service','pedestrian'):continue
    if LineString(q).distance(line)<330 if len(q)>1 else False:roads.append([r['c'],r['n'] or '',[round(v,1) for v2 in q for v in v2]])
wat=[]
for w in json.load(open('water.json')):
    g=Polygon([M(*c) for c in w['p']]).buffer(0)
    if g.distance(line)<700:
        g=g.intersection(Polygon([(x0-300,y0-300),(x1+300,y0-300),(x1+300,y1+300),(x0-300,y1+300)])).simplify(1.5)
        for q in (g.geoms if hasattr(g,'geoms') else [g]):wat.append([round(v,1) for c in q.exterior.coords for v in c])
# riacho do parque (base de águas do Overture): faixa de 4,5 m; onde encosta na pista e não há ponte, sai
from shapely.ops import unary_union
# nomes que o mapa não traz (só para a placa de rua do placar)

# RS-130 em cima da passagem inferior
br=[LineString([M(*c) for c in r['p']]) for r in R if r['c']=='trunk' and len(r['p'])>1];brl=[]
for l in br:
    if 0:brl.append([round(v,1) for c in l.coords for v in c])
# prédios feitos à mão do Circuito do Centro que cabem ao lado deste trajeto
SRC=json.load(open('src.json'));bx=[]
for i,b in enumerate(SRC['B']):
    q=b['q'];sh=lambda dx,dy:[v+(dx if k%2==0 else dy) for k,v in enumerate(q)]
    if i==0:q=sh(0,-21)
    if i in(1,2,3):q=sh(0,11)
    G=Polygon(np.array(q).reshape(-1,2));dd=G.distance(line)if G.area>0 else 9
    if 30<=i<=52 and dd<26:continue
    if i>3 and dd<(4.5 if 's0' in b and b['s0']<310 else 9):continue
    b=dict(b,q=[round(v,2) for v in q])
    if 's0' in b and b['s0']>400:b['s0']=b['s1']=-99
    bx.append(b)
    if i<4:print('fim da Júlio',i,round(dd,1))
print('caixas do centro',len(bx),'de',len(SRC['B']))
_f=lambda x,y,lo,hi:lo//2+int(np.argmin(np.hypot(P[lo//2:hi//2,0]-x,P[lo//2:hi//2,1]-y)))
A_=_f(-291,-1333,5700,6300);B_=_f(-457,-1443,5700,6400);print('shopping s',A_*2,B_*2)
_e=ev[A_:B_].mean();_i=np.arange(N);_k=np.clip(np.minimum((_i-A_+42)/40,(B_+40-_i)/40),0,1);_k=_k*_k*(3-2*_k);ev=ev*(1-_k)+_e*_k
hw[A_-4:B_+4]=7;wl[A_-4:B_+4]=wr[A_-4:B_+4]=9.6;tl[A_-4:B_+4]=tr[A_-4:B_+4]=1
for i in range(FIN//2+18,N):hw[i]=4.6;wl[i]=wr[i]=7.4;tl[i]=tr[i]=4
MS=[A_*2,B_*2]
D={'mall':MS,'lm':[],'box':[round(x0),round(x1),round(y0),round(y1)],'roads':roads,'blds':flat,
 'tk':[[round(float(P[i,0]),2),round(float(P[i,1]),2),round(float(hw[i]),2),round(float(wl[i]),2),round(float(wr[i]),2),int(tl[i]),int(tr[i])] for i in range(N)],
 'b3':[[h,f,n,[round(v,1) for c in list(g.exterior.coords)[:-1] for v in c]] for h,f,n,g in blds],
 'far':[[h,n,[round(v,1) for c in list(g.exterior.coords)[:-1] for v in c]] for h,n,g in far if g.geom_type=='Polygon'],
 's0':S0,'fin':FIN,'water':wat,'br':brl,'bx':bx,'elv':[round(float(v),2) for v in ev-hp]}
json.dump(D,open('data7.json','w'),separators=(',',':'))
json.dump({'X':XC,'S0':S0,'FIN':FIN,'hump':hump,'map':[at(s) for s in range(0,8400,2)]},open('pos7.json','w'))
import os;print(os.path.getsize('data7.json'),D['box'],hump,'br',[len(b)//2 for b in brl])
K=np.abs(np.gradient(np.unwrap(np.arctan2(tg[:,1],tg[:,0]))))/2;print('raio min',[(int(i*2),round(1/K[i])) for i in range(5,N-5) if K[i]>1/22 and K[i]==K[i-5:i+6].max()])
print('seções b3 dentro',max(ev))

json.dump({'MALL':MALL},open('mall.json','w'));np.save('P7.npy',P);np.save('nr7.npy',nr)
