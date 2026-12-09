"""Extract unsuffixed Hebrew verb forms from a local OSHB checkout (CC BY 4.0)."""
from collections import Counter, defaultdict
from pathlib import Path
import re
import unicodedata as ud
import xml.etree.ElementTree as ET

STEMS = {'q': 'paal', 'p': 'piel', 'h': 'hifil', 'N': 'nifal', 't': 'hitpael', 'v': 'hitpael'}
NS = '{http://www.bibletechnologies.net/2003/OSIS/namespace}'

def clean(text):
    text = ud.normalize('NFKD', text).replace('\u05ba', '\u05b9')
    return ''.join(c for c in text if '\u05b0' <= c <= '\u05bc' or c in '\u05c1\u05c2\u05c7' or '\u05d0' <= c <= '\u05ea')

def extract(root, ids):
    forms = defaultdict(list)
    for path in sorted(Path(root).glob('*.xml')):
        for verse in ET.parse(path).iter(NS + 'verse'):
            for word in verse.iter(NS + 'w'):
                if word.get('type') == 'x-ketiv': continue
                morph = word.get('morph', '')
                if not morph.startswith('H'): continue
                codes = morph[1:].split('/')
                parts = (word.text or '').split('/')
                lemmas = word.get('lemma', '').split('/')
                if len(parts) != len(codes): continue
                for i, code in enumerate(codes):
                    if not code.startswith('V') or len(code) < 3 or code[1] not in STEMS: continue
                    if i + 1 != len(codes): continue # excludes pronominal/paragogic suffixes
                    match = re.match(r'(\d+)', lemmas[min(i, len(lemmas)-1)])
                    if not match or int(match[1]) not in ids: continue
                    strong = 1980 if int(match[1]) == 3212 else int(match[1]); stem = STEMS[code[1]]; tense = code[2]
                    kind = {'p':'past','i':'future','w':'vayyiqtol','v':'imperative','r':'present','c':'infinitive'}.get(tense)
                    if not kind: continue
                    tail = code[3:]
                    if kind == 'present':
                        if len(tail) != 3 or tail[2] != 'a': continue
                        key = tail[:2]
                    elif kind == 'infinitive': key = 'inf'
                    else:
                        if len(tail) != 3: continue
                        key = tail[0]+tail[2]+tail[1] if tail[1] == 'c' else tail # OSHB 1cs -> application's 1sc
                    text = clean(parts[i]); operation = 'Removed cantillation and meteg; normalized Hebrew presentation forms.'
                    if kind == 'vayyiqtol':
                        if i == 0 or codes[i-1] != 'C': continue
                        text = clean(parts[i-1]) + text
                    if kind == 'infinitive':
                        if i == 0 or not codes[i-1].startswith('R') or clean(parts[i-1]).replace('ְ','').replace('ִ','').replace('ַ','').replace('ָ','') != 'ל': continue
                        text = clean(parts[i-1]) + text
                    # Prefer non-pausal occurrences, then a frequent spelling. Preserve alternatives.
                    pausal = any(c in (word.text or '') for c in '\u0591\u05c3')
                    forms[(strong,stem,kind,key)].append({'form':text,'reference':verse.get('osisID'),'wordId':word.get('id'),'morphology':morph,'sourceLemma':word.get('lemma'),'pausal':pausal,'normalization':operation,'source':f'https://github.com/openscriptures/morphhb/blob/master/wlc/{path.name}'})
    return forms

def select(items):
    preferred = [x for x in items if not x['pausal']] or items
    counts = Counter(x['form'] for x in preferred)
    form = counts.most_common(1)[0][0]
    selected = next(x for x in preferred if x['form']==form)
    return selected, sorted(set(x['form'] for x in items)-{form})
