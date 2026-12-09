"""Biblical Hebrew family inflection and morphological (not text-diff) highlighting."""
import re
import unicodedata as ud
from corpus import clean

VOWELS = set('ְֱֲֳִֵֶַָׇֹֻ')
FINAL = str.maketrans('ךםןףץ','כמנפצ')
FINISH = str.maketrans('כמנפצ','ךםןףץ')
GUT = 'אהחע'
BEGAD = 'בגדכפת'

def clusters(text):
    result=[]
    for c in clean(text):
        if '\u05d0' <= c <= '\u05ea': result.append([c,''])
        elif result: result[-1][1]+=c
    return result

def text(cs): return ''.join(c+''.join(sorted(set(m),key=ud.combining)) for c,m in cs)
def clone(cs): return [x[:] for x in cs]
def vowel(cs,i,v): cs[i][1]=''.join(c for c in cs[i][1] if c not in VOWELS)+v

def finalise(cs):
    cs=clone(cs)
    for i,c in enumerate(cs):
        normal=c[0].translate(FINAL)
        c[0]=normal.translate(FINISH) if i==len(cs)-1 else normal
    if cs and cs[-1][0]=='ך' and not any(v in cs[-1][1] for v in VOWELS):cs[-1][1]+='ְ'
    return text(cs)

def standalone(form):
    cs=clusters(form)
    if not cs:return ''
    c,m=cs[0]
    m=m.replace('ּ','')
    if c.translate(FINAL) in BEGAD:m+='ּ'
    cs[0][1]=m
    for item in cs:
        if 'ְ' in item[1] and item[0] in 'ישׂשׁק':item[1]=item[1].replace('ּ','')
    return finalise(cs)

def root_letters(root): return [c for c,m in clusters(root)]
def root_units(root): return [c+''.join(x for x in m if x in 'ׁׂ') for c,m in clusters(root)]

def family(root,stem):
    r=root_letters(root)
    if stem=='hitpael':return 'irregular-hishtaphel'
    if stem=='hifil':return 'hifil-III-he' if r[-1]=='ה' else 'hifil'
    if stem=='nifal':return 'nifal-III-guttural'
    if stem=='piel':return 'piel-III-he' if r[-1]=='ה' else 'piel-II-resh' if r[1]=='ר' else 'piel'
    if r[1]==r[2]:return 'geminate'
    if r[-1]=='ה':return 'III-he'
    if r[1] in 'וי':return 'hollow'
    if r[-1]=='א':return 'III-aleph'
    if r[0]=='נ':return 'I-nun'
    if r[0]=='י':return 'I-yod'
    if any(c in GUT for c in r):return 'guttural'
    return 'strong'

def attach_stem(base,stem,root,kind):
    cs=clusters(base);r=root_letters(root);f=family(root,stem)
    if f=='hollow' or (len(cs)==2 and stem=='paal'):
        if kind in ('consonantal','reduced'):vowel(cs,0,'ַ');vowel(cs,-1,'ְ')
        elif kind=='reduced':pass
        return finalise(cs)
    if r[-1]=='ה':
        cs=cs[:-1]
        if kind in ('consonantal','reduced'):
            vowel(cs,-1,'ֵ' if stem in ('hifil','hitpael') else 'ִ');cs+=clusters('י')
        elif kind=='feminine':
            vowel(cs,-1,'ְ');cs+=clusters('תָ')
        else:vowel(cs,-1,'')
        if kind=='reduced' and stem=='paal':pass
        return finalise(cs)
    if kind=='consonantal':
        if stem=='piel':vowel(cs,-2,'ַ')
        if stem=='hifil':
            # Hiphil long i contracts to a before consonantal endings.
            if len(cs)>2 and cs[-2][0]=='י':cs.pop(-2)
            vowel(cs,-2,'ַ')
        vowel(cs,-1,'' if r[-1]=='א' else 'ְ')
        if stem=='paal' and r[-1]=='א':vowel(cs,-2,'ֵ' if 'ֵ' in ''.join(m for c,m in clusters(base)) else 'ָ')
        elif stem=='paal' and r[-1]!='א' and any(x in cs[-2][1] for x in 'ֵֹ'):vowel(cs,-2,'ַ')
    elif kind in ('vocalic','feminine'):
        if stem!='hifil':vowel(cs,-2,'ֲ' if cs[-2][0] in GUT else 'ְ')
        vowel(cs,-1,'')
    elif kind=='reduced':
        cs=clusters(attach_stem(base,stem,root,'consonantal'))
        if stem=='paal':
            vowel(cs,0,'ֲ' if cs[0][0] in GUT else 'ְ')
            if cs[1][0] in GUT and len(cs)==3:vowel(cs,1,'ֶ')
    return finalise(cs)

