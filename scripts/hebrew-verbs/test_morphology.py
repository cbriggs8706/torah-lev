import json
from pathlib import Path
import unittest
from corpus import clean
from morphology import colour,perfect,imperfect,standalone,clusters,identities
from build import DATA,DOCS,generate,introduced

class MorphologyTests(unittest.TestCase):
    def assertForm(self,strong,tense,key,expected):
        v=next(v for v in json.loads((DATA/'index.json').read_text()) if v['strongs']==strong)
        tables=json.loads((DATA/introduced(v)/(tense+'.json')).read_text());rows=next(x['rows'] for x in tables if x['strongs']==strong)
        row=next(r for r in rows if (r['gender']+r['number'] if tense in ('present','imperative') else r['person'])==key)
        self.assertEqual(''.join(x['char'] for x in row['hebrew']),clean(expected))
    def test_reviewed_strong_and_weak_forms(self):
        for args in [(3789,'past','1sc','כָּתַבְתִּי'),(5414,'past','1sc','נָתַתִּי'),(5414,'past','1pc','נָתַנּוּ'),(6213,'past','2fp','עֲשִׂיתֶן'),(1961,'past','1sc','הָיִיתִי'),(6965,'past','2fp','קַמְתֶּן'),(7200,'future','2fs','תִּרְאִי'),(1980,'imperative','fs','לְכִי'),(5221,'vayyiqtol','3ms','וַיַּךְ'),(7812,'vayyiqtol','3ms','וַיִּשְׁתַּחוּ'),(5046,'future','2fp','תַּגֵּדְנָה'),(7650,'past','3ms','נִשְׁבַּע')]:
            with self.subTest(args=args):self.assertForm(*args)
    def test_base_black_including_derived_mater(self):
        for base,root,stem in [('כָּתַב','כתב','paal'),('הִגִּיד','נגד','hifil'),('הִשְׁתַּחֲוָה','שׁחה','hitpael')]:
            self.assertTrue(all(not x['class'] for x in colour(base,base,root,stem,'past','3ms')))
    def test_changed_vowel_keeps_consonant_black(self):
        parts=colour('כָּתַבְתִּי','כָּתַב','כתב','paal','past','1sc')
        self.assertEqual([x['class'] for x in parts if x['char']=='ב'],[''])
        self.assertTrue(any(x['char']=='ְ' and x['class']=='text-red-500' for x in parts))
        self.assertTrue(all(x['class']=='text-red-500' for x in parts[-4:]))
    def test_person_prefix_does_not_steal_radical(self):
        parts=colour('יִירָא','יָרֵא','ירא','paal','future','3ms')
        self.assertEqual([x['class'] for x in parts if x['char']=='י'],['text-red-500',''])
    def test_final_letter_equivalence(self):
        parts=colour('הָלַכְתִּי','הָלַךְ','הלך','paal','past','1sc')
        self.assertEqual(next(x['class'] for x in parts if x['char']=='כ'),'')
    def test_missing_initial_nun_does_not_shift_root(self):
        parts=colour('תֵּן','נָתַן','נתן','paal','imperative','ms')
        self.assertEqual([x['class'] for x in parts if x['char'] in 'תן'],['',''])
    def test_repeated_radical_vs_suffix(self):
        cs,labels=identities('נָתַתִּי','נתן','paal','past','1sc')
        self.assertEqual([label for (c,m),label in zip(cs,labels) if c=='ת'],['root-1',None])
    def test_unicode_presentation_forms(self):
        self.assertEqual(clean('שָׁמַע'),clean('שָׁמַע'))
    def test_biblical_piel_feminine_plural(self):
        self.assertEqual(imperfect('יְדַבֵּר','דבר','piel')['2fp'],clean('תְּדַבַּרְנָה'))

    def test_defective_forms_have_explanations(self):
        records=json.loads((DOCS/'review.json').read_text())
        for r in records:
            if r['strongs']==3190 and r['chart']=='past':self.assertEqual(r['status'],'unavailable');self.assertTrue(r['note'])

if __name__=='__main__':unittest.main()
