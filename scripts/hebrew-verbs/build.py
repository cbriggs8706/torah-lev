#!/usr/bin/env python3
"""Rebuild all chart JSON and row-level review records from curated principal parts.
Run with --corpus /path/to/morphhb/wlc once to refresh the pinned evidence snapshot.
Without --corpus the committed evidence snapshot is used (no network required).
"""
import argparse
from collections import Counter
import hashlib
import json
from pathlib import Path
import re
import sys
sys.path.insert(0,str(Path(__file__).parent))
from corpus import extract, clean
from paradigms import PRINCIPALS
from morphology import *

ROOT=Path(__file__).resolve().parents[2]
DATA=ROOT/'lib/data/hebrew/verbs'
DOCS=ROOT/'docs/hebrew-verbs'
TENSES={'past':'Past (Qatal)','present':'Present (Participle)','future':'Future (Yiqtol)','imperative':'Imperative','infinitive':'Infinitive','vayyiqtol':'Vayyiqtol (Biblical Narrative)'}
KEYS={'past':PAST_KEYS,'future':FUTURE_KEYS,'present':GENDERS,'imperative':GENDERS,'infinitive':['inf'],'vayyiqtol':NARRATIVE_KEYS}
STEMS=['paal','piel','hifil','hitpael','nifal','hufal','pual']

def write(p,data):
    p.parent.mkdir(parents=True,exist_ok=True)
    output=json.dumps(data,ensure_ascii=False,indent='\t')
    if DATA in p.parents:
        output=re.sub(r'\{\s*"(char|text)": ("(?:[^"\\]|\\.)*"),\s*"class": ("[^"]*")\s*\}',r'{ "\1": \2, "class": \3 }',output)
    p.write_text(output+'\n')
def introduced(v):return next(s for s in STEMS if v[s]!=210)

def import_evidence(corpus,verbs):
    raw=extract(corpus,set(PRINCIPALS)|{3212});evidence=[]
    for v in verbs:
        for tense,keys in KEYS.items():
            for key in keys:
                look='2'+key if tense=='imperative' else '3pc' if tense=='past' and key in ('3mp','3fp') else key
                items=raw.get((v['strongs'],introduced(v),tense,look),[])
                unique={}
                for item in sorted(items,key=lambda x:x['pausal']):
                    form=item['form'];unique.setdefault(form,{**item,'occurrences':sum(i['form']==form for i in items)})
                evidence.append({'strongs':v['strongs'],'stem':introduced(v),'tense':tense,'row':key,'forms':list(unique.values())})
    return evidence

