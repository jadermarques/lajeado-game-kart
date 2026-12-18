import json,math,heapq,collections,sys
from PIL import Image,ImageDraw
R=json.load(open('roads.json'))
lat0=-29.462;lon0=-51.965;mx=111320*math.cos(math.radians(lat0));my=110540
def M(lo,la):return ((lo-lon0)*mx,-(la-lat0)*my)
key=lambda c:(round(c[0],7),round(c[1],7))
G=collections.defaultdict(list);NI={}
for r in R:
    fw=bw=True
    for a in (r['ar'] or []):
        w=a['when'] or {}
        if a['access_type']=='denied' and not w.get('mode') and not w.get('using') and not w.get('during') and not w.get('vehicle'):
            if w.get('heading')=='backward':bw=False
            elif w.get('heading')=='forward':fw=False
    pen={'trunk':1,'motorway':1,'secondary':1.2,'primary':1.2,'tertiary':3,'residential':6}.get(r['c'],8)
    for a,b in zip(r['p'],r['p'][1:]):
        d=math.dist(M(*a),M(*b))
        if fw:G[key(a)].append((key(b),d*pen,r))
        if bw:G[key(b)].append((key(a),d*pen,r))
def near(la,lo,cond=lambda r:True,head=None):
    p=M(lo,la);best=None
    for u,es in G.items():
        for v,w,r in es:
            if not cond(r):continue
            if head is not None:
                a,b=M(*u),M(*v);h=math.degrees(math.atan2(b[0]-a[0],-(b[1]-a[1])))%360
                if abs((h-head+180)%360-180)>40:continue
            dd=math.dist(M(*u),p)
            if best is None or dd<best[0]:best=(dd,u)
    return best[1]
def path(src,dst):
    global G
    D={src:0};prev={};pq=[(0,src)]
    while pq:
        d,u=heapq.heappop(pq)
        if u==dst:break
        if d>D[u]:continue
        for v,w,r in G[u]:
            if d+w<D.get(v,1e18):D[v]=d+w;prev[v]=(u,r['n'] or r['c']);heapq.heappush(pq,(d+w,v))
    p=[dst];names=[]
    while p[-1]!=src:u,n=prev[p[-1]];names.append(n);p.append(u)
    return p[::-1],names[::-1]
isBR=lambda r:r['c']=='trunk' and r['n'] and 'Brizola' in r['n']
isPQ=lambda r:r['n'] and 'Pasqualini' in r['n']
isBJ=lambda r:r['n'] and 'Benjamin' in r['n']
G1=G
def nm(x,y,cond=lambda r:True,head=None):return near(lat0-y/my,lon0+x/mx,cond,head)
has=lambda k:(lambda r:bool(r['n']) and k in r['n'])
FREE=set()
WP=[('F',nm(-262,-150,isBJ)),
    ('Q',nm(-180,-800,isPQ,10)),
    ('T1',nm(590,-2160,has('Talini'))),
    ('U',nm(1300,-1765,has('Talini'),130)),
    ('T2',nm(800,-2080,has('Talini'),300)),
    ('PQ',nm(400,-1900,isPQ,200)),
    ('PI',nm(-150,-1715,has('Pira'))),
    ('LY',nm(-300,-1700))]
for n,w in WP:print(n,w,[round(v) for v in M(*w)])
pts=[];allnames=[]
for (n1,a),(n2,b) in zip(WP,WP[1:]+WP[:1]):
    p,nm=path(a,b);L=sum(math.dist(M(*x),M(*y)) for x,y in zip(p,p[1:]));print(n1,n2,round(L),collections.Counter(nm).most_common(4))
    pts+=[M(*q) for q in p][:-1]
L=sum(math.dist(a,b) for a,b in zip(pts,pts[1:]+pts[:1]));print('total',round(L),len(pts))
json.dump([[round(x,1),round(y,1)] for x,y in pts],open('track4.json','w'))
S=0.4;x0m,y0m=M(-51.976,-29.443)
im=Image.new('RGB',(10,10));d=ImageDraw.Draw(im)
d.line([((x-x0m)*S,(y-y0m)*S) for x,y in pts+pts[:1]],fill=(0,200,0),width=3)
for n,w in WP:
    x,y=M(*w);d.text(((x-x0m)*S+4,(y-y0m)*S),n,fill=(0,120,0))
im.save('route.png')
