import json,math
import numpy as np
from shapely.geometry import Polygon,Point
from shapely.strtree import STRtree
D=json.load(open('data4.json'));tk=D['tk'];N=len(tk)
polys=[Polygon([(b[3][i],b[3][i+1]) for i in range(0,len(b[3]),2)]).buffer(0) for b in D['b3']];st=STRtree(polys)
def bdist(x,y):
    p=Point(x,y);ks=st.query(p.buffer(25));return min([polys[k].distance(p) for k in ks] or [99])
def rad_pts(P,i,k=4):
    n=len(P);a=P[max(0,i-k)];b=P[i];c=P[min(n-1,i+k)]
    ab=math.dist(a,b);bc=math.dist(b,c);ca=math.dist(c,a);cr=abs((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]))
    return 1e9 if cr<1e-6 else ab*bc*ca/(2*cr)
def tan(i):
    a=tk[(i-2)%N];b=tk[(i+2)%N];l=math.dist(a[:2],b[:2]);return np.array([(b[0]-a[0])/l,(b[1]-a[1])/l])
def bez(A,B,ta,tb,ka,kb,n):
    P0=np.array(A);P3=np.array(B);P1=P0+ta*ka;P2=P3-tb*kb
    out=[]
    for k in range(400):
        u=k/399;out.append((1-u)**3*P0+3*u*(1-u)**2*P1+3*u*u*(1-u)*P2+u**3*P3)
    # resample to n points equally spaced
    L=[0]
    for a,b in zip(out,out[1:]):L.append(L[-1]+np.linalg.norm(b-a))
    tot=L[-1];res=[];j=0
    for q in range(n+1):
        t=tot*q/n
        while j<len(L)-2 and L[j+1]<t:j+=1
        f=(t-L[j])/max(1e-9,L[j+1]-L[j]);res.append(out[j]+(out[j+1]-out[j])*f)
    return res,tot
def fix(sc,mmax=40,hwmin=4.4):
    c=sc//2;best=None
    for m in range(6,mmax):
        a=(c-m)%N;b=(c+m)%N;A=tk[a][:2];B=tk[b][:2];ta=tan(a);tb=tan(b)
        for kf in (.3,.45,.6,.8,1.0,1.3,1.7,2.2):
            ch=max(math.dist(A,B),8);ka=kb=kf*max(ch,2*m*2*.35)
            pts,tot=bez(A,B,ta,tb,ka,kb,2*m)
            n=round(tot/2)
            if abs(n-2*m)>2*m*.35:continue
            pts,tot=bez(A,B,ta,tb,ka,kb,2*m)
            sp=tot/(2*m)
            if sp<1.6 or sp>2.5:continue
            mr=min(rad_pts(pts,i,3)*2/sp for i in range(3,len(pts)-3))
            bd=min(bdist(p[0],p[1]) for p in pts[::2])
            if bd<hwmin+.8:continue
            sc_=mr
            if best is None or sc_>best[0]:best=(sc_,m,kf,pts,sp,bd)
    return best
fixes=[5348,5000,5695,7203]
for s in fixes:
    b=fix(s)
    if not b:print('no fix',s);continue
    r,m,kf,pts,sp,bd=b;c=s//2;print('fix',s,'minR',round(r,1),'m',m,'kf',kf,'sp',round(sp,2),'bd',round(bd,1))
    for q in range(1,2*m):
        i=(c-m+q)%N;tk[i][0]=round(float(pts[q][0]),2);tk[i][1]=round(float(pts[q][1]),2)
        tk[i][2]=max(tk[i][2],4.6);bb=bdist(tk[i][0],tk[i][1]);tk[i][3]=round(max(tk[i][2]+.8,min(bb-.3,tk[i][2]+3)),2);tk[i][4]=round(max(tk[i][2]+.8,min(bb-.3,tk[i][2]+3)),2);tk[i][5]=0 if bb<tk[i][2]+3 else 1;tk[i][6]=tk[i][5]