# Root-specific corrections to productive patterns. These are principal allomorphs,
# not transformations inferred from a plain character edit distance.
OVERRIDES={
 1980:{'imperative':{'fs':'לְכִי','mp':'לְכוּ','fp':'לֵכְנָה'}},
 5414:{'past':{'1pc':'נָתַנּוּ'},'future':{'2fp':'תִּתֵּנָה','3fp':'תִּתֵּנָה'},'imperative':{'fp':'תֵּנָה'}},
 1288:{'present':{'ms':'מְבָרֵךְ','fs':'מְבָרֶכֶת','mp':'מְבָרְכִים','fp':'מְבָרְכוֹת'},'imperative':{'fs':'בָּרְכִי','mp':'בָּרְכוּ'}},
 1961:{'past':{'2mp':'הֱיִיתֶם','2fp':'הֱיִיתֶן'},'imperative':{'fs':'הֲיִי','mp':'הֱיוּ','fp':'הֱיֶינָה'},'present':{'ms':'הֹוֶה','fs':'הֹוָה','mp':'הֹוִים','fp':'הֹווֹת'}},
 2421:{'past':{'1sc':'חָיִיתִי','1pc':'חָיִינוּ','2mp':'חֲיִיתֶם','2fp':'חֲיִיתֶן'},'imperative':{'fs':'חֲיִי','mp':'חְיוּ','fp':'חְיֶינָה'},'present':{'ms':'חַי','fs':'חַיָּה','mp':'חַיִּים','fp':'חַיּוֹת'}},
 7812:{'past':{'1pc':'הִשְׁתַּחֲוֵינוּ'},'present':{'ms':'מִשְׁתַּחֲוֶה','fs':'מִשְׁתַּחֲוָה','mp':'מִשְׁתַּחֲוִים','fp':'מִשְׁתַּחֲווֹת'}},
 3372:{'future':{'2fs':'תִּירְאִי','3mp':'יִירְאוּ','2mp':'תִּירְאוּ','2fp':'תִּירֶאנָה','3fp':'תִּירֶאנָה'},'imperative':{'fs':'יִרְאִי','mp':'יִרְאוּ','fp':'יְרֶאנָה'}},
 7650:{'future':{'2fs':'תִּשָּׁבְעִי','3mp':'יִשָּׁבְעוּ','2mp':'תִּשָּׁבְעוּ'},'present':{'ms':'נִשְׁבָּע','fs':'נִשְׁבַּעַת','mp':'נִשְׁבָּעִים','fp':'נִשְׁבָּעוֹת'}},
 5046:{'future':{'2fp':'תַּגֵּדְנָה','3fp':'תַּגֵּדְנָה'}},
 7925:{'future':{'2fp':'תַּשְׁכֵּמְנָה','3fp':'תַּשְׁכֵּמְנָה'}},
 7993:{'future':{'2fp':'תַּשְׁלֵכְנָה','3fp':'תַּשְׁלֵכְנָה'}},
 935:{'future':{'2fp':'תָּבֹאנָה','3fp':'תָּבֹאנָה'},'imperative':{'fp':'בֹּאנָה'}},
 3045:{'imperative':{'fp':'דַּעְנָה'}},
 3205:{'vayyiqtol':{'3ms':'וַיֵּלֶד','3fs':'וַתֵּלֶד','3fp':'וַתֵּלַדְנָה'}},
 3201:{'past':{'1sc':'יָכֹלְתִּי','1pc':'יָכֹלְנוּ','2ms':'יָכֹלְתָּ','2fs':'יָכֹלְתְּ','2mp':'יְכָלְתֶּם','2fp':'יְכָלְתֶּן'},'future':{'3mp':'יוּכְלוּ','2mp':'תּוּכְלוּ','2fs':'תּוּכְלִי','2fp':'תּוּכַלְנָה','3fp':'תּוּכַלְנָה'}},
 3462:{'future':{'3mp':'יִישְׁנוּ','2mp':'תִּישְׁנוּ','2fs':'תִּישְׁנִי'}},
 5221:{'imperative':{'ms':'הַךְ','fs':'הַכִּי','mp':'הַכּוּ','fp':'הַכֶּינָה'}},
 6680:{'imperative':{'ms':'צַו','fs':'צַוִּי','mp':'צַוּוּ','fp':'צַוֶּינָה'}},
}
BASES={2029:'הָרָה',7489:'רַע',2421:'חָיָה'}
# Defective or semantically constrained paradigms: do not invent ordinary forms.
UNAVAILABLE={
 3190:{'past':'Biblical Qal יטב has no regular qatal paradigm; the past meaning normally uses the distinct root טוב.','present':'No standard Biblical Qal participial paradigm is established here.','infinitive':'A standard Biblical Qal infinitive for this defective paradigm has not been established.'},
 5066:{'past':'The Biblical perfect of this paradigm uses Nifal נִגַּשׁ; a Qal perfect is not supplied in this introduced-stem chart.','present':'No verified Qal active participle is supplied; do not substitute a Nifal form.'},
 3201:{'imperative':'Biblical יכל has no established ordinary imperative paradigm.','present':'יָכוֹל is adjectival; no verified Biblical active participle is supplied.','infinitive':'No verified Biblical infinitive construct with ל is supplied.'},
 3254:{'future':'The usual imperfect יוֹסִיף is Hifil; it is not inserted into this Qal chart.','imperative':'No verified Qal imperative paradigm is supplied.','infinitive':'No verified Qal infinitive construct with ל is supplied.','vayyiqtol':'The common narrative וַיֹּסֶף belongs to Hifil; no Qal replacement is invented.'},
 2029:{'present':'The common הָרָה is an adjective meaning pregnant; no verified participle paradigm is supplied.'},
}
SENSITIVE={7489:'Geminate רעע has competing contracted allomorphs; no unattested form is supplied without a verified paradigm.'}

