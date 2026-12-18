import json,math
D=json.load(open('data2_v063.json'));tk=D['tk'];N=len(tk)
HW=7.8
isb=[p[2]==5.4 for p in tk]
def tan(t,i):
    a=t[(i-1)%N];b=t[(i+1)%N];tx,ty=b[0]-a[0],b[1]-a[1];l=math.hypot(tx,ty);return tx/l,ty/l
def opp(t,i):
    b=99;tx,ty=tan(t,i)
    for j in range(N):
        di=min(abs(i-j),N-abs(i-j))
        if di<60:continue
        d=math.hypot(t[i][0]-t[j][0],t[i][1]-t[j][1])
        if d<b:
            ux,uy=tan(t,j)
            if tx*ux+ty*uy<-.8:b=d
    return b
w=[0.0]*N
for i in range(N):
    if not isb[i]:continue
    d=15
    for k in range(1,16):
        if not isb[(i+k)%N] or not isb[(i-k)%N]:d=k;break
    w[i]=d/15
od=[opp(tk,i) if isb[i] else 99 for i in range(N)]
need=[max(0,min(3.2,(2*HW+1.4-od[i])/2))*w[i] for i in range(N)]
sm=[max(need[(i+k)%N] for k in range(-10,11)) for i in range(N)]
for _ in range(2):sm=[sum(sm[(i+k)%N] for k in range(-10,11))/21 for i in range(N)]
new=[]
for i in range(N):
    p=list(tk[i]);tx,ty=tan(tk,i);nx,ny=-ty,tx
    p[0]=round(p[0]+nx*sm[i],2);p[1]=round(p[1]+ny*sm[i],2);new.append(p)
mn=99
for i in range(N):
    if not isb[i]:continue
    o=opp(new,i);p=new[i]
    hw=5.4+(HW-5.4)*w[i];p[2]=round(hw,2)
    p[3]=round(max(hw+.5,min(o/2,hw+1.1)),2)
    p[4]=round(hw+1.3,2) if p[6]==3 else round(max(p[4]-sm[i],hw+.6),2)
    if w[i]>=1: mn=min(mn,o)
print('min opp after',mn,'max shift',max(sm))
sp=[math.hypot(new[(i+1)%N][0]-new[i][0],new[(i+1)%N][1]-new[i][1]) for i in range(N)]
print('spacing',min(sp),max(sp),[i*2 for i in range(N) if sp[i]<1.8 or sp[i]>2.2][:40])
D['tk']=new
json.dump(D,open('data2.json','w'),separators=(',',':'))
# buildings intruding
bad=0
import itertools
for bi,b in enumerate(D['b3']):
    q=b[3]
    for k in range(0,len(q),2):
        x,y=q[k],q[k+1]
        for i in range(0,N,2):
            if isb[i] and math.hypot(x-new[i][0],y-new[i][1])<new[i][2]+1.3:
                bad+=1;print('intr',bi,b[1],i*2,round(math.hypot(x-new[i][0],y-new[i][1]),1));break
        else:continue
        break
print('bad',bad)
