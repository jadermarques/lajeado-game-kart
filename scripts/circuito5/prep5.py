# Circuito 5 (aberto: largada e chegada em lugares diferentes). Gera data5.json e pos5.json (metro do percurso -> metro do jogo)
import json,math,hashlib
import numpy as np
from shapely.geometry import Polygon,LineString,Point
from shapely.strtree import STRtree
from dem5 import elev
lat0=-29.462;lon0=-51.965;mx=111320*math.cos(math.radians(lat0));my=110540
M=lambda lo,la:((lo-lon0)*mx,-(la-lat0)*my)
T=[tuple(p) for p in json.load(open('track5.json'))];R=json.load(open('roads.json'))
def ext(p,name,d):
    # segue a rua por d metros a partir da ponta p, para o lado de fora do percurso
    ls=[LineString([M(*c) for c in r['p']]) for r in R if (r['n'] or '')==name];base=LineString(T);out=[];cur=p;got=0;prev=T[1] if p==T[0] else T[-2]
    dirv=np.array(cur)-np.array(prev);dirv=dirv/np.linalg.norm(dirv)
    while got<d:
        q=np.array(cur)+dirv*5;c=min(ls,key=lambda l:l.distance(Point(q)));z=c.interpolate(c.project(Point(q)))
        nq=np.array([z.x,z.y]) if c.distance(Point(q))<4 else q
        v=nq-np.array(cur);
        if np.linalg.norm(v)<2:nq=q;v=dirv*5
        dirv=v/np.linalg.norm(v);cur=tuple(nq);got+=np.linalg.norm(v);out.append(cur)
    return out
pad=ext(T[0],'Avenida ACVAT',100)[::-1];run=ext(T[-1],'Avenida Senador Alberto Pasqualini',290)
C=pad+T+run
def res(p,ds):
    l=LineString(p);n=int(l.length/ds);return np.array([l.interpolate(i*ds).coords[0] for i in range(n+1)])
def smo(a,w):
    pa=np.concatenate([2*a[0]-a[w:0:-1],a,2*a[-1]-a[-2:-w-2:-1]]);k=np.ones(2*w+1)/(2*w+1);return np.stack([np.convolve(pa[:,j],k,'valid') for j in (0,1)],1)
P=res(C,1);P=smo(smo(P,14),11);P=res(P,2);N=len(P)
tg=np.gradient(P,axis=0);tg/=np.linalg.norm(tg,axis=1)[:,None];nr=np.stack([-tg[:,1],tg[:,0]],1)
line=LineString(P);base=LineString(T)
def s2g(s):  # metro do percurso (Street View) -> metro do jogo
    q=base.interpolate(s);c=np.hypot(P[:,0]-q.x,P[:,1]-q.y)
    i=int(np.argmin(c));return i*2
S0=s2g(0);FIN=s2g(base.length)
g2s=np.array([base.project(Point(*p)) for p in P])
print('N',N,'L',N*2,'largada',S0,'chegada',FIN)
segs=[];info=[]
for r in R:
    q=[M(*c) for c in r['p']]
    for a,b in zip(q,q[1:]):segs.append(LineString([a,b]));info.append((r['c'],r['n'] or ''))
st=STRtree(segs)
hsh=lambda s:int(hashlib.md5(s.encode()).hexdigest()[:8],16)/2**32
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
    elif gs<1500 and 200<A<1100 and comp>.35:h=3.1*(4+int(r*7))+1     # Moinhos e Americano: muitos prédios
    elif A<320:h=[3.9,4.2,4.6,6.8,7.2][int(r*5)]
    else:h=[5,6.5,7,8][int(r*4)]
    G=G.difference(line.buffer(7.6))
    for g in (G.geoms if hasattr(G,'geoms') else [G]):
        if g.geom_type=='Polygon' and g.area>12:blds.append((round(h,1),'',b['n'] or '',g.simplify(.4)))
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
W=[(-99,170,6.4),(170,470,4.8),(470,1490,4.7),(1490,2215,5.2),(2215,2370,5.4),(2370,3500,5.6),(3500,3600,5.2),(3600,3925,5.4),(3925,4935,4.8),(4935,7085,5.2),(7085,7112,4.6),(7112,7230,3.7),(7230,7250,4.6),(7250,9999,5.0)]
hw=np.empty(N)
for i in range(N):
    s=g2s[i]
    if i*2<S0:s=-50
    if i*2>FIN:s=9000
    hw[i]=[w for a,b,w in W if a<=s<b][0]