def transliterate(form):
    # Readable academic consonant/vowel transliteration, no stress or cantillation.
    cons={'א':'ʾ','ב':'v','ג':'g','ד':'d','ה':'h','ו':'v','ז':'z','ח':'ḥ','ט':'ṭ','י':'y','כ':'kh','ל':'l','מ':'m','נ':'n','ס':'s','ע':'ʿ','פ':'f','צ':'ṣ','ק':'q','ר':'r','ש':'sh','ת':'t'}
    vowels={'ְ':'ə','ֱ':'ĕ','ֲ':'ă','ֳ':'ŏ','ִ':'i','ֵ':'e','ֶ':'e','ַ':'a','ָ':'a','ֹ':'o','ֻ':'u','ׇ':'o'}
    cs=clusters(form);out=''
    for i,(letter,marks) in enumerate(cs):
        c=letter.translate(FINAL)
        if c=='ו' and ('ּ' in marks and not any(v in marks for v in VOWELS)):
            out+='u';continue
        if c=='ו' and 'ֹ' in marks:out+='o';continue
        if c=='י' and not marks and i>0 and 'ִ' in cs[i-1][1]:continue
        if c=='ה' and i==len(cs)-1 and 'ּ' not in marks and not marks:continue
        if c=='א' and i>0 and not any(v in marks for v in VOWELS):continue
        value='s' if c=='ש' and 'ׂ' in marks else cons[c]
        if 'ּ' in marks:value={'ב':'b','כ':'k','פ':'p'}.get(c,value)
        # Final silent sheva is not pronounced; two final shevas are both silent.
        vm=''.join(vowels.get(v,'') for v in marks)
        if 'ְ' in marks and (i==len(cs)-1 or (i==len(cs)-2 and 'ְ' in cs[-1][1]) or (i>0 and 'ְ' not in cs[i-1][1] and i!=0)):vm=vm.replace('ə','')
        if c in 'חע' and i==len(cs)-1 and 'ַ' in marks:out+='a'+value
        else:out+=value+vm
    return out

PRONOUN={'1sc':'I','1pc':'we','2ms':'you (m. sg.)','2fs':'you (f. sg.)','2mp':'you (m. pl.)','2fp':'you (f. pl.)','3ms':'he','3fs':'she','3mp':'they (m.)','3fp':'they (f.)'}
def english(p,tense,key):
    if tense=='infinitive':return 'to '+p['english']
    if tense=='imperative':return p['english']+'! ('+{'ms':'m. sg.','fs':'f. sg.','mp':'m. pl.','fp':'f. pl.'}[key]+')'
    pron=PRONOUN.get(key,{'ms':'he','fs':'she','mp':'they (m.)','fp':'they (f.)'}.get(key,''))
    phrase=p['past'] if tense in ('past','vayyiqtol') else p['participle'] if tense=='present' else p['english']
    if tense=='present':phrase=('are ' if key.endswith('p') else 'is ')+phrase
    if tense=='future':phrase='will '+phrase
    if tense in ('past','vayyiqtol') and key not in ('1sc','3ms','3fs'):phrase=re.sub(r'\bwas\b','were',phrase)
    poss='my' if key=='1sc' else 'our' if key=='1pc' else 'your' if key.startswith('2') else 'her' if key in ('3fs','fs') else 'their' if key.endswith('p') or key in ('3mp','3fp') else 'his'
    phrase=phrase.replace('(his ', '('+poss+' ')
    reflexive={'I':'myself','we':'ourselves','he':'himself','she':'herself','they (m.)':'themselves','they (f.)':'themselves'}.get(pron,'yourselves' if key.endswith('p') else 'yourself')
    phrase=phrase.replace('oneself',reflexive)
    return ('and ' if tense=='vayyiqtol' else '')+pron+' '+phrase

def generate(v):
    p=PRINCIPALS[v['strongs']];strong=v['strongs'];stem=introduced(v);base=standalone(BASES.get(strong,v['verb']))
    fut=imperfect(p['future'],p['root'],stem)
    fut.update(OVERRIDES.get(strong,{}).get('future',{}))
    forms={'past':perfect(base,stem,p['root'],strong),'future':fut,'present':participles(base,p['root'],stem,p['future'],strong),'imperative':imperative(p['imperative'] if p['imperative']!='—' else 'יָכֹל',p['root'],stem,p['future']),'infinitive':{'inf':p['infinitive']},'vayyiqtol':narrative(fut,strong)}
    for tense,values in OVERRIDES.get(strong,{}).items():forms[tense].update(values)
    return p,base,forms

