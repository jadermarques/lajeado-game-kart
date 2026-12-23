import json,numpy as np,math
P=np.load('P7.npy');nr=np.load('nr7.npy')
def sd(x,y,a=0,b=9999):
    d=np.hypot(P[:,0]-x,P[:,1]-y);d[:a//2]=1e9;d[b//2:]=1e9;i=int(d.argmin());return i*2,round(float((np.array([x,y])-P[i])@nr[i]),1)
if __name__=='__main__':
    for n,p in dict(pref=(162,496),casa=(124,429),matriz=(237,610),museu=(146,592),faleiro=(-256,-214),dome=(-430,300),lago=(-590,350),skate=(-409,510),nsa=(500,830),pin=(488,833),orla=(333,924),bruder=(650,863),mallin=(-368,-1350),mallout=(-312,-1450),lyall=(-109,-1620),gate=(1150,-690),l300=(-225,-1706),chafariz=(138,711)).items():print(n,sd(*p))
    print('fim',P[-1],P[-60])
