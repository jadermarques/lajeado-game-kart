# abre o retorno do Faleiro no circuito 2 (s 1700-1810): gota com raio ~7 m no espaço livre ao sul
import json,math,sys
src,dst=sys.argv[1],sys.argv[2]
d=json.load(open(src));tk=d['tk'];N=len(tk)
I0,I1=850,905
A=tk[I0][:2];B=tk[I1][:2]
def hd(i):a=tk[i];b=tk[i+1];l=math.hypot(b[0]-a[0],b[1]-a[1]);return ((b[0]-a[0])/l,(b[1]-a[1])/l)
tA=hd(I0);tB=hd(I1)
R=float(sys.argv[3]) if len(sys.argv)>3 else 7.0
C=(float(sys.argv[4]),float(sys.argv[5])) if len(sys.argv)>5 else (-278.5,-160.0)
W=(C[0]-R,C[1]);E=(C[0]+R,C[1])
def bez(p0,p1,p2,p3,n):return [tuple(((1-t)**3)*p0[k]+3*((1-t)**2)*t*p1[k]+3*(1-t)*t*t*p2[k]+t**3*p3[k] for k in (0,1)) for t in [j/n for j in range(n)]]
L1=math.dist(A,W);L2=math.dist(E,B)
pts=bez(A,(A[0]+tA[0]*L1*.4,A[1]+tA[1]*L1*.4),(W[0],W[1]-L1*.4),W,200)
pts+=[(C[0]+R*math.cos(a),C[1]+R*math.sin(a)) for a in [math.pi-math.pi*j/200 for j in range(200)]]
pts+=bez(E,(E[0],E[1]-L2*.4),(B[0]-tB[0]*L2*.4,B[1]-tB[1]*L2*.4),B,200)+[B]
# reamostra em I1-I0 intervalos iguais
cum=[0]
for i in range(1,len(pts)):cum.append(cum[-1]+math.dist(pts[i-1],pts[i]))
Ltot=cum[-1];n=I1-I0;out=[];j=0
for k in range(n+1):
  s=Ltot*k/n
  while j<len(cum)-2 and cum[j+1]<s:j+=1
  t=(s-cum[j])/((cum[j+1]-cum[j]) or 1);out.append((pts[j][0]+(pts[j+1][0]-pts[j][0])*t,pts[j][1]+(pts[j+1][1]-pts[j][1])*t))
print('comprimento',round(Ltot,1),'passo',round(Ltot/n,2))
h0=tk[I0][2];h1=tk[I1][2]
for k in range(1,n):
  i=I0+k;u=k/n;x,y=out[k]
  # largura: cresce até 5,4 no meio do retorno
  m=math.sin(math.pi*u)**.7;hw=h0*(1-u)+h1*u;hw=hw+(5.4-hw)*m
  tk[i]=[round(x,2),round(y,2),round(hw,2),round(hw+.5,2),round(hw+2.6,2),4,1]
json.dump(d,open(dst,'w'),separators=(',',':'),ensure_ascii=False)
