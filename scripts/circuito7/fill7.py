# preenche os vazios do centro (pedido de Jader, 23 dez): ficha por trecho conforme o Street View de 23 dez (34 pontos)
import json,math,numpy as np,random
from shapely.geometry import Polygon,LineString,Point
from shapely.strtree import STRtree
def fill(D,fx):
    tk=np.array([t[:5] for t in D['tk']]);P=tk[:,:2];tg=np.gradient(P,axis=0);tg/=np.linalg.norm(tg,axis=1)[:,None];nr=np.stack([-tg[:,1],tg[:,0]],1)
    pt=lambda s,d:tuple(P[min(len(P)-1,int(round(s/2)))]+nr[min(len(P)-1,int(round(s/2)))]*d)
    ob=[]
    for b in D['b3']:
        try:ob.append(Polygon(np.array(b[3]).reshape(-1,2)).buffer(0))
        except Exception:pass
    for b in D['bx']:
        g=Polygon(np.array(b['q']).reshape(-1,2)).buffer(0)
        if g.area>4:ob.append(g)
    for r in D['roads']:
        q=np.array(r[2]).reshape(-1,2)
        if len(q)>1:ob.append(LineString(q).buffer(5.2 if r[0] in('residential','unclassified','living_street') else 6.5))
    for w in D['water']:
        g=Polygon(np.array(w).reshape(-1,2)).buffer(0)
        if g.area>0:ob.append(g)
    trk=LineString(P);T=STRtree(ob);out=[];mine=[]
    for o in fx:
        if o['s0']>D['fin']:continue
        mine.append(Polygon([pt(o['s0'],o['sd']*o['d']),pt(o['s1'],o['sd']*o['d']),pt(o['s1'],o['sd']*(o['d']+o.get('dep',10))),pt(o['s0'],o['sd']*(o['d']+o.get('dep',10)))]).buffer(0))
    R=random.Random(77);hw=tk[:,2]
    wall=['#f4f2ec','#e8e2d6','#d8d2c6','#c8ccd2','#b8bcc4','#efe6d0','#d9b89a','#a8684a','#8a9aa8','#dfe6ea','#c9a878','#f0ead8']
    nac=['#1f3f8a','#b8312f','#2a6a5a','#c8762a','#3a3f48','#6a4a8a']
    def moderno(big):
        k=R.random();c=R.choice(wall);a=R.choice(['#3a3f48','#5a6470','#8a4a30','#2a5a7a','#1f6fc0','#6a7078'])
        if big and k<.34:return dict(h=R.choice([24,28,32,37]),c=R.choice(['#7fa8c8','#6a94b8','#9ab4c4','#5f86a8']),n=0,j='v',a=a,g='v')
        if big and k<.8:return dict(h=R.choice([22,25,28,31,37]),c=c,n=0,j='b',a=a,g=R.choice(['v','p','v']))
        if k<.9:return dict(h=R.choice([9.6,12.8,16]),c=c,n=0,j=R.choice(['r','j','b']),a=a,g='v')
        return dict(h=R.choice([6.4,7.6,9]),c=c,n=1,j='r',a=R.choice(nac),g='v')
    def bairro():
        k=R.random();c=R.choice(wall+['#c87a5a','#7ab8c8','#e0b8a8'])
        if k<.3:return dict(h=R.choice([5.6,6.4,7.4]),c=c,n=0,j='j',k='c',r=R.choice(['#b0563a','#9a4a34','#7a4a3a']))
        if k<.62:return dict(h=R.choice([12.8,16,16]),c=c,n=0,j=R.choice(['b','j']),a=R.choice(nac),g=R.choice(['g','v','v']))
        if k<.82:return dict(h=R.choice([22,25,28,31]),c=R.choice(['#f4f2ec','#dfe6ea','#c8ccd2','#d9b89a','#9ab4c4']),n=0,j=R.choice(['b','b','v']),a=R.choice(['#3a3f48','#8a4a30','#1f6fc0']),g='p')
        return dict(h=R.choice([6.6,7.4]),c=c,n=1,j='j',a=R.choice(nac),g='v')
    Z=[(490,745,-1,'m'),(490,770,1,'m'),(1350,1600,-1,'m'),(1440,2090,1,'b'),(1600,2110,-1,'b'),(2110,2410,-1,'b'),(3290,3780,-1,'m'),(3440,3780,1,'m'),(3780,4390,-1,'m'),(3780,4390,1,'m'),(4590,5380,-1,'m'),(4590,5380,1,'m')]
    # vistos no Street View: posição e aparência
    FIX=[(516,548,-1,dict(h=11,c='#e6dcc8',n=2,j='r',a='#b89a78',g='v',S=[['LA SALLE','#1f3f7a','#ffffff',.3,.75,3.2,4.5]])),(520,540,1,dict(h=10,c='#f2efe6',n=2,j='j',a='#1f3f8a',g='v',S=[['TIM','#1f3f9a','#ffffff',.55,.95,3,4.3]])),
     (1562,1584,1,dict(h=13,c='#cfc4b8',n=3,j='b',a='#d86a6a',g='g')),(3628,3652,-1,dict(h=28,c='#f6f6f4',n=0,j='b',a='#e8a030',g='p')),(3628,3646,1,dict(h=8,c='#4a5264',n=1,j='j',a='#8a4a30',g='v')),(3690,3706,1,dict(h=8,c='#4fb08a',n=1,j='j',a='#2a6a5a',g='x'))]
    def tenta(s0,s1,sd,o,dep):
        i0,i1=int(s0//2),int(s1//2);W=tk[i0:i1+1,3 if sd<0 else 4].max()+.6
        q=Polygon([pt(s0,sd*W),pt(s1,sd*W),pt(s1,sd*(W+dep)),pt(s0,sd*(W+dep))])
        if not q.is_valid or q.area<(s1-s0)*dep*.62 or q.area>(s1-s0)*dep*1.5:return False
        if q.distance(trk)<W-1.2:return False
        for k in T.query(q):
            if ob[int(k)].intersection(q).area>1.5:return False
        if any(m.intersection(q).area>.5 for m in mine):return False
        if o.get('k')!='c':o=dict(o,n=max(1,round((o['h']-4)/3)) if o['h']>5.5 else 0)
        mine.append(q);out.append(dict(s0=s0,s1=s1,sd=sd,d=round(float(W),2),dep=dep,**o));return True
    for s0,s1,sd,o in FIX:print('visto',s0,sd,any(tenta(s0,s1,sd,o,dp) for dp in(12,9,6)))
    n=0
    for a,b,sd,t in Z:
        s=a
        while s<b-9:
            ok=False
            for L,dp in((R.choice([18,20,22]),13),(16,12),(14,10),(10,9),(10,6)):
                if s+L>b:continue
                o=moderno(L>=14 and dp>=10) if t=='m' else bairro()
                if o.get('k')=='c' and L>14:L=12
                if L<14 and o['h']>18:o['h']=9.6
                if tenta(s,s+L,sd,o,dp):ok=True;n+=1;s+=L+R.choice([0,0,2]);break
            if not ok:s+=2
    print('prédios novos na frente',len(out));return out
def torres(D,blds):
    # segunda fila: contornos reais do mapa que não têm altura na base; os maiores viram prédios altos, como aparecem ao fundo nas fotos
    import hashlib
    mx=111320*math.cos(math.radians(-29.462));M=lambda c:((c[0]+51.965)*mx,-(c[1]+29.462)*110540)
    trk=LineString([t[:2] for t in D['tk'][:2750]]);n=0
    for b in blds:
        q=[M(c) for c in b['p']];x,y=q[0]
        if not(-620<x<720 and -960<y<1100):continue
        try:G=Polygon(q).buffer(0)
        except Exception:continue
        if G.geom_type!='Polygon' or not 170<G.area<1500:continue
        d=G.distance(trk);r=int(hashlib.md5(str(q[0]).encode()).hexdigest()[:8],16)/2**32
        if not 110<d<300 or r>.42:continue
        D['b3'].append([round(20+r/.42*30,1),'','',[round(v,1) for c in list(G.simplify(.6).exterior.coords)[:-1] for v in c]]);n+=1
    print('torres ao fundo',n)
