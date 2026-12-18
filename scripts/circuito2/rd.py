import s3fs, pyarrow.dataset as ds, pyarrow.compute as pc, json, shapely
fs=s3fs.S3FileSystem(anon=True)
x0,x1,y0,y1=-51.976,-51.946,-29.476,-29.443
def q(theme,cols):
    d=ds.dataset('overturemaps-us-west-2/release/2026-12-16.0/'+theme,filesystem=fs,format='parquet')
    f=(pc.field('bbox','xmin')<x1)&(pc.field('bbox','xmax')>x0)&(pc.field('bbox','ymin')<y1)&(pc.field('bbox','ymax')>y0)
    return d,d.to_table(filter=f,columns=[c for c in cols if c in d.schema.names])
d,t=q('theme=transportation/type=segment/',['id','geometry','names','class','subtype','access_restrictions','road_flags','level_rules','connectors'])
print(d.schema.names)
out=[]
for r in t.to_pylist():
    if r['subtype']!='road':continue
    g=shapely.from_wkb(r['geometry'])
    out.append({'id':r['id'],'c':r['class'],'n':(r['names'] or {}).get('primary'),'p':[[round(a,7),round(b,7)] for a,b in g.coords],'ar':r.get('access_restrictions'),'rf':r.get('road_flags')})
json.dump(out,open('roads.json','w'),default=str);print('roads',len(out))
d,t=q('theme=buildings/type=building/',['geometry','height','num_floors','class','names'])
out=[]
for r in t.to_pylist():
    g=shapely.from_wkb(r['geometry']);gs=[g] if g.geom_type=='Polygon' else list(g.geoms)
    for p in gs:out.append({'p':[[round(a,7),round(b,7)] for a,b in p.exterior.coords],'h':r.get('height'),'f':r.get('num_floors'),'c':r.get('class'),'n':(r.get('names') or {}).get('primary')})
json.dump(out,open('blds.json','w'));print('blds',len(out))
