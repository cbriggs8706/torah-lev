# Run with Natural Earth 10m land GeoJSON and basemap-data shadedrelief.jpg
import sys,json,numpy as np
from shapely.geometry import shape,box,mapping
from shapely.ops import unary_union
from PIL import Image,ImageDraw
from scipy.ndimage import map_coordinates
bounds=box(26,24,45,40)
land=unary_union([shape(f['geometry']).intersection(bounds) for f in json.load(open(sys.argv[1]))['features']]).simplify(.004)
json.dump(mapping(land),open('app/atlas/coast.json','w'),separators=(',',':'))
def merc(y):return np.degrees(np.arcsinh(np.tan(np.radians(y))))
w=2400
h=round((merc(40)-merc(24))*w/19)
def px(x,y):return ((x-26)*w/19,(merc(40)-merc(y))*w/19)
mask=Image.new('L',(w,h))
draw=ImageDraw.Draw(mask)
for p in land.geoms: draw.polygon([px(*pt) for pt in p.exterior.coords],fill=255)
img=Image.open(sys.argv[2]).convert('L').crop((6170,1490,6760,1990))
y=np.degrees(np.arctan(np.sinh(np.radians(np.linspace(merc(40),merc(24),h)))))
v=map_coordinates(np.array(img,dtype=float),np.meshgrid((90-y)*30-1490.5,np.linspace(9.5,579.5,w),indexing='ij'))
print(np.percentile(v,[10,50,90]))
noise=np.random.default_rng(4).normal(0,3,v.shape)
shade=np.clip((v-190)*.84,-68,32)+noise
from scipy.ndimage import gaussian_filter
sea=gaussian_filter(np.array(mask,dtype=float),18)/255
base=np.where(np.array(mask)[:,:,None]>0,[225,208,169]+shade[:,:,None],[127,177,190]+(sea*86+noise)[:,:,None])
Image.fromarray(base.clip(0,255).astype('uint8')).save('public/atlas/relief.webp',quality=88)
