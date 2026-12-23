# -*- coding: utf-8 -*-
# gera data6.json: do centro (mesma largada do circuito 1) ao Jardim Botânico
# Circuito 5 (aberto: largada e chegada em lugares diferentes). Gera data6.json e pos6.json (metro do percurso -> metro do jogo)
import json,math,hashlib
import numpy as np
from shapely.geometry import Polygon,LineString,Point
from shapely.strtree import STRtree
from dem5 import elev
lat0=-29.462;lon0=-51.965;mx=111320*math.cos(math.radians(lat0));my=110540
M=lambda lo,la:((lo-lon0)*mx,-(la-lat0)*my)
T=[tuple(p) for p in json.load(open('track6b.json'))];R=json.load(open('roads.json'))
FINM=8872   # chegada (metro do percurso): fim da trilha, no fundo do Jardim Botânico; depois só a área de parada
C=list(T)
def res(p,ds):
    l=LineString(p);n=int(l.length/ds);return np.array([l.interpolate(i*ds).coords[0] for i in range(n+1)])
def smo(a,w):
    pa=np.concatenate([2*a[0]-a[w:0:-1],a,2*a[-1]-a[-2:-w-2:-1]]);k=np.ones(2*w+1)/(2*w+1);return np.stack([np.convolve(pa[:,j],k,'valid') for j in (0,1)],1)
P=res(C,1);Q=smo(smo(P,15),12);Z=smo(smo(P,9),7);k=np.clip((np.arange(len(P))-7800)/40,0,1)[:,None];P=Q*(1-k)+Z*k   # dentro do parque o traçado já vem suave
P=P[:9170];P=res(P,2);N=len(P)
tg=np.gradient(P,axis=0);tg/=np.linalg.norm(tg,axis=1)[:,None];nr=np.stack([-tg[:,1],tg[:,0]],1)
line=LineString(P);base=LineString(T)
def s2g(s):  # metro do percurso (Street View) -> metro do jogo
    q=base.interpolate(s);c=np.hypot(P[:,0]-q.x,P[:,1]-q.y)
    i=int(np.argmin(c));return i*2
S0=150;FIN=s2g(FINM)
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
    if gs>7560:h=3.6+r*1.2   # Jardim Botânico: só construções baixas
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
W=[(-99,530,6.5),(530,860,6.2),(860,1300,4.8),(1300,1400,4.8),(1400,1530,5.2),(1530,2530,5.6),(2530,3630,5.8),(3630,5240,5.6),(5240,6720,5.2),(6720,7215,5.2),(7215,7765,5.2),(7765,7900,4.7),(7900,9999,4.5)]
hw=np.empty(N)
for i in range(N):
    s=g2s[i]
    hw[i]=[w for a,b,w in W if a<=s<b][0]
def pad1(a,w,f):q=np.pad(a,w,mode='edge');return np.array([f(q[i:i+2*w+1]) for i in range(len(a))])
hw=np.minimum(hw,np.clip(np.minimum(bl,br)-2.2,3.4,8));hw=pad1(pad1(hw,4,np.min),5,np.mean)
# laterais abertas (mato, lavoura, gramado, canteiro central): sem muro
OPEN={-1:[(1355,1392),(3790,3850),(4180,4250),(4680,4850),(5080,5135),(5285,5400),(5620,5720),(6030,6290),(6440,6500),(6735,7218),(7325,7480),(7610,7700),(7765,9999)],
       1:[(1300,1385),(3495,3560),(4110,4215),(4240,4590),(5215,5290),(5305,5385),(5620,5700),(5800,5965),(5990,6050),(6070,6200),(6340,6420),(6700,7218),(7320,7400),(7490,7770),(7770,9999)]}
wl=np.empty(N);wr=np.empty(N);tl=np.zeros(N,int);tr=np.zeros(N,int)
for i in range(N):
    s=g2s[i]
    for sd,b in((-1,bl[i]),(1,br[i])):
        if False:pass
        elif any(a<=s<e for a,e in OPEN[sd]):w=hw[i]+2.6;t=4
        elif b<14:w=max(b-.35,hw[i]+1.2);t=0
        else:w=hw[i]+2.9;t=1
        w=min(w,b-.2) if b-.2>hw[i]+.5 else w
        if sd<0:wl[i]=w;tl[i]=t
        else:wr[i]=w;tr[i]=t
wl=pad1(wl,1,np.min);wr=pad1(wr,1,np.min)
for c0 in (8078,8239):   # pontezinhas de madeira: guarda-corpo na beira do tabuleiro
    for i in range(N):
        if abs(g2s[i]-c0)<=8:wl[i]=wr[i]=hw[i]+.7
