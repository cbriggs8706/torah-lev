#!/usr/bin/env python3
"""Validate complete chart coverage, source provenance, metadata, and coloring."""
import hashlib
import json
from collections import Counter
from build import DATA,DOCS,KEYS,TENSES,STEMS,introduced,adequately_pointed
from morphology import clean,colour,standalone,clusters,VOWELS

def validate():
    verbs=json.loads((DATA/'index.json').read_text());index={v['strongs']:v for v in verbs}
    bases=json.loads((DOCS/'bases.json').read_text());base_map={(x['strongs'],x['stem']):x for x in bases}
    assert len(base_map)==len(bases)==len(verbs)==107,'One baseline required per introduced verb'
    review=json.loads((DOCS/'review.json').read_text());records={(r['strongs'],r['stem'],r['chart'],r['row']):r for r in review}
    assert len(records)==len(review)==3531,'Duplicate/missing review records'
    evidence=json.loads((DOCS/'source-forms.json').read_text());evidence_map={(x['strongs'],x['stem'],x['tense'],x['row']):x['forms'] for x in evidence}
    summary=json.loads((DOCS/'summary.json').read_text())
    assert summary['evidenceSHA256']==hashlib.sha256((DOCS/'source-forms.json').read_bytes()).hexdigest()
    seen=set();statuses=Counter()
    for file in sorted(DATA.glob('*/*.json')):
        assert file.stem in TENSES and file.parent.name in STEMS,f'Unexpected chart: {file}'
        tables=json.loads(file.read_text());ids=[t['strongs'] for t in tables]
        expected={v['strongs'] for v in verbs if introduced(v)==file.parent.name}
        assert len(ids)==len(set(ids)) and set(ids)==expected,f'Wrong coverage: {file}'
        for table in tables:
            strong=table['strongs'];stem=file.parent.name;tense=file.stem;baseline=base_map[(strong,stem)]
            assert table['tense']==TENSES[tense] and table['base']==baseline['base']
            keys=[r['gender']+r['number'] if tense in ('present','imperative') else r['person'] for r in table['rows']]
            assert keys==KEYS[tense],f'Wrong rows: {strong} {tense}'
            for key,row in zip(keys,table['rows']):
                ident=(strong,stem,tense,key);seen.add(ident);record=records[ident]
                form=''.join(p['char'] for p in row['hebrew']);status=row['status'];statuses[status]+=1
                assert form==clean(form),f'Non-normalized form: {ident}'
                assert status in ('attested','reconstructed','unavailable')
                assert record['status']==status and record['form']==form
                assert all(p['class'] in ('','text-red-500') and len(p['char'])==1 for p in row['hebrew'])
                assert row['hebrew']==colour(form,baseline['base'],baseline['root'],stem,tense,key),f'Color drift: {ident}'
                if status=='unavailable':
                    assert not form and not row['translit'] and not row['english'] and row.get('note'),f'Unexplained missing form: {ident}'
                else:
                    assert form and row['translit'] and row['english'] and adequately_pointed(form)
                    assert all(sum(v in VOWELS for v in m)<=1 for c,m in clusters(form)),f'Conflicting vowel marks: {ident}'
                    assert not any(x=='ּ' and c in 'אהחרע' for c,m in clusters(form) for x in m),f'Guttural dagesh: {ident}'
                if status=='attested':
                    source=record['source'];assert source and source['reference'] and source['wordId']
                    assert source in evidence_map[ident],f'Missing source record: {ident}'
                    assert standalone(source['form'])==form,f'Source mismatch: {ident}'
                if tense=='past' and key=='3ms' and form==baseline['base']:
                    assert all(not p['class'] for p in row['hebrew']),f'Base should be black: {ident}'
    assert seen==set(records),'Missing chart files'
    assert dict(statuses)==summary['statuses']
    print(f'Validated {len(verbs)} verbs, {len(verbs)*6} charts, {len(seen)} cells: {dict(statuses)}')
    return True

if __name__=='__main__':validate()