PAST_KEYS=['1sc','1pc','2ms','2fs','2mp','2fp','3ms','3fs','3mp','3fp']
FUTURE_KEYS=PAST_KEYS
GENDERS=['ms','fs','mp','fp']
NARRATIVE_KEYS=['3ms','3fs','3mp','3fp']

def perfect(base,stem,root,strong):
    f=family(root,stem);r=root_letters(root)
    cons=attach_stem(base,stem,root,'consonantal')
    if strong==5414:cons='נָתַ'
    endings={'1sc':'תִּי','1pc':'נוּ','2ms':'תָּ','2fs':'תְּ','2mp':'תֶּם','2fp':'תֶּן'}
    out={'3ms':base}
    for k,suffix in endings.items():
        start=attach_stem(base,stem,root,'reduced') if k in ('2mp','2fp') else cons
        if strong==5414:start='נְתַ' if k in ('2mp','2fp') else 'נָתַ'
        cs=clusters(start)
        if r[-1] in 'הא' and strong!=5414:
            suffix_cs=clusters(suffix)
            if suffix_cs[0][0]=='ת':suffix_cs[0][1]=suffix_cs[0][1].replace('ּ','')
            suffix=text(suffix_cs)
        if k!='1pc' and cs[-1][0]=='ת' and 'ְ' in cs[-1][1]:
            cs.pop();suf=clusters(suffix);suf[0][1]+='ּ';out[k]=finalise(cs+suf)
        else:out[k]=finalise(cs+clusters(suffix))
    if r[-1]=='ה':
        out['3fs']=finalise(clusters(attach_stem(base,stem,root,'feminine'))+clusters('ה'))
    else:out['3fs']=append_vowel(attach_stem(base,stem,root,'feminine'),'ָ','ה')
    vocal=attach_stem(base,stem,root,'vocalic')
    out['3mp']=append_u(vocal);out['3fp']=out['3mp']
    if strong==935:
        out.update({'3fs':'בָּאָה','3mp':'בָּאוּ','3fp':'בָּאוּ'})
        for k,suffix in endings.items():out[k]=finalise(clusters('בָּא')+clusters(suffix if k=='1pc' else text([[c,m.replace('ּ','') if c=='ת' else m] for c,m in clusters(suffix)])))
    if strong==4191:
        out.update({'3fs':'מֵתָה','3mp':'מֵתוּ','3fp':'מֵתוּ'})
        for k,suffix in endings.items():out[k]=finalise(clusters('מַ')+clusters(suffix if k!='1pc' else 'תְנוּ'))
    return {k:standalone(v) for k,v in out.items()}

def append_vowel(form,v,suffix=''):
    cs=clusters(form);vowel(cs,-1,v);return finalise(cs+clusters(suffix))
def append_u(form):return append_vowel(form,'','וּ')

def change_prefix(form,prefix,first_singular=False):
    cs=clusters(form);cs[0][0]=prefix
    cs[0][1]=cs[0][1].replace('ּ','')
    if prefix=='ת':cs[0][1]+='ּ'
    if first_singular:
        if 'ַ' in cs[0][1] and len(cs)>1 and cs[1][0] in GUT and 'ֲ' in cs[1][1]:
            vowel(cs,0,'ֶ');vowel(cs,1,'ֱ')
        elif 'ִ' in cs[0][1]:vowel(cs,0,'ֶ')
        elif 'ְ' in cs[0][1]:vowel(cs,0,'ֲ')
        elif 'ָ' in cs[0][1]:vowel(cs,0,'ָ')
    return finalise(cs)

