import json,numpy as np
O=json.load(open('orig.json'));P=np.load('P7.npy');nr=np.load('nr7.npy');R='/home/user/lajeado-game-kart/'
def loc(p,md=40):
    d=np.hypot(P[:,0]-p[0],P[:,1]-p[1]);i=int(d.argmin());return i*2,float((np.array(p)-P[i])@nr[i]),float(d[i])
SV=[];SG=[];LM=[];PR=[];seen=set()
for k in(6,3,4,2):
    tk=np.array([t[:2] for t in json.load(open(R+f'data{k}.json'))['tk']]);t=np.gradient(tk,axis=0);t/=np.linalg.norm(t,axis=1)[:,None];n=np.stack([-t[:,1],t[:,0]],1)
    at=lambda s:min(len(tk)-1,max(0,int(s/2)))
    def mp(s,sd,off=10):
        i=at(s);a=loc(tk[i]);
        if a[2]>7:return None
        b=loc(tk[i]+n[i]*sd*off);return a[0],(1 if b[1]>0 else -1)
    for q in O[f'SV{k}']:
        a=mp(q[0]+1,q[2]);b=mp(q[1]-1,q[2])
        if a and b and a[1]==b[1] and abs(abs(a[0]-b[0])-(q[1]-q[0]))<14:
            s0,s1=sorted((a[0],b[0]))
            if s0<540:continue
            if any(z[2]==a[1] and min(z[1],s1)-max(z[0],s0)>3 for z in SV):continue
            SV.append([s0,s1,a[1]]+q[3:])
    for q in O[f'SIGNS{k}']:
        a=mp(q[1],q[2])
        if a and a[0]>540 and (q[0]) not in seen:seen.add(q[0]);SG.append([q[0],a[0],a[1]]+q[3:])
    for q in O[f'LM2{k}']:
        a=mp(q[1],q[2])
        if a and q[0] not in seen:seen.add(q[0]);LM.append([q[0],a[0],a[1]])
    for q in O[f'PROPS{k}']:
        if q[0] in('samuf0','samug0'):continue
        if len(q)>4 and q[4]=='xy':xy=(q[1],q[2])
        else:
            i=at(q[1]);xy=tuple(tk[i]+n[i]*q[2])
        l=loc(xy)
        if l[2]<75 and l[2]>7.5 and not(5850<l[0]<6100) and (q[0],round(xy[0]),round(xy[1])) not in seen:seen.add((q[0],round(xy[0]),round(xy[1])));PR.append([q[0],round(xy[0],1),round(xy[1],1),q[3],'xy']+q[5:])
print(len(SV),len(SG),len(LM),len(PR));print([ (s[0],s[1],s[2]) for s in SG]);print(LM)
from collections import Counter;print(Counter(p[0] for p in PR))
json.dump(dict(SV=SV,SG=SG,LM=LM,PR=PR),open('sv7.json','w'),ensure_ascii=False)
