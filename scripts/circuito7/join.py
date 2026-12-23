import json,math
a1=json.load(open('a1.json'));a2=json.load(open('a2.json'));b=json.load(open('b.json'))
R=lambda p:(round(p[0]),round(p[1]))
i=[R(p) for p in a1].index((-246,373));A=a1[:i]
park=[(-278,299),(-300,298),(-355,307),(-368,325),(-385,338),(-408,339),(-430,345),(-480,357),(-524,365),(-512,408),(-497,433)]
L=[p for p in a2 if R(p) not in {(-243,380),(-306,639),(628,858)}]
r=[R(p) for p in L]
def cut(L,frm,to,extra=()):  # remove tudo entre a 1a ocorrencia de frm e a ultima de to
    r=[R(p) for p in L];i=r.index(frm);j=len(r)-1-r[::-1].index(to);return L[:i+1]+list(extra)+L[j:]
i=r.index((-233,405));L=L[:r.index((-244,378))+1]+L[i:]
L=[p for p in L if R(p)!=(-151,606)] if False else L
# Júlio May ate a Sao Sebastiao: sem o esporao
r=[R(p) for p in L];i=r.index((-212,632));j=r.index((-253,699));L=L[:i+1]+[(-268,650)]+L[j:]
L=cut(L,(531,891),(554,864)) if False else L
r=[R(p) for p in L];i=r.index((531,891));j=r.index((554,864));L=L[:i+1]+L[j:]
r=[R(p) for p in L];i=r.index((437,456));j=len(r)-1-r[::-1].index((437,456));L=L[:i]+L[j:]
r=[R(p) for p in L];i=r.index((-244,-232));j=len(r)-1-r[::-1].index((-244,-232));L=L[:i]+[(-250,-236)]+L[j+1:]
r=[R(p) for p in L];k=r.index((-46,-1123))
marg=[(-60,-1160),(-100,-1192),(-180,-1203),(-212,-1218),(-228,-1236),(-229,-1258),(-224,-1280),(-231,-1296),(-247,-1305),(-275,-1322)]
# atravessa o shopping inteiro no comprimento (197 m), sai na ponta oeste e volta pela Frederico Schardong Filho
mall=[(-293,-1334),(-455,-1442),(-473,-1454),(-484,-1468),(-479,-1483),(-464,-1489),(-440,-1489),(-410,-1493),(-375,-1496),(-345,-1482),(-312,-1460)]
B=[p for p in b if R(p) not in {(-214,-1400),(-103,-1694),(101,-1591),(101,-1590),(102,-1587),(101,-1582)}][2:]
r=[R(p) for p in B];i=r.index((733,-1055));j=len(r)-1-r[::-1].index((733,-1055));B=B[:i]+B[j:]
kk=[R(p) for p in B].index((-215,-1394));B=B[:kk-1]+[(-243,-1410),(-228,-1404),(-218,-1407),(-211,-1418)]+B[kk+1:]
kk=[R(p) for p in B].index((1135,-688));B=B[:kk+1]+[(1118,-658),(1116,-644),(1128,-631),(1145,-621),(1160,-617),(1173,-621),(1192,-640),(1208,-661),(1226,-685),(1238,-684),(1248,-672),(1249,-655),(1244,-645),(1256,-634),(1262,-626),(1254,-607),(1242,-586)]
T=A+park+L[1:k+1]+marg+mall+B
T=[tuple(p) for p in T];U=[T[0]]
for p in T[1:]:
    if math.dist(p,U[-1])>2:U.append(p)
i=[R(p) for p in U].index((-497,433));print([R(p) for p in U[i-2:i+8]])
json.dump(U,open('track7n.json','w'));print(len(U),sum(math.dist(a,b) for a,b in zip(U,U[1:])))
for a,b_,c in zip(U,U[1:],U[2:]):
    t=math.degrees(abs((math.atan2(c[1]-b_[1],c[0]-b_[0])-math.atan2(b_[1]-a[1],b_[0]-a[0])+math.pi)%(2*math.pi)-math.pi))
    if t>100:print('curva',R(b_),round(t))
