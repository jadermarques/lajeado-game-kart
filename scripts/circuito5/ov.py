import s3fs, pyarrow.dataset as ds, pyarrow.compute as pc, json, shapely,sys
from shapely.geometry import box
fs=s3fs.S3FileSystem(anon=True)
x0,x1,y0,y1=-52.025,-51.930,-29.490,-29.410
f=(pc.field('bbox','xmin')<x1)&(pc.field('bbox','xmax')>x0)&(pc.field('bbox','ymin')<y1)&(pc.field('bbox','ymax')>y0)
def get(th,ty,cols):
    return ds.dataset(f'overturemaps-us-west-2/release/2026-12-16.0/theme={th}/type={ty}/',filesystem=fs,format='parquet').to_table(filter=f,columns=cols).to_pylist()
def polys(w):
    g=shapely.from_wkb(w);return [g] if g.geom_type=='Polygon' else list(g.geoms) if g.geom_type=='MultiPolygon' else []
nm=lambda r:(r['names'] or {}).get('primary')
W=sys.argv[1]
if W=='roads':
    o=[]
    for r in get('transportation','segment',['geometry','subtype','class','names','access_restrictions','road_flags','road_surface','level_rules']):
        g=shapely.from_wkb(r['geometry'])
        if r['subtype']!='road':continue
        o.append(dict(p=[list(c[:2]) for c in g.coords],c=r['class'],n=nm(r),ar=r['access_restrictions'],fl=r['road_flags'],sf=r['road_surface'],lv=r['level_rules']))
elif W=='blds':
    o=[dict(p=[list(c[:2]) for c in g.exterior.coords],h=r['height'],f=r['num_floors'],n=nm(r),c=r['class']) for r in get('buildings','building',['geometry','height','num_floors','names','class']) for g in polys(r['geometry'])]
elif W=='places':
    o=[]
    for r in get('places','place',['geometry','names','taxonomy','addresses','confidence']):
        g=shapely.from_wkb(r['geometry']);o.append(dict(n=nm(r),p=[g.x,g.y],c=(r['taxonomy'] or {}).get('primary'),a=(r['addresses'] or [{}])[0].get('freeform'),q=r['confidence']))
else:
    o=[dict(p=[list(c[:2]) for c in g.exterior.coords],n=nm(r),c=r['class']) for r in get('base','water',['geometry','class','names']) for g in polys(r['geometry'])]
json.dump(o,open(W+'.json','w'),default=str);print(W,len(o))
