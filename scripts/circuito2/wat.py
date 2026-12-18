import s3fs, pyarrow.dataset as ds, pyarrow.compute as pc, json, shapely
from shapely.geometry import box
fs=s3fs.S3FileSystem(anon=True)
x0,x1,y0,y1=-51.965,-51.935,-29.485,-29.455
d=ds.dataset('overturemaps-us-west-2/release/2026-12-16.0/theme=base/type=water/',filesystem=fs,format='parquet')
f=(pc.field('bbox','xmin')<x1)&(pc.field('bbox','xmax')>x0)&(pc.field('bbox','ymin')<y1)&(pc.field('bbox','ymax')>y0)
t=d.to_table(filter=f,columns=['geometry','subtype','class','names'])
B=box(x0,y0,x1,y1);out=[]
for r in t.to_pylist():
    g=shapely.from_wkb(r['geometry']).intersection(B)
    if g.is_empty or g.geom_type not in('Polygon','MultiPolygon'):continue
    for p in ([g] if g.geom_type=='Polygon' else g.geoms):
        p=p.simplify(0.00003)
        q=[];[q.extend([round((a+51.965)*96927,1),round((-29.462-b)*110540,1)]) for a,b in p.exterior.coords]
        out.append(q);print(r['subtype'],r['class'],(r['names'] or {}).get('primary'),len(q)//2,round(p.area*1e10))
json.dump(out,open('water.json','w'))
