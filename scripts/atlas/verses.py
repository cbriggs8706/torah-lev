"""Extract the Hebrew text of Bamidbar 33:3–49 from OSHB wlc/Num.xml."""
import json
import re
import sys
import xml.etree.ElementTree as ET

verses = {}
for node in ET.parse(sys.argv[1]).iter():
    match = re.fullmatch(r'Num\.33\.(\d+)', node.get('osisID', ''))
    if not match or not 3 <= int(match[1]) <= 49:
        continue
    words = []
    for part in node:
        if part.tag.endswith('}w'):
            words.append(' ' + part.text.replace('/', ''))
        elif part.get('type') in {'x-maqqef', 'x-sof-pasuq', 'x-paseq'}:
            words.append(part.text)
    verses[int(match[1])] = ''.join(words).strip().replace('־ ', '־').replace('׀', ' ׀')

assert list(verses) == list(range(3, 50))
assert all(text.endswith('׃') for text in verses.values())
with open('app/atlas/bamidbar33.json', 'w', encoding='utf-8') as output:
    json.dump(verses, output, ensure_ascii=False, indent=2)
