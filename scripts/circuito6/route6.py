import json,math,heapq,collections
from PIL import Image,ImageDraw
from wp6 import WP
R=json.load(open('roads.json'));lat0=-29.462;lon0=-51.965;mx=111320*math.cos(math.radians(lat0));my=110540
M=lambda lo,la:((lo-lon0)*mx,-(la-lat0)*my)
key=lambda c:(round(c[0],7),round(c[1],7));G=collections.defaultdict(list)
OK={'primary','secondary','tertiary','residential','unclassified','living_street'}
CM={'Rua Bento Gonçalves','Rua Marechal Deodoro'}  # contramão: a volta na praça é no sentido horário
SEG=[]
def JB(r):x,y=M(*r['p'][0]);u,v=M(*r['p'][-1]);return r['c'] in('pedestrian','path') and -3125<x<-3070 and -3125<u<-3070 and -790<min(y,v) and max(y,v)<-150 or r['n']=='Vendelino Henemann Filho'
for r in R:
    if r['c'] not in OK and not JB(r):continue
    for a,b in zip(r['p'],r['p'][1:]):
        SEG.append((key(a),key(b),r))
# projeta cada ponto no trecho de rua mais perto e insere nó
def proj(p,a,b):
    dx,dy=b[0]-a[0],b[1]-a[1];l=dx*dx+dy*dy;t=0 if l==0 else max(0,min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/l));return t,math.dist(p,(a[0]+dx*t,a[1]+dy*t))
ins=collections.defaultdict(list);nodes=[]
for k,(la,lo) in enumerate(WP):
    p=M(lo,la);best=min(((proj(p,M(*a),M(*b)),i) for i,(a,b,r) in enumerate(SEG)),key=lambda z:z[0][1])
    (t,d),i=best;a,b,r=SEG[i];n=key((a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t));ins[i].append((t,n));nodes.append(n);print(k+1,round(d,1),r['n'],r['c'],[round(v) for v in p])
for i,(a,b,r) in enumerate(SEG):
    c=[a]+[n for t,n in sorted(ins[i])]+[b]
    for u,v in zip(c,c[1:]):
        if u==v:continue
        fw=bw=1
        for x in (r['ar'] or []):
            w=x['when'] or {}
            if r['n'] not in CM and x['access_type']=='denied' and not any(w.get(z) for z in('mode','using','during','vehicle')):
                if w.get('heading')=='backward':bw=5
                elif w.get('heading')=='forward':fw=5
        d=math.dist(M(*u),M(*v));G[u].append((v,d*fw,r));G[v].append((u,d*bw,r))
def path(s,t):
    D={s:0};prev={};pq=[(0,s)]
    while pq:
        d,u=heapq.heappop(pq)
        if u==t:break
        if d>D[u]:continue
        for v,w,r in G[u]:
            if d+w<D.get(v,1e18):D[v]=d+w;prev[v]=(u,r);heapq.heappush(pq,(d+w,v))
    p=[t];rs=[]
    while p[-1]!=s:u,r=prev[p[-1]];rs.append(r);p.append(u)
    return p[::-1],rs[::-1]
pts=[];rs=[];s=0
for k,(a,b) in enumerate(zip(nodes,nodes[1:])):
    p,r=path(a,b);L=sum(math.dist(M(*x),M(*y)) for x,y in zip(p,p[1:]));print(k+1,'->',k+2,'s',round(s),'L',round(L),'reta',round(math.dist(M(*a),M(*b))),list(dict.fromkeys((x['n'] or x['c']) for x in r)),[x['fl'] for x in r if x['fl']][:2]);s+=L
    pts+=[M(*q) for q in p][:-1]
pts.append(M(*nodes[-1]));print('total',round(s),len(pts))
json.dump(pts,open('track6.json','w'))
xs=[p[0] for p in pts];ys=[p[1] for p in pts];S=.42;x0,y0=min(xs)-150,min(ys)-100
im=Image.new('RGB',(int((max(xs)-x0+150)*S),int((max(ys)-y0+100)*S)),'white');d=ImageDraw.Draw(im);T=lambda p:((p[0]-x0)*S,(p[1]-y0)*S)
for w in json.load(open('water.json')):d.polygon([T(M(*c)) for c in w['p']],fill=(150,190,240))
for a,b,r in SEG:d.line([T(M(*a)),T(M(*b))],fill=(200,200,200) if r['c']!='trunk' else (240,170,60),width=1 if r['c']!='trunk' else 3)
d.line([T(p) for p in pts],fill=(200,0,0),width=3)
for k,(la,lo) in enumerate(WP):d.text(T(M(lo,la)),str(k+1),fill=(0,0,200))
im.save('route.png');print(im.size)
