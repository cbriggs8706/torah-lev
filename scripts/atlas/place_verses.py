"""Build per-entry Hebrew readings from OpenBible and OSHB WLC data.

Run from the repository root with Bible-Geocoding-Data and morphhb/wlc paths.
"""
import json
import re
import sys
import xml.etree.ElementTree as ET
from collections import defaultdict
from pathlib import Path

geo, wlc = map(Path, sys.argv[1:])
dest = Path('public/atlas/pesukim')
dest.mkdir(parents=True, exist_ok=True)
records = {r['id']:r for r in map(json.loads, (geo/'data/ancient.jsonl').open())}
by_name = {r['friendly_id']:r for r in records.values()}
# Preserve distinct identifications such as Succoth in Egypt vs. Transjordan.
places = json.loads(Path('app/atlas/places.json').read_text())
sources = {re.sub('[()]','',p['name']).lower().replace(' ','-'):records[p['source'].split('/')[1]] for p in places}
world = Path('app/atlas/world.ts').read_text()
for slug, key in re.findall(r"id: '([^']+)',[^{}]*?source: 'ancient/([^/]+)/",world):
    sources[slug] = records[key]
features = {
    'mediterranean-sea':'Great Sea','dead-sea':'Salt Sea','sea-of-galilee':'Sea of Galilee',
    'jordan-river':'Jordan','negev':'Negeb','gilead':'Gilead 1','bashan':'Bashan',
    'arnon':'Arnon','jabbok':'Jabbok','sharon-plain':'Sharon 1',
    'jezreel-valley':'Valley of Jezreel','jordan-valley':'Jordan Valley',
}
sources.update({slug:by_name[name] for slug,name in features.items()})
# These selected references are already in Hebrew numbering.
selected = {'judean-wilderness':['Ps.63.1','Judg.1.16']}
tribes = dict(judah='Josh.15.1',simeon='Josh.19.1',benjamin='Josh.18.11',
    dan='Josh.19.40',ephraim='Josh.16.5',manasseh='Josh.17.1',reuben='Josh.13.15',
    gad='Josh.13.24',issachar='Josh.19.17',zebulun='Josh.19.10',asher='Josh.19.24',
    naphtali='Josh.19.32',levi='Josh.21.1',joseph='Josh.16.1')
selected.update({'tribe-'+slug:[ref] for slug,ref in tribes.items()})

# OpenBible indexes English chapter and verse numbers. Convert before lookup.
mapping = defaultdict(list)
for node in ET.parse(wlc/'VerseMap.xml').iter():
    if 'kjv' in node.attrib:
        mapping[node.get('kjv').split('!')[0]].append(node.get('wlc').split('!')[0])
hebrew = {}
books = set()
for path in sorted(wlc.glob('*.xml')):
    if path.stem == 'VerseMap':
        continue
    books.add(path.stem)
    for verse in ET.parse(path).iter():
        if not verse.tag.endswith('}verse'):
            continue
        words = []
        for part in verse:
            if part.tag.endswith('}w') and part.text:
                words.append(' '+part.text.replace('/',''))
            elif part.get('type') in {'x-maqqef','x-sof-pasuq','x-paseq'}:
                words.append(part.text)
        hebrew[verse.get('osisID')] = ''.join(words).strip().replace('־ ','־').replace('׀',' ׀')

for slug,record in sources.items():
    refs = []
    related = [record]
    if slug == 'babylon':
        related.append(by_name['Babel'])
    for verse in sorted((v for r in related for v in r['verses']),key=lambda v:v['sort']):
        if sum(verse['instance_types'].get(k,0) for k in ('name','partial','combined')) < 5:
            continue
        key = verse['osis']
        if key.split('.')[0] not in books:
            continue
        refs.extend(mapping.get(key,[key]))
    # Psalm headings can be a separate verse in Hebrew. The Gath mention
    # is in the heading, not the first line of the prayer.
    if slug == 'gath':
        refs = ['Ps.56.1' if key == 'Ps.56.2' else key for key in refs]
    # Exclude passages that translations identify only by inference.
    literal = {'jerusalem':'ירושל|יבוס','egypt':'מצרי|מצרא|מצור',
               'euphrates':'פרת','jordan-river':'ירד[ןנ]','dibon-gad':'גד',
               'nile':'יאר|יאור|שחר|שחור','brook-of-egypt':'מצרי'}
    if slug in literal:
        refs = [key for key in refs if re.search(literal[slug],re.sub('[^א-ת]','',hebrew[key]))]
    selected[slug] = list(dict.fromkeys(refs))

for slug,refs in selected.items():
    assert refs,slug
    for key in refs:
        assert hebrew.get(key), (slug,key)
    rows = [[key,hebrew[key]] for key in refs if hebrew.get(key)]
    (dest/(slug+'.json')).write_text(json.dumps(rows, ensure_ascii=False,indent=1)+'\n')
print(len(selected),sum(map(len,selected.values())))