# trechos que já existem no jogo: mesma largura e mesmas laterais dos circuitos 1 e 3
from scipy.spatial import cKDTree
for n,rg in(('data.json',((0,470),(2205,2505))),('data3.json',((545,835),))):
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
# cruzamento da Júlio com a Júlio May: a pista passa duas vezes pelo mesmo ponto, então a altura tem de ser a mesma
_c=[(math.dist(P[i],P[j]),i,j) for i in range(420,560) for j in range(680,840)];_d,_i,_j=min(_c);_e=(ev[_j]-ev[_i])/2;_x=np.arange(N)*2.0
bump_=lambda c,w:np.where(abs(_x-c)<w,.5+.5*np.cos(np.pi*(_x-c)/w),0)
print('cruzamento em',_i*2,_j*2,'diferença de altura',round(2*_e,2));ev=ev+_e*bump_(_i*2,130)-_e*bump_(_j*2,130);ev-=ev.min();sl=np.gradient(ev)/2
XC=[_i*2,_j*2]
hump=[];hp=np.zeros(N)
print('relevo (m do percurso, altura, rampa %)',[(s,round(float(ev[at(s)//2])),round(float(sl[at(s)//2]*100))) for s in range(0,9150,100)])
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
RIA=[[(-3047,-772),(-3043,-765),(-3038,-761),(-3028,-755),(-3019,-751),(-3000,-747),(-2987,-739),(-2981,-728),(-2980,-723),(-2981,-716),(-2987,-706),(-2989,-702),(-2994,-695),(-3000,-682),(-3000,-676),(-2996,-664),(-2995,-658),(-2990,-650),(-2991,-639),(-2994,-625),(-2988,-616),(-2980,-610),(-2972,-605),(-2964,-598),(-2955,-593),(-2946,-588),(-2922,-571)],
 [(-2961,-475),(-2987,-473),(-2999,-473),(-3014,-478),(-3034,-477),(-3049,-481),(-3065,-477),(-3080,-472),(-3090,-468),(-3104,-459),(-3116,-448),(-3145,-429),(-3155,-418),(-3170,-412),(-3191,-412),(-3206,-406),(-3218,-395),(-3223,-380),(-3223,-364),(-3239,-336),(-3254,-328)],[(-3199,-364),(-3204,-367),(-3216,-373),(-3223,-374)],
 [(-3017,-1019),(-3022,-991),(-3041,-977),(-3044,-970),(-3033,-967),(-3026,-956),(-3025,-933),(-3027,-904),(-3031,-884),(-3036,-861),(-3048,-832),(-3051,-810),(-3050,-784),(-3047,-772)],
 # poço e queda da Cascata do Jardim (alfinete do Google Maps)
 [(-3052,-586),(-3040,-583),(-3033,-576),(-3030,-566),(-3026,-552)]]
PONTE=[(g2_,s2g(g2_)) for g2_ in (8078,8239)]
liv=LineString(P).buffer(6.4);vao=unary_union([LineString(P[(b-14)//2:(b+16)//2]).buffer(9) for a,b in PONTE])
for q in RIA:
    g=LineString(q).buffer(2.3).difference(liv.difference(vao)).simplify(.3)
    for h in (g.geoms if hasattr(g,'geoms') else [g]):
        if h.geom_type=='Polygon' and h.area>25:wat.append([round(v,1) for c in h.exterior.coords for v in c])
# nomes que o mapa não traz (só para a placa de rua do placar)
for a,b,nm in((6745,7205,'RS-130'),(7785,9180,'Jardim Botânico')):roads.append(['footway',nm,[round(float(v),1) for i in range(0,N,5) if a<=g2s[i]<=b for v in P[i]]])
# RS-130 em cima da passagem inferior
br=[LineString([M(*c) for c in r['p']]) for r in R if r['c']=='trunk' and len(r['p'])>1];brl=[]
for l in br:
    if l.distance(Point(-2427,-188))<5 and l.length>100:brl.append([round(v,1) for c in l.coords for v in c])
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
D={'lm':[],'box':[round(x0),round(x1),round(y0),round(y1)],'roads':roads,'blds':flat,
 'tk':[[round(float(P[i,0]),2),round(float(P[i,1]),2),round(float(hw[i]),2),round(float(wl[i]),2),round(float(wr[i]),2),int(tl[i]),int(tr[i])] for i in range(N)],
 'b3':[[h,f,n,[round(v,1) for c in list(g.exterior.coords)[:-1] for v in c]] for h,f,n,g in blds],
 'far':[[h,n,[round(v,1) for c in list(g.exterior.coords)[:-1] for v in c]] for h,n,g in far if g.geom_type=='Polygon'],
 's0':S0,'fin':FIN,'water':wat,'br':brl,'bx':bx,'elv':[round(float(v),2) for v in ev-hp]}
json.dump(D,open('data6.json','w'),separators=(',',':'))
json.dump({'X':XC,'S0':S0,'FIN':FIN,'hump':hump,'map':[at(s) for s in range(0,9160,2)]},open('pos6.json','w'))
import os;print(os.path.getsize('data6.json'),D['box'],hump,'br',[len(b)//2 for b in brl])
K=np.abs(np.gradient(np.unwrap(np.arctan2(tg[:,1],tg[:,0]))))/2;print('raio min',[(int(i*2),round(1/K[i])) for i in range(5,N-5) if K[i]>1/22 and K[i]==K[i-5:i+6].max()])
print('seções b3 dentro',max(ev))