def imperfect_suffix(base,root,stem,suffix):
    cs=clusters(base);r=root_letters(root);f=family(root,stem)
    if r[-1]=='ה':
        cs=cs[:-1];vowel(cs,-1,'ִ' if suffix=='i' else '')
        return finalise(cs+clusters('י' if suffix=='i' else 'וּ'))
    # Hollow stems and Hiphil retain their long stem vowel before vocalic endings.
    long=f=='hollow' or stem=='hifil'
    if not long:
        idx=-2
        if len(cs)>2 and cs[-2][0]=='ו' and 'ֹ' in cs[-2][1]:cs.pop(-2)
        vowel(cs,-2,'ֲ' if cs[-2][0] in GUT else 'ְ')
        # A reduced initial guttural vowel becomes full before a following sheva.
        if len(cs)>3 and any(v in cs[1][1] for v in 'ֱֲֳ'):
            original=cs[1][1];vowel(cs,1,'ַ' if 'ֲ' in original else 'ֶ' if 'ֱ' in original else 'ָ')
    return append_vowel(finalise(cs),'ִ','י') if suffix=='i' else append_u(finalise(cs))

def feminine_plural(base,root,stem):
    cs=clusters(base);r=root_letters(root);f=family(root,stem)
    if r[-1]=='ה':
        cs=cs[:-1];vowel(cs,-1,'ֶ');return finalise(cs+clusters('ינָה'))
    if f=='hollow':
        for i,(c,m) in enumerate(cs):
            if i>0 and c=='ו' and 'ּ' in m:cs.pop(i);vowel(cs,i-1,'ֹ');break
            if i>0 and c=='י' and i==len(cs)-2:cs.pop(i);vowel(cs,i-1,'ֵ');break
    if r[-1]=='א':
        vowel(cs,-2,'ֶ');vowel(cs,-1,'')
    else:vowel(cs,-1,'ְ')
    return finalise(cs+clusters('נָה'))

def imperfect(base,root,stem):
    t=change_prefix(base,'ת');p=imperfect_suffix(base,root,stem,'u');i=change_prefix(imperfect_suffix(base,root,stem,'i'),'ת')
    fp=feminine_plural(t,root,stem)
    if stem=='piel' and root_letters(root)[-1]!='ה':
        cs=clusters(fp);vowel(cs,-4,'ַ');fp=finalise(cs)
    return {'1sc':change_prefix(base,'א',True),'1pc':change_prefix(base,'נ'),'2ms':t,'2fs':i,'2mp':change_prefix(p,'ת'),'2fp':fp,'3ms':base,'3fs':t,'3mp':p,'3fp':fp}

def imperative(base,root,stem,future):
    cs=clusters(base);r=root_letters(root);f=family(root,stem)
    if f=='hollow':
        return {'ms':base,'fs':append_vowel(base,'ִ','י'),'mp':append_u(base),'fp':feminine_plural(base,root,stem)}
    if r[-1]=='ה':
        return {'ms':base,'fs':imperfect_suffix(base,root,stem,'i'),'mp':imperfect_suffix(base,root,stem,'u'),'fp':feminine_plural(base,root,stem)}
    plural=clusters(base)
    if stem=='hifil':
        plural=clusters(change_prefix(future,'ה'))
        vowel(plural,0,'ַ')
    else:
        if len(plural)>=2:vowel(plural,-2,'ֲ' if plural[-2][0] in GUT else 'ְ')
        if plural[0][0] in GUT:vowel(plural,0,'ִ' if plural[0][0] in 'החע' else 'ִ')
        elif len(plural)>2 and 'ְ' in plural[0][1]:
            vowel(plural,0,'ַ' if plural[1][0] in GUT else 'ִ')
    pi=finalise(plural)
    return {'ms':base,'fs':append_vowel(pi,'ִ','י'),'mp':append_u(pi),'fp':feminine_plural(base,root,stem)}

