import s3fs, pyarrow.dataset as ds, pyarrow.compute as pc, json, shapely
fs=s3fs.S3FileSystem(anon=True)
base='overturemaps-us-west-2/release/2026-12-16.0/theme=places/type=place/'
x0,x1,y0,y1=-52.03,-51.93,-29.50,-29.42
d=ds.dataset(base,filesystem=fs,format='parquet')
f=(pc.field('bbox','xmin')<x1)&(pc.field('bbox','xmax')>x0)&(pc.field('bbox','ymin')<y1)&(pc.field('bbox','ymax')>y0)
t=d.to_table(filter=f,columns=['geometry','names','basic_category'])
out=[]
for r in t.to_pylist():
    g=shapely.from_wkb(r['geometry']);nm=(r['names'] or {}).get('primary')
    out.append([nm,round(g.y,6),round(g.x,6),r['basic_category']])
json.dump(out,open('places.json','w'))
print(len(out))
for o in out:
    if o[0] and any(k in o[0].lower() for k in ['fruki','havan','mcdonald','galo','desco','faleiro','benoit','lyall','ponte']):print(o)
