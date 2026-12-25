"""Run with Natural Earth 10m land GeoJSON and basemap-data shadedrelief.jpg."""
import json
import sys

import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, map_coordinates
from shapely.geometry import box, mapping, shape
from shapely.ops import unary_union

# Include context beyond the gazetteer for portrait and landscape overviews.
west, south, east, north = 16, 14, 58, 50
bounds = box(west, south, east, north)
land = unary_union([
    shape(f['geometry']).intersection(bounds)
    for f in json.load(open(sys.argv[1]))['features']
]).simplify(.004)
json.dump(mapping(land), open('app/atlas/coast.json', 'w'), separators=(',', ':'))


def merc(y):
    return np.degrees(np.arcsinh(np.tan(np.radians(y))))


width = 3200
scale = width / (east - west)
height = round((merc(north) - merc(south)) * scale)
mask = Image.new('L', (width, height))
draw = ImageDraw.Draw(mask)
for p in land.geoms:
    draw.polygon([((x-west)*scale, (merc(north)-merc(y))*scale)
                  for x, y in p.exterior.coords], fill=255)

img = Image.open(sys.argv[2]).convert('L')
pixels = img.width / 360
y = np.degrees(np.arctan(np.sinh(np.radians(np.linspace(merc(north), merc(south), height)))))
x = np.linspace(west, east, width)
v = map_coordinates(np.array(img), np.meshgrid((90-y)*pixels-.5, (180+x)*pixels-.5,
                    indexing='ij'), output=np.float32)
noise = np.random.default_rng(4).normal(0, 3, v.shape).astype(np.float32)
shade = np.clip((v-190)*.84, -68, 32)+noise
sea = gaussian_filter(np.array(mask, dtype=np.float32), 11)/255
base = np.where(np.array(mask)[:, :, None] > 0,
                [225, 208, 169]+shade[:, :, None],
                [127, 177, 190]+(sea*86+noise)[:, :, None])
Image.fromarray(base.clip(0, 255).astype('uint8')).save('public/atlas/relief.webp', quality=85)
