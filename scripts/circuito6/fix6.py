# trajeto: começo igual ao do circuito 1 (mesma largada), depois ruas do Overture; tira as pontas de vai e volta
import json,math
import numpy as np
from shapely.geometry import LineString
t=[tuple(p) for p in json.load(open('track6.json'))];q=[t[0]]
for p in t[1:]:
    if math.dist(p,q[-1])>.5:q.append(p)
ch=True
while ch:   # remove vai e volta
    ch=False
    for i in range(1,len(q)-1):
        a=np.subtract(q[i],q[i-1]);b=np.subtract(q[i+1],q[i]);c=a@b/(np.linalg.norm(a)*np.linalg.norm(b))
        if c<-.97:
            del q[i];ch=True
            if math.dist(q[i],q[i-1])<.6:del q[i]
            break
tk1=json.load(open('/home/user/lajeado-game-kart/data.json'))['tk']
A=[tuple(p[:2]) for p in tk1[:236]];l=LineString(q);from shapely.geometry import Point
s=l.project(Point(A[-1]));print('desvio do eixo',round(l.distance(Point(A[-1])),2))
r=[l.interpolate(d).coords[0] for d in np.arange(s+25,l.length,2)]
json.dump(A+r,open('track6b.json','w'));L=LineString(A+r);print('total',round(L.length))
v=np.diff(np.array(A+r),axis=0);h=np.unwrap(np.arctan2(v[:,1],v[:,0]))
S=np.array([L.project(Point(*p)) for p in (A+r)])
print('viradas',[(int(S[i]),A+r and tuple(int(z) for z in (A+r)[i]),round(math.degrees(h[min(i+6,len(h)-1)]-h[max(i-6,0)]))) for i in range(len(h)) if abs(h[min(i+6,len(h)-1)]-h[max(i-6,0)])>.6 and abs(h[min(i+6,len(h)-1)]-h[max(i-6,0)])==max(abs(h[min(j+6,len(h)-1)]-h[max(j-6,0)]) for j in range(max(0,i-10),min(len(h),i+10)))])
pts=[]
for s in list(range(500,1420,75))+list(range(2540,int(L.length)-500,80))+list(range(int(L.length)-500,int(L.length)-300,40)):
    p=L.interpolate(s);u=L.interpolate(s+4);b=(math.degrees(math.atan2(u.x-p.x,-(u.y-p.y)))+360)%360
    pts.append([s,round(-29.462-p.y/110540,6),round(-51.965+p.x/(111320*math.cos(math.radians(-29.462))),6),round(b)])
json.dump(pts,open('svpts.json','w'),separators=(',',':'));print(len(pts));print(json.dumps(pts,separators=(',',':')))
