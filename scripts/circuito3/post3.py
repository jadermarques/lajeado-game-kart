import json,math
from shapely.geometry import Polygon,Point
D=json.load(open('data3_w.json'));tk=D['tk'];N=len(tk)
# 1) suaviza a quina do acesso BR -> Pasqualini (igual ao circuito 2)
a,b=7370//2,7440//2
def tan(i):
    p=tk[(i-2)%N];q=tk[(i+2)%N];l=math.dist(p[:2],q[:2]);return ((q[0]-p[0])/l,(q[1]-p[1])/l)
A=tk[a][:2];B=tk[b][:2];ta=tan(a);tb=tan(b)
# controle = interseção das tangentes
den=ta[0]*(-tb[1])-ta[1]*(-tb[0])
t=((B[0]-A[0])*(-tb[1])-(B[1]-A[1])*(-tb[0]))/den
C=(A[0]+ta[0]*t,A[1]+ta[1]*t);print('kink',A,B,C,t)
n=b-a
for k in range(1,n):
    u=k/n;x=(1-u)**2*A[0]+2*u*(1-u)*C[0]+u*u*B[0];y=(1-u)**2*A[1]+2*u*(1-u)*C[1]+u*u*B[1]
    tk[a+k][0]=round(x,2);tk[a+k][1]=round(y,2);tk[a+k][2]=max(tk[a+k][2],4.6);tk[a+k][3]=max(tk[a+k][3],tk[a+k][2]+1);tk[a+k][4]=max(tk[a+k][4],tk[a+k][2]+1.6)
def ang(i,k=3):
    a=tk[(i-k)%N];b=tk[i];c=tk[(i+k)%N];return (math.degrees(math.atan2(c[1]-b[1],c[0]-b[0])-math.atan2(b[1]-a[1],b[0]-a[0]))+180)%360-180
print('sharp',[(i*2,round(ang(i))) for i in range(N) if abs(ang(i))>35])
W=[Polygon([(w[i],w[i+1]) for i in range(0,len(w),2)]) for w in D['water'] if len(w)>=6]
inw=lambda x,y:any(p.contains(Point(x,y)) for p in W)
# 2) moinhos de Estrela, na outra margem
# margem oposta: parte do ponto da beira (s~2540) e anda para o sul até sair da água
i=2540//2;p=tk[i];q=tk[i+2];tx,ty=q[0]-p[0],q[1]-p[1];l=math.hypot(tx,ty);nx,ny=-ty/l,tx/l  # direita
d=10;state=0;edge=[]
while d<900:
    w=inw(p[0]+nx*d,p[1]+ny*d)
    if w and state==0:state=1;edge.append(d)
    if not w and state==1:state=2;edge.append(d);break
    d+=5
print('river edges from track',edge)
far=D['far']
def box(cx,cy,w,h,ang=0):
    c,s=math.cos(ang),math.sin(ang);o=[]
    for dx,dy in((-w/2,-h/2),(w/2,-h/2),(w/2,h/2),(-w/2,h/2)):o+= [round(cx+dx*c-dy*s,1),round(cy+dx*s+dy*c,1)]
    return o
base=edge[1]+22;ux,uy=tx/l,ty/l
def P(al,ac):return (p[0]+nx*(base+ac)+ux*al,p[1]+ny*(base+ac)+uy*al)
ang=math.atan2(uy,ux)
for k in range(6):
    c=P(-60+k*19,0);far.append([52,'Silo',box(c[0],c[1],16,16,ang),'#b9b5a8' if k%2 else '#a9a598',0,1])
c=P(-88,2);far.append([62,'Moinho torre',box(c[0],c[1],14,18,ang),'#8f8b80',0,1])
c=P(80,6);far.append([34,'Moinho',box(c[0],c[1],46,22,ang),'#b0623c'])
c=P(150,0);far.append([38,'Silo',box(c[0],c[1],18,18,ang),'#a9a598',0,1]);c=P(172,0);far.append([38,'Silo',box(c[0],c[1],18,18,ang),'#b9b5a8',0,1])
c=P(-170,10);far.append([24,'Moinho antigo',box(c[0],c[1],34,20,ang),'#c98a5a'])
print('mill at',P(0,0),'in water?',inw(*P(0,0)))
# 3) ponte vista de longe: tabuleiro e pilares
i0,i1=3515//2,3712//2;A=tk[i0];B=tk[i1];bx,by=B[0]-A[0],B[1]-A[1];bl=math.hypot(bx,by);bx/=bl;by/=bl;px,py=by,-bx  # esquerda = outra pista
mid=lambda t,o:(A[0]+bx*t+px*o,A[1]+by*t+py*o)
c=mid(bl/2,8);far.append([7.9,'Ponte',box(c[0],c[1],bl,34,math.atan2(by,bx)),'#b4b1a8',6.3,1])
for t in range(20,int(bl),38):
    c=mid(t,8);far.append([6.3,'Pilar',box(c[0],c[1],3,26,math.atan2(by,bx)),'#96938b',0,1])
print('bridge len',bl)
json.dump(D,open('data3.json','w'),separators=(',',':'))
for b in D['b3']:
    if b[2] and ('Igreja' in b[2] or 'Havan' in b[2] or 'Cultura' in b[2]):print(b[0],b[2],b[3][:16])