def participles(base,root,stem,future,strong):
    r=root_units(root);f=family(root,stem)
    if stem=='paal':
        if f=='hollow' or strong==935:
            return {'ms':base,'fs':append_vowel(base,'ָ','ה'),'mp':append_vowel(base,'ִ','ים'),'fp':append_vowel(base,'','וֹת')}
        a,b,c=r
        if strong in (3372,4390,3462):
            plain=clusters(base)
            if strong==3372:return dict(ms='יָרֵא',fs='יְרֵאָה',mp='יְרֵאִים',fp='יְרֵאוֹת')
            if strong==4390:return dict(ms='מָלֵא',fs='מְלֵאָה',mp='מְלֵאִים',fp='מְלֵאוֹת')
            return dict(ms='יָשֵׁן',fs='יְשֵׁנָה',mp='יְשֵׁנִים',fp='יְשֵׁנוֹת')
        if r[-1]=='ה':return {k:standalone(v) for k,v in dict(ms=a+'ֹ'+b+'ֶה',fs=a+'ֹ'+b+'ָה',mp=a+'ֹ'+b+'ִים',fp=a+'ֹ'+b+'וֹת').items()}
        ms=a+'ֹ'+b+'ֵ'+c+('ַ' if c[0] in 'חע' else '')
        fs=a+'ֹ'+b+('ַ' if c[0] in 'חע' else 'ֶ')+c+('ַת' if c[0] in 'חע' else 'ֶת')
        if c=='א':fs=a+'ֹ'+b+'ֵאת'
        red='ֲ' if b[0] in GUT else 'ְ'
        return {k:standalone(v) for k,v in dict(ms=ms,fs=fs,mp=a+'ֹ'+b+red+c+'ִים',fp=a+'ֹ'+b+red+c+'וֹת').items()}
    if stem=='nifal':
        cs=clusters(base);vowel(cs,-2,'ָ');ms=finalise(cs)
        return {'ms':ms,'fs':append_vowel(ms,'ָ','ה'),'mp':append_vowel(ms,'ִ','ים'),'fp':append_vowel(ms,'','וֹת')}
    ms=change_prefix(future,'מ');cs=clusters(ms);vowel(cs,0,'ְ' if stem=='piel' else 'ִ' if stem=='hitpael' else 'ַ');ms=finalise(cs)
    if root_letters(root)[-1]=='ה':
        cs=clusters(ms)[:-1];return {'ms':ms,'fs':append_vowel(finalise(cs),'ָ','ה'),'mp':append_vowel(finalise(cs),'ִ','ים'),'fp':append_vowel(finalise(cs),'','וֹת')}
    if stem=='hifil':return {'ms':ms,'fs':append_vowel(ms,'ָ','ה'),'mp':append_vowel(ms,'ִ','ים'),'fp':append_vowel(ms,'','וֹת')}
    cs=clusters(ms);vowel(cs,-2,'ֶ');vowel(cs,-1,'ֶ');fs=finalise(cs+clusters('ת'))
    cs=clusters(ms);vowel(cs,-2,'ְ');red=finalise(cs)
    return {'ms':ms,'fs':fs,'mp':append_vowel(red,'ִ','ים'),'fp':append_vowel(red,'','וֹת')}

# Narrative shortening cannot safely be inferred merely by prepending waw.
NARRATIVE = {1980:'וַיֵּלֶךְ',6213:'וַיַּעַשׂ',559:'וַיֹּאמֶר',7760:'וַיָּשֶׂם',935:'וַיָּבֹא',1961:'וַיְהִי',3427:'וַיֵּשֶׁב',6965:'וַיָּקָם',7200:'וַיַּרְא',1129:'וַיִּבֶן',8354:'וַיֵּשְׁתְּ',7725:'וַיָּשָׁב',3381:'וַיֵּרֶד',5927:'וַיַּעַל',5221:'וַיַּךְ',7323:'וַיָּרָץ',7812:'וַיִּשְׁתַּחוּ',5127:'וַיָּנָס',4191:'וַיָּמָת',1058:'וַיֵּבְךְּ',2421:'וַיְחִי',5046:'וַיַּגֵּד',6680:'וַיְצַו',4135:'וַיָּמָל',6030:'וַיַּעַן',7235:'וַיִּרֶב',6509:'וַיִּפֶר',8248:'וַיַּשְׁקְ',2734:'וַיִּחַר',2470:'וַיֶּחֱלֶה',1540:'וַיִּגֶל',7925:'וַיַּשְׁכֵּם',6475:'וַיִּפֶץ',2583:'וַיִּחַן',7993:'וַיַּשְׁלֵךְ',7891:'וַיָּשַׁר',6684:'וַיָּצָם',3462:'וַיִּישַׁן'}

