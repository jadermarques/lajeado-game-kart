import json,math
import numpy as np
from scipy.spatial import cKDTree
S=json.load(open('src.json'))
T={1:json.load(open('../v5/data.json'))['tk'],2:json.load(open('../v5/data2.json'))['tk'],3:json.load(open('../c4/data4.json'))['tk']}
P3=np.array([t[:2] for t in T[3]]);N3=len(P3);L3=N3*2;kd=cKDTree(P3)
tg3=np.roll(P3,-1,0)-np.roll(P3,1,0);tg3/=np.linalg.norm(tg3,axis=1)[:,None]
def at(c,s):
    tk=T[c];n=len(tk);i=int((s%(n*2))//2)%n;a=tk[i];b=tk[(i+1)%n];c0=tk[(i-1)%n]
    t=(b[0]-c0[0],b[1]-c0[1]);l=math.hypot(*t);return (a[0],a[1]),(t[0]/l,t[1]/l)
def mp(c,s):
    p,t=at(c,s);best=None
    for j in kd.query_ball_point(p,9):
        if tg3[j]@np.array(t)<.75:continue
        d=math.dist(p,P3[j])
        if best is None or d<best[0]:best=(d,j)
    return None if best is None else best[1]*2
out={'SV':[],'SIGNS':[],'PROPS':[],'LM':[]};cov=np.zeros(N3,int)
for c in (1,2):
    for z in S['SV%d'%c]:
        s0,s1=z[0],z[1];Lc=len(T[c])*2
        if s1<s0:s1+=Lc
        m=[mp(c,s) for s in np.arange(s0,s1+.1,2)]
        ok=[x for x in m if x is not None]
        if len(ok)<max(2,.5*len(m)):continue
        # unwrap
        base=ok[0];u=[((x-base+L3/2)%L3)-L3/2+base for x in ok]
        a,b=min(u),max(u)
        if b-a>(s1-s0)*1.6+20:continue
        out['SV'].append([int(a%L3),int(b%L3)]+z[2:])
        for x in range(int(a),int(b)+1,2):cov[(x//2)%N3]|=(1 if z[2]>0 else 2)
    for z in S['SIGNS%d'%c]:
        m=mp(c,z[1])
        if m is not None:out['SIGNS'].append([z[0],m]+z[2:])
    for z in S['PROPS%d'%c]:
        if len(z)>4 and z[4]=='xy':out['PROPS'].append(z);continue
        m=mp(c,z[1])
        if m is not None:out['PROPS'].append([z[0],m]+z[2:])
    for z in S['LM2%d'%c]:
        m=mp(c,z[1])
        if m is not None:out['LM'].append([z[0],m]+z[2:])
print({k:len(v) for k,v in out.items()})
# s3 mapped from each source circuit at all
src=np.zeros(N3,int)
for c in (1,2):
    kdc=cKDTree(np.array([t[:2] for t in T[c]]))
    d,_=kdc.query(P3);src[d<8]|=c
r=[];
for i in range(N3):
    if r and r[-1][2]==src[i] and i*2-r[-1][1]<=2:r[-1][1]=i*2
    else:r.append([i*2,i*2,int(src[i])])
print('source by s3:',[x for x in r if x[1]-x[0]>30])
json.dump(out,open('gen4.json','w'),ensure_ascii=False)
