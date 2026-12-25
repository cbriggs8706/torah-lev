"""Clip Natural Earth 10m river centerlines to the Biblical World map."""
import json
import sys
from shapely.geometry import box, mapping, shape
from shapely.ops import unary_union

names = {
    'nile': ['Nile', 'Rosetta Branch', 'Damietta Branch'],
    'euphrates': ['Firat', 'Al Furat', 'Euphrates'],
    'tigris': ['Dicle', 'Tigris'],
}
features = json.load(open(sys.argv[1]))['features']
rivers = {}
for key, aliases in names.items():
    segments = [shape(f['geometry']) for f in features if f['properties']['name'] in aliases]
    river = unary_union(segments).intersection(box(16, 14, 58, 50)).simplify(.004)
    assert river.is_valid and not river.is_empty
    rivers[key] = mapping(river)
json.dump(rivers, open('app/atlas/rivers.json', 'w'), separators=(',', ':'))