def waw(form):
    cs=clusters(form)
    # Dagesh is omitted in yod bearing sheva (e.g. wayedabber).
    if 'ְ' not in cs[0][1]:cs[0][1]+='ּ'
    return finalise(clusters('וַ')+cs)

def narrative(future,strong):
    ms=NARRATIVE.get(strong,waw(future['3ms']))
    cs=clusters(ms);cs[1][0]='ת';cs[1][1]+='ּ'
    return {'3ms':ms,'3fs':finalise(cs),'3mp':waw(future['3mp']),'3fp':waw(future['3fp'])}

# Root identities keep prefixes/suffixes from matching a repeated root consonant.
# Weak-radical loss is represented by absent identities rather than shifting slots.
def identities(form,root,stem,tense,key,base=False):
    cs=clusters(form); letters=root_letters(root); start=0;end=len(cs); labels=[None]*len(cs)
    if not base:
        if tense=='vayyiqtol':labels[0]='waw';start=1
        if tense in ('future','vayyiqtol'):labels[start]='person';start+=1
        if tense=='present' and stem in ('piel','hifil','hitpael'):labels[0]='participle';start=1
        if tense=='infinitive':labels[0]='lamed';start=1
        suffix={'1sc':2,'1pc':2,'2ms':1,'2fs':1,'2mp':2,'2fp':2}.get(key,0) if tense=='past' else 0
        if tense=='past' and key=='3fs':suffix=2 if letters[-1]=='ה' else 1
        if tense=='past' and key in ('3mp','3fp'):suffix=1
        if tense in ('future','vayyiqtol'):
            suffix=2 if key in ('2fp','3fp') else 1 if key in ('2fs','2mp','3mp') else 0
        if tense in ('present','imperative'):
            suffix=2 if key=='fp' else 2 if tense=='present' and key=='mp' else 1 if key in ('fs','mp') else 0
        end=max(start,end-suffix)
    # Structural stem consonants remain identifiable independently of root slots.
    markers=[]
    if stem=='hifil' and (base or tense in ('past','infinitive','imperative')):markers=['ה']
    if stem=='nifal' and (base or tense in ('past','present')):markers=['נ']
    if stem=='nifal' and tense in ('infinitive','imperative'):markers=['ה']
    if stem=='hitpael':
        if base or tense in ('past','infinitive','imperative'):markers=['ה']
        # The shin/tav metathesis in hishtachavah is kept as structural tav.
    for marker in markers:
        if start<end and cs[start][0]==marker:labels[start]='stem-'+marker;start+=1
    if stem=='hitpael':
        for i in range(start,end):
            if cs[i][0]=='ת':labels[i]='stem-ת';break
    # Monotonic maximal matching against the underlying radical slots, not against
    # the other word. Missing nun/yod and hollow roots retain stable slot numbers.
    positions=[i for i in range(start,end) if labels[i] is None]
    def align(pi,ri):
        if pi==len(positions) or ri==len(letters):return (0,[])
        choices=[align(pi+1,ri),align(pi,ri+1)]
        if cs[positions[pi]][0].translate(FINAL)==letters[ri].translate(FINAL):
            score,pairs=align(pi+1,ri+1);choices.insert(0,(score+1,[(positions[pi],ri)]+pairs))
        return max(choices,key=lambda x:x[0])
    _,pairs=align(0,0)
    for i,ri in pairs:labels[i]='root-'+str(ri)
    extras={}
    for i in range(start,end):
        if labels[i] is None:
            letter=cs[i][0].translate(FINAL);occurrence=extras.get(letter,0);extras[letter]=occurrence+1
            labels[i]=f'stem-extra-{letter}-{occurrence}'
    return cs,labels

def colour(form,base,root,stem,tense,key):
    if not form:return []
    bc,bl=identities(base,root,stem,'past','3ms',True)
    baseline={lab:(c.translate(FINAL),m) for (c,m),lab in zip(bc,bl) if lab}
    cs,labels=identities(form,root,stem,tense,key)
    result=[]
    for (c,marks),lab in zip(cs,labels):
        before=baseline.get(lab) if lab else None
        same=before is not None and before[0]==c.translate(FINAL)
        result.append({'char':c,'class':'' if same else 'text-red-500'})
        for mark in marks:
            result.append({'char':mark,'class':'' if same and mark in before[1] else 'text-red-500'})
    return result