def pad1(a,w,f):q=np.pad(a,w,mode='edge');return np.array([f(q[i:i+2*w+1]) for i in range(len(a))])
hw=np.minimum(hw,np.clip(np.minimum(bl,br)-2.2,3.4,8));hw=pad1(pad1(hw,4,np.min),5,np.mean)
# laterais abertas (mato, lavoura, gramado, canteiro central): sem muro
OPEN={-1:[(480,640),(1040,1100),(1840,1990),(2215,3925),(4405,4460),(4540,4610),(4710,4790),(5450,5560),(5780,5880),(6540,7117),(7226,7560)],
       1:[(620,680),(1745,2000),(2040,2215),(2300,2640),(2700,2860),(3340,3560),(3650,3740),(5110,5230),(5660,5790),(6420,7117),(7226,7540)]}
wl=np.empty(N);wr=np.empty(N);tl=np.zeros(N,int);tr=np.zeros(N,int)
for i in range(N):
    s=g2s[i]
    for sd,b in((-1,bl[i]),(1,br[i])):
        if 7114<=s<=7229:w=hw[i]+.45;t=5
        elif 1850<=s<=1951:w=hw[i]+1.3;t=5
        elif any(a<=s<e for a,e in OPEN[sd]):w=hw[i]+2.6;t=4
        elif b<14:w=max(b-.35,hw[i]+1.2);t=0
        else:w=hw[i]+2.9;t=1
        w=min(w,b-.2) if b-.2>hw[i]+.5 else w
        if sd<0:wl[i]=w;tl[i]=t
        else:wr[i]=w;tr[i]=t
wl=pad1(wl,1,np.min);wr=pad1(wr,1,np.min)
print('hw',hw.min().round(1),hw.max().round(1),np.bincount(tl),np.bincount(tr))
# relevo real: tiles de elevação, sem o ruído de árvores e telhados
e=np.array([elev(*p) for p in P])
from scipy.ndimage import gaussian_filter1d,median_filter
em=median_filter(e,25,mode='nearest')
lo=gaussian_filter1d(em,22,mode='nearest');hi=gaussian_filter1d(em,13,mode='nearest')   # 44 m e, na Alberto Müller, 26 m
k=np.clip((g2s-2330)/80,0,1)*np.clip((3960-g2s)/80,0,1);es=lo*(1-k)+hi*k
# viaduto e ponte: o tabuleiro liga as duas pontas em linha reta (o modelo mede o fundo do vale)
for a,b in((1800,2000),(7060,7270)):
    ia,ib=[int(np.argmin(abs(g2s-v))) for v in(a,b)];es[ia:ib+1]=np.linspace(es[ia],es[ib],ib-ia+1)
es=gaussian_filter1d(es,9,mode='nearest')
G=1.35;sl=np.clip(np.gradient(es)/2*G,-.105,.105);sl=gaussian_filter1d(sl,5,mode='nearest');ev=np.concatenate([[0],np.cumsum((sl[1:]+sl[:-1])/2*2)])
ev-=ev.min()
def at(s):return s2g(s)
hump=[[at(1838),at(1862),at(1938),at(1964),7],[at(7098),at(7124),at(7206),at(7236),11]]
smst=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
sg=np.arange(N)*2.0;hp=sum(h[4]*smst(h[0],h[1],sg)*(1-smst(h[2],h[3],sg)) for h in hump)
print('relevo (m do percurso, altura, rampa %)',[(s,round(float(ev[at(s)//2])),round(float(sl[at(s)//2]*100))) for s in range(0,7650,110)])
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
br=[LineString([M(*c) for c in r['p']]) for r in R if r['c']=='trunk'];brl=[]
for l in br:
    if l.distance(Point(815,-362))<40 and l.length>100:brl.append([round(v,1) for c in l.coords for v in c])
D={'lm':[],'box':[round(x0),round(x1),round(y0),round(y1)],'roads':roads,'blds':flat,
 'tk':[[round(float(P[i,0]),2),round(float(P[i,1]),2),round(float(hw[i]),2),round(float(wl[i]),2),round(float(wr[i]),2),int(tl[i]),int(tr[i])] for i in range(N)],
 'b3':[[h,f,n,[round(v,1) for c in list(g.exterior.coords)[:-1] for v in c]] for h,f,n,g in blds],
 'far':[[h,n,[round(v,1) for c in list(g.exterior.coords)[:-1] for v in c]] for h,n,g in far if g.geom_type=='Polygon'],
 's0':S0,'fin':FIN,'water':wat,'br':brl,'elv':[round(float(v),2) for v in ev-hp]}
json.dump(D,open('data5.json','w'),separators=(',',':'))
json.dump({'S0':S0,'FIN':FIN,'hump':hump,'map':[at(s) for s in range(0,7660,2)]},open('pos5.json','w'))
import os;print(os.path.getsize('data5.json'),D['box'],hump,'br',[len(b)//2 for b in brl])
K=np.abs(np.gradient(np.unwrap(np.arctan2(tg[:,1],tg[:,0]))))/2;print('raio min',[(int(i*2),round(1/K[i])) for i in range(5,N-5) if K[i]>1/22 and K[i]==K[i-5:i+6].max()])
print('seções b3 dentro',max(ev))
