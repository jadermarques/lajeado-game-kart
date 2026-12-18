import math,numpy as np
from PIL import Image
z=15;TX0,TY0=11652,19189
A=np.zeros((4*256,5*256))
for i in range(5):
    for j in range(4):
        im=np.asarray(Image.open(f'dem/{TX0+i}_{TY0+j}.png').convert('RGB')).astype(float)
        A[j*256:(j+1)*256,i*256:(i+1)*256]=im[:,:,0]*256+im[:,:,1]+im[:,:,2]/256-32768
lat0=-29.462;lon0=-51.965;mx=111320*math.cos(math.radians(lat0));my=110540
def elev(x,y):
    lon=lon0+x/mx;lat=lat0-y/my;n=2**z
    px=((lon+180)/360*n-TX0)*256;py=((1-math.log(math.tan(math.radians(lat))+1/math.cos(math.radians(lat)))/math.pi)/2*n-TY0)*256
    i=int(px);j=int(py);fx=px-i;fy=py-j
    return A[j,i]*(1-fx)*(1-fy)+A[j,i+1]*fx*(1-fy)+A[j+1,i]*(1-fx)*fy+A[j+1,i+1]*fx*fy
