"""Editorial sketches in longitude, latitude. Shared edges run west to east."""
import json
from shapely.geometry import Polygon,shape,mapping
from shapely.ops import unary_union
land=shape(json.load(open('app/atlas/coast.json')))
jordan=[(35.543,31.76),(35.55,31.84),(35.52,31.92),(35.55,32.02),(35.56,32.10),(35.55,32.18),(35.57,32.26),(35.56,32.36),(35.57,32.45),(35.55,32.53),(35.57,32.6),(35.57,32.71)]
dead=[(35.51,31.76),(35.46,31.73),(35.45,31.64),(35.4,31.57),(35.39,31.49),(35.35,31.39),(35.36,31.33),(35.39,31.26),(35.37,31.14),(35.44,31.06),(35.51,31.1),(35.55,31.24),(35.49,31.31),(35.51,31.35),(35.56,31.35),(35.58,31.47),(35.58,31.56),(35.56,31.7),(35.58,31.75),jordan[0]]
lake=[jordan[-1],(35.54,32.73),(35.53,32.79),(35.51,32.82),(35.53,32.87),(35.57,32.89),(35.61,32.89),(35.65,32.86),(35.64,32.8),(35.61,32.73)]
water=unary_union([Polygon(dead),Polygon(lake)])
rivers=[jordan,[(35.61,32.89),(35.62,32.94),(35.62,33.02),(35.59,33.08),(35.61,33.18),(35.65,33.25)],
[jordan[5],(35.63,32.19),(35.69,32.18),(35.76,32.21),(35.83,32.19),(35.92,32.2),(36.05,32.14),(36.09,32.06),(36,31.97),(35.93,31.95)],
[(35.58,31.47),(35.66,31.45),(35.72,31.48),(35.8,31.46),(35.85,31.44),(35.94,31.46),(36.05,31.42)],
[(35.57,32.65),(35.65,32.68),(35.69,32.65),(35.76,32.66),(35.85,32.71),(35.91,32.7),(36.1,32.74)]]
json.dump(dict(lakes=mapping(water),rivers=rivers),open('app/atlas/water.json','w'))
features=[]
def add(name,points):
    area=Polygon(points).intersection(land).difference(water)
    if area.geom_type=='MultiPolygon':area=max(area.geoms,key=lambda x:x.area)
    assert area.is_valid
    for f in features:
        other=f['properties']['id']
        overlap=area.intersection(shape(f['geometry'])).area
        if name=='simeon' and other=='judah':assert abs(overlap-area.area)<1e-8
        else:assert overlap<1e-8,(name,other,overlap)
    features.append(dict(type='Feature',properties=dict(id=name),geometry=mapping(area)))
south=[(34,31.8),(34.85,31.78),(34.96,31.75),(35.1,31.81),(35.16,31.79),(35.22,31.77),(35.28,31.78),(35.38,31.75),jordan[0]]
add('judah',south+[(35.46,31.1),(35.29,30.91),(35,30.8),(34.64,30.57),(34.48,30.75),(34.38,31.04),(34.13,31.34)])
add('simeon',[(34.46,31.25),(34.62,31.44),(34.85,31.37),(35.04,31.25),(35,31.09),(34.77,30.94),(34.56,31.07)])
north=[(34,32.11),(34.89,32.06),(34.93,31.96),(34.91,31.89),(35.05,31.88),(35.15,31.92),(35.24,31.94),(35.37,31.93),jordan[2]]
add('dan',north[:5]+south[3::-1])
add('benjamin',north[4:]+jordan[1::-1]+south[-2:2:-1])
kanah=[(34,32.4),(34.88,32.3),(35.04,32.19),(35.17,32.16),(35.27,32.22),(35.36,32.17),(35.46,32.14),jordan[4]]
add('ephraim',kanah+[jordan[3]]+north[::-1])
valley=[(34,32.72),(35,32.68),(35.1,32.61),(35.2,32.53),(35.31,32.46),(35.44,32.45),jordan[8]]
add('manasseh',valley+jordan[7:4:-1]+kanah[::-1])
tabor=[valley[2],(35.22,32.65),(35.32,32.66),(35.39,32.69),(35.48,32.73),jordan[-1]]
add('issachar',tabor+jordan[-2:8:-1]+valley[:1:-1])
z=[valley[2],(35.14,32.74),(35.18,32.82),(35.26,32.86),(35.37,32.83),(35.42,32.77),tabor[3]]
add('zebulun',z+tabor[2:0:-1])
a=z[:4]+[(35.29,32.99),(35.39,33.1),(35.44,33.24),(35.55,33.42)]
add('asher',valley[:2]+a+[(35.32,33.56),(34,33.56)])
add('naphtali',a[3:]+[(35.73,33.3),(35.64,33.14),(35.62,32.95),(35.61,32.89),jordan[-1]]+tabor[4:2:-1]+z[-2:3:-1])
h=[jordan[2],(35.66,31.95),(35.79,31.86),(35.95,31.83)]
add('reuben',h+[(36,31.65),(35.94,31.46)]+rivers[3][-3::-1]+[jordan[0],jordan[1]])
g=[jordan[9],(35.69,32.56),(35.8,32.5),(35.92,32.57),(36.09,32.56)]
add('gad',g+[(36.15,32.32),(35.95,32.14),(35.83,32.04),(35.83,31.93)]+h[::-1]+jordan[3:9])
add('manasseh',g+[(36.45,32.55),(36.72,32.48),(36.65,32.86),(36.32,33.08),(36,33.13),(35.73,33.3),(35.64,33.14),(35.62,32.95),(35.61,32.89)]+jordan[:9:-1])
assert not unary_union([shape(f['geometry']) for f in features]+[water]).interiors
json.dump(dict(type='FeatureCollection',features=features),open('app/atlas/borders.json','w'))
