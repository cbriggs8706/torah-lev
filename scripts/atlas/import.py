import json
import sys,re
root=sys.argv[1]+'/'
a={r['friendly_id']:r for r in map(json.loads,open(root+'data/ancient.jsonl'))}
m={r['id']:r for r in map(json.loads,open(root+'data/modern.jsonl'))}
places=[]
for line in open('scripts/atlas/names.txt'):
    key,he,latin,tribes,alias,kind,note,*_=line.strip().split('|')+['']*5
    r=a.get(key) or a[key+' 1']
    name=re.sub(' [0-9]+$','',key)
    if name=='Beth-shan': name,alias='Beth-shean','Beth-shan'
    if key=='Succoth 2': name='Succoth (Egypt)'
    if key=='Dibon 1' and kind=='Camp': name='Dibon-gad'
    name={'Sin':'Wilderness of Sin','Libnah 2':'Libnah (wilderness)','Moab 2':'Plains of Moab','Abarim':'Mountains of Abarim','Red Sea 3':'Yam Suf'}.get(key,name)
    options=sorted(r['modern_associations'].items(),key=lambda x:-x[1]['score'])
    sites=[dict(site=v['name'],xy=list(map(float,m[k]['lonlat'].split(','))),score=v['score']) for k,v in options if k in m and m[k].get('lonlat')][:3]
    refs=[v['readable'] for v in r['verses']]
    refs=list(dict.fromkeys([v for v in refs if v.startswith(('Josh 2','Judg 18'))]+refs))
    places.append(dict(name=name,he=he,latin=latin,tribes=tribes.lower().split(),alias=alias,sites=sites,refs=refs[:3],source='ancient/'+r['id']+'/'+r['url_slug']))
    if kind: places[-1].update(kind=kind,note=note)
    assert sites and all(16<s['xy'][0]<58 and 14<s['xy'][1]<50 for s in sites), (name,sites)
json.dump(places,open('app/atlas/places.json','w'),ensure_ascii=False,indent=1)
