import json,math,sys
from PIL import Image,ImageDraw
D=json.load(open(sys.argv[1]));tk=D['tk'];N=len(tk);R=D['roads']
def draw(X0,Y0,X1,Y1,S,fn):
    im=Image.new('RGB',(int((X1-X0)*S),int((Y1-Y0)*S)),'white');d=ImageDraw.Draw(im);P=lambda x,y:((x-X0)*S,(y-Y0)*S)
    for b in D['b3']:
        q=b[3];d.polygon([P(q[i],q[i+1]) for i in range(0,len(q),2)],fill=(225,205,180))
        if b[2]:d.text(P(q[0],q[1]),b[2][:18]+' '+str(b[0]),fill=(200,80,0))
    for r in R:
        q=r[2];d.line([P(q[i],q[i+1]) for i in range(0,len(q),2)],fill=(190,190,190))
    for i in range(N):
        t=tk[i];j=(i+1)%N;tx,ty=tk[j][0]-t[0],tk[j][1]-t[1];l=math.hypot(tx,ty) or 1;nx,ny=-ty/l,tx/l
        d.line([P(t[0]-nx*t[2],t[1]-ny*t[2]),P(t[0]+nx*t[2],t[1]+ny*t[2])],fill=(120,120,120))
        d.point(P(t[0]-nx*t[3],t[1]-ny*t[3]),fill=(255,0,0));d.point(P(t[0]+nx*t[4],t[1]+ny*t[4]),fill=(0,0,255))
        if i%25==0:d.text(P(t[0],t[1]),str(i*2),fill=(0,120,0))
    im.save(fn)
for a in sys.argv[2:]:
    n,X0,Y0,X1,Y1,S=a.split(':');draw(float(X0),float(Y0),float(X1),float(Y1),float(S),n)