def adequately_pointed(form):
    cs=clusters(form)
    if not cs:return False
    if cs[-1][0]=='ו' and not cs[-1][1] and (len(cs)<2 or not any(v in cs[-2][1] for v in VOWELS-{'ְ'})):return False
    return any(v in m for c,m in cs for v in VOWELS) or any(c=='ו' and 'ּ' in m for c,m in cs)

def main():
    args=argparse.ArgumentParser();args.add_argument('--corpus',type=Path);opt=args.parse_args()
    verbs=json.loads((DATA/'index.json').read_text());assert set(PRINCIPALS)=={v['strongs'] for v in verbs}
    if opt.corpus:write(DOCS/'source-forms.json',import_evidence(opt.corpus,verbs))
    evidence=json.loads((DOCS/'source-forms.json').read_text())
    lookup={(x['strongs'],x['stem'],x['tense'],x['row']):x['forms'] for x in evidence}
    # Inventory is captured only once, before mutations, and remains a baseline.
    inventory=DOCS/'initial-inventory.json'
    if not inventory.exists():
        before=[]
        for f in sorted(DATA.glob('*/*.json')):
            tables=json.loads(f.read_text());counts=Counter(x['strongs'] for x in tables)
            for table in tables:
                v=next((v for v in verbs if v['strongs']==table['strongs']),None)
                before.append({'file':str(f.relative_to(ROOT)),'strongs':table['strongs'],'rows':len(table['rows']),'duplicate':counts[table['strongs']]>1,'introducedStem':introduced(v) if v else None,'misplaced':bool(v and introduced(v)!=f.parent.name),'original':table})
        write(inventory,before)
    out={(s,t):[] for s in sorted({introduced(v) for v in verbs}) for t in TENSES}
    review=[];bases=[];stats=Counter()
    for v in verbs:
        strong=v['strongs'];stem=introduced(v);p,base,generated=generate(v)
        bases.append({'strongs':strong,'stem':stem,'base':base,'root':p['root'],'family':family(p['root'],stem),'reference':f'https://www.blueletterbible.org/lexicon/h{strong}/wlc/wlc/0-1/','checks':['introduced-stem','masculine-base','family-classification'],'note':'Lexical masculine baseline; display entry is feminine.' if strong==2029 else ''})
        for tense,title in TENSES.items():
            rows=[]
            for key in KEYS[tense]:
                candidate=generated[tense][key];items=[x for x in lookup.get((strong,stem,tense,key),[]) if adequately_pointed(x['form'])]
                selected=next((x for x in items if standalone(x['form'])==standalone(candidate)),None)
                note=UNAVAILABLE.get(strong,{}).get(tense)
                if strong==2029 and key in ('2ms','2mp','3ms','3mp','ms','mp'):note='The introduced sense is female conception; a masculine form is not supplied.'
                if strong in SENSITIVE and not selected:
                    # Verified attested forms are allowed even when a productive
                    # paradigm is deliberately disabled for this irregular root.
                    if items:selected=sorted(items,key=lambda x:(x['pausal'],-x['occurrences']))[0];candidate=standalone(selected['form'])
                    else:note=SENSITIVE[strong]
                if selected and not note:status='attested';form=standalone(candidate)
                elif note:status='unavailable';form=''
                else:status='reconstructed';form=standalone(candidate)
                # Attested cells may use a canonical allomorph absent from the
                # principal parts (notably weak narratives). Keep its exact source.
                if not note and items and not selected:
                    selected=sorted(items,key=lambda x:(x['pausal'],-x['occurrences']))[0]
                    form=standalone(selected['form']);status='attested'
                    if selected['pausal']:note='Attested pausal form; vocalization reflects its Biblical context.'
                row={'number':key[1],'gender':key[0]} if tense in ('present','imperative') else {'person':key}
                row.update(hebrew=colour(form,base,p['root'],stem,tense,key),translit=[{'text':transliterate(form),'class':''}] if form else [],english=[{'text':english(p,tense,key),'class':''}] if form else [],status=status)
                if note:row['note']=note
                if strong==7812 and tense=='past' and key=='3ms':row['note']='Traditional Hitpael chart; this irregular worship paradigm is also classified as Hishtaphel.'
                if strong==1961 and tense=='present':row['note']='Rare participial paradigm; not the ordinary way to express present-tense “be”.'
                if strong==2421 and tense=='present':row['note']='Adjectival חַי forms express the present sense “living / alive”.'
                # Source variants remain in the evidence ledger; show only useful
                # alternate imperatives rather than every pausal/plene spelling.
                variants={6680:['צַוֵּה'],5221:['הַכֵּה'],935:['בֹּא'],1980:['לֵךְ']}
                if tense=='imperative' and key=='ms' and strong in (6680,5221,935):row['alternatives']=variants[strong]
                rows.append(row);stats[status]+=1
                review.append({'strongs':strong,'stem':stem,'chart':tense,'row':key,'form':form,'status':status,'base':base,'family':family(p['root'],stem),'checks':{'schema':True,'personGenderNumber':True,'morphologicalColouring':True,'corpusExactMatch':status=='attested','paradigmDerived':status=='reconstructed','expertReviewed':False},'source':selected if selected and status=='attested' else None,'grammar':'https://uhg.readthedocs.io/en/stable/stem_'+{'paal':'qal','piel':'piel','hifil':'hiphil','hitpael':'hithpael','nifal':'niphal'}[stem]+'.html','note':row.get('note'),'alternatives':row.get('alternatives',[])})
            out[(stem,tense)].append({'strongs':strong,'tense':title,'base':base,'rows':rows})
    for (stem,tense),tables in out.items():write(DATA/stem/(tense+'.json'),tables)
    for baseline in bases:
        samples=lookup.get((baseline['strongs'],baseline['stem'],'past','3ms'),[])
        match=next((x for x in samples if standalone(x['form'])==baseline['base']),None)
        baseline['status']='attested' if match else 'lexical'
        baseline['source']=match
        if baseline['strongs'] in (3190,5066):baseline['note']='Lexical comparison form only; a regular Biblical Qal perfect is not supplied in this chart.'
    write(DOCS/'bases.json',bases);write(DOCS/'review.json',review)
    reviews={(r['strongs'],r['stem'],r['chart'],r['row']):r for r in review}
    comparisons=[]
    for old in json.loads(inventory.read_text()):
        tense=Path(old['file']).stem
        for row in old['original']['rows']:
            key=row['gender']+row['number'] if tense in ('present','imperative') else row['person']
            replacement=reviews.get((old['strongs'],old['introducedStem'],tense,key))
            if replacement:
                new=next(r for t in out[(old['introducedStem'],tense)] if t['strongs']==old['strongs'] for r in t['rows'] if (r['gender']+r['number'] if tense in ('present','imperative') else r['person'])==key)
                comparisons.append({'strongs':old['strongs'],'originalFile':old['file'],'stem':old['introducedStem'],'chart':tense,'row':key,'relocated':old['misplaced'],'before':''.join(x['char'] for x in row['hebrew']),'after':replacement['form'],'changes':{'form':clean(''.join(x['char'] for x in row['hebrew']))!=replacement['form'],'color':row['hebrew']!=new['hebrew'],'transliteration':row['translit']!=new['translit'],'english':row['english']!=new['english']},'status':replacement['status'],'reference':replacement['source']['reference'] if replacement['source'] else None})
    write(DOCS/'existing-review.json',comparisons)
    write(DOCS/'summary.json',{'verbs':len(verbs),'charts':len(verbs)*6,'rows':sum(stats.values()),'statuses':dict(stats),'source':'Open Scriptures Hebrew Bible Project, CC BY 4.0; WLC text public domain','sourceURL':'https://github.com/openscriptures/morphhb','evidenceSHA256':hashlib.sha256((DOCS/'source-forms.json').read_bytes()).hexdigest(),'reviewLevel':'Corpus matches and explicit family paradigms; not an independent expert certification.'})
    print(json.dumps(dict(stats),indent=2))

if __name__=='__main__':main()
