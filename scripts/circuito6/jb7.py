# 0.28.0: trajeto dentro do Jardim Botânico (alameda, estufas, volta da lagoa, sede, riacho, trilha da cascata, açude, fim do parque)
import json,math
import numpy as np
from scipy.interpolate import splprep,splev
from shapely.geometry import LineString,Point
T=[tuple(p) for p in json.load(open('track6b_v27.json'))]
s=0;K=[T[0]]
for a,b in zip(T,T[1:]):
    s+=math.dist(a,b)
    if s>7790:break
    K.append(b)
J=[(-3118,-212),(-3112,-243),(-3106,-272),(-3110,-298),(-3130,-311),(-3156,-304),(-3180,-299),(-3200,-309),(-3210,-331),(-3213,-353),(-3207,-374),(-3190,-388),(-3166,-395),(-3145,-411),(-3123,-431),(-3100,-446),(-3086,-463),(-3081,-485),(-3073,-512),(-3062,-544),(-3050,-570),(-3047,-592),(-3057,-613),(-3066,-634),(-3058,-654),(-3036,-657),(-3013,-664),(-3001,-682),(-2994,-705),(-2995,-726),(-3012,-741),(-3036,-749),(-3059,-761),(-3076,-779),(-3077,-802),(-3068,-826),(-3060,-850),(-3046,-868),(-3036,-888),(-3033,-912),(-3037,-937),(-3050,-960),(-3060,-983),(-3067,-1004),(-3080,-1022),(-3099,-1016),(-3110,-995),(-3118,-965),(-3121,-935),(-3125,-905),(-3129,-870),(-3130,-838),(-3126,-808),(-3118,-780),(-3109,-755),(-3108,-735)]
q=np.array(K[-1:]+J).T;tck,u=splprep(q,s=25,k=3);l=LineString(np.array(splev(np.linspace(0,1,4000),tck)).T)
P=K[:-1]+[l.interpolate(d).coords[0] for d in np.arange(0,l.length,2)]
json.dump(P,open('track6b.json','w'));B=LineString(P)
at=lambda x,y:round(B.project(Point(x,y)))
print('total',round(B.length),{n:at(*p) for n,p in dict(gate=(-3117,-218),estufa1=(-3130,-311),estufa2=(-3180,-299),ponte1=(-3207,-374),ponte2=(-3081,-470),sede=(-3095,-420),cascata=(-3040,-572),acude=(-3064,-845),fim=(-3069,-1009),lagoa=(-3166,-395)).items()})