# alturas
for b in D['b3']:
    if b[2]=='Lyall 300':b[0]=160.0
    if b[2]=='Residencial São Cristóvão':b[0]=150.0
json.dump(D,open('data4.json','w'),separators=(',',':'))

# ---- retornos em gota (keyhole) para os dois grampos ----
D=json.load(open('data4.json'));tk=D['tk'];N=len(tk)
ROT=N//2;tk=tk[ROT:]+tk[:ROT];D['tk']=tk
def bulb(sc,side_pref=None):
    c=sc//2;best=None
    for m in range(8,30):
        a=(c-m)%N;b=(c+m)%N;A=np.array(tk[a][:2]);B=np.array(tk[b][:2]);ta=tan(a);tb=tan(b)
        M=(A+B)/2;fw=ta-tb;fw/=np.linalg.norm(fw);pp=np.array([-fw[1],fw[0]])
        for dap in (14,18,22,26,30,36):
            for sh in (-14,-9,-5,0,5,9,14):
                X=M+fw*dap+pp*sh
                for kf in (.35,.5,.7):
                    # tangente no ápice: da direção de A para B (lateral)
                    tx=(B-A);tx=tx/np.linalg.norm(tx)
                    d1=np.linalg.norm(X-A);d2=np.linalg.norm(B-X)
                    p1,l1=bez(A,X,ta,tx,d1*kf,d1*kf*.8,200);p2,l2=bez(X,B,tx,tb,d2*kf*.8,d2*kf,200)
                    pts=p1+p2[1:];L=l1+l2;n=int(round(L/2))
                    if n<2*m-1 or n>2*m*1.9:continue
                    # reamostra com n pontos
                    arr=np.array(pts);seg=np.linalg.norm(np.diff(arr,axis=0),axis=1);cum=np.concatenate([[0],np.cumsum(seg)])
                    res=[arr[np.searchsorted(cum,L*q/n,side='right')-1] for q in range(n+1)]
                    mr=min(rad_pts(res,i,3) for i in range(3,len(res)-3))
                    bd=min(bdist(p[0],p[1]) for p in res[::2])
                    if bd<5.6:continue
                    if best is None or mr>best[0]:best=(mr,m,res,bd,dap,sh)
    return best
for s in ((5348-2*ROT)%(2*N),(7203-2*ROT)%(2*N)):
    b=bulb(s)
    if not b:print('no bulb',s);continue
    mr,m,res,bd,dap,sh=b;c=s//2;print('bulb',s,'minR',round(mr,1),'m',m,'n',len(res)-1,'bd',round(bd,1),dap,sh)
    a=c-m;bidx=c+m;extra=(len(res)-1)-2*m
    newpts=[[round(float(p[0]),2),round(float(p[1]),2),4.8,6,6,1,1] for p in res[1:-1]]
    for q,p in enumerate(newpts):
        bb=bdist(p[0],p[1]);p[3]=p[4]=round(max(5.6,min(bb-.3,8)),2);p[5]=p[6]=0 if bb<8 else 1
    if a>=0 and bidx<N:
        tk[a+1:bidx]=newpts
    else:
        # cruza a origem: gira a lista
        sh0=-a if a<0 else 0
        tk=tk[-sh0:]+tk[:-sh0] if sh0 else tk
        a+=sh0;bidx+=sh0
        tk[a+1:bidx]=newpts
        D['s0']=(D['s0']//2+sh0+extra*0)*2
    D['tk']=tk;N=len(tk)
    print('N now',N)
json.dump(D,open('data4.json','w'),separators=(',',':'))

import numpy as _n
P=_n.array([t[:2] for t in D['tk']]);i0=int(_n.argmin(_n.hypot(P[:,0]+246,P[:,1]+200)));print('START s',i0*2,'N',len(D['tk']));D['s0']=i0*2
json.dump(D,open('data4.json','w'),separators=(',',':'))
