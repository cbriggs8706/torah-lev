import assert from 'node:assert/strict'

import { createGenderRound, filterGenderWords, getGenderWordPool, type GenderWord } from '../lib/genders'
import abc from '../lib/data/vocab/abcVocab.json'
import awb from '../lib/data/vocab/awbVocab.json'
import hs from '../lib/data/vocab/hsVocab.json'

const noun = { id: 1, hebNiqqud: 'סוּס', heb: 'סוס', eng: ' horse ', type: 'word', partOfSpeech: ['noun'], lessons: ['1'], genderPerson: 'ms' }
const eligible = getGenderWordPool([
	noun,
	{ ...noun, id: 2, hebNiqqud: 'תּוֹרוֹת', heb: 'תורות', genderPerson: 'fp', lessons: ['"1"'] },
	{ ...noun, id: 3, hebNiqqud: '', heb: 'דרך', genderPerson: '—', partOfSpeech: ['Noun (fem. sg.)'] },
	{ ...noun, id: 4, hebNiqqud: 'אֵם', genderPerson: 'f', lessons: ['2'] },
	{ ...noun, id: 5, hebNiqqud: 'דִּבֵּר', genderPerson: '3ms', partOfSpeech: ['verb'] },
	{ ...noun, id: 6, hebNiqqud: 'רוּחַ', genderPerson: 'm/f' },
	{ ...noun, id: 7, hebNiqqud: 'אֶרֶץ', rootGender: 'm', genderPerson: 'f' },
	{ ...noun, id: 8, hebNiqqud: 'מֶלֶךְ', genderPerson: '' },
	{ ...noun, id: 9, hebNiqqud: 'אוֹר', type: 'phrase' },
	{ ...noun, id: 10, hebNiqqud: 'שֶׁמֶשׁ', genderPerson: 'f', lessons: ['2'] },
	{ ...noun, id: 11, hebNiqqud: 'שֶׁמֶשׁ', genderPerson: 'm' },
	{ ...noun, id: 12 },
], new Set(['1']), new Set([2, 4, 12]))

assert.deepEqual(eligible.map(({ id, gender, mastered }) => [id, gender, mastered]), [
	[12, 'masculine', true], [2, 'feminine', true], [3, 'feminine', false],
])
assert.equal(eligible[0].gloss, 'horse')
assert.equal(eligible[0].hebrew, 'סוּס'.normalize('NFC'))
assert.equal(eligible[2].hebrew, 'דרך')
assert.deepEqual(getGenderWordPool([noun], new Set(), new Set([1])), [])

assert.deepEqual(eligible[1].lessons, ['1'])
assert.deepEqual(filterGenderWords(eligible, [], 'all', true), [])
assert.deepEqual(filterGenderWords(eligible, ['2'], 'all', true), [])
assert.deepEqual(filterGenderWords(eligible, ['1'], 'mastered', true).map(({ id }) => id), [12, 2])
assert.deepEqual(filterGenderWords(eligible, ['1'], 'unmastered', true).map(({ id }) => id), [3])
assert.equal(filterGenderWords(eligible, ['1'], 'all', false)[0].hebrew, 'סוס')
assert.deepEqual(filterGenderWords([
	eligible[0], { ...eligible[1], unpointed: eligible[0].unpointed },
], ['1'], 'all', false), [])

const abundant: GenderWord[] = Array.from({ length: 18 }, (_, index) => ({
	id: index, hebrew: String(index), unpointed: String(index), lessons: ['1'], gloss: String(index), gender: index < 9 ? 'masculine' : 'feminine', mastered: index % 3 === 0,
}))
const balanced = createGenderRound(abundant, () => 0.23)
assert.equal(balanced.length, 10)
assert.equal(new Set(balanced.map(({ id }) => id)).size, 10)
assert.equal(balanced.filter(({ gender }) => gender === 'masculine').length, 5)
assert.equal(balanced.filter(({ mastered }) => mastered).length, 6)
const imbalanced = createGenderRound([...abundant.slice(0, 9), abundant[9]], () => 0.23)
assert.equal(imbalanced.length, 10)
assert.deepEqual(createGenderRound(abundant.slice(0, 9)), [])
assert.deepEqual(createGenderRound([]), [])

for (const [name, words] of Object.entries({ awb, hs, abc })) {
	const lessons = new Set(words.flatMap((word) => word.lessons))
	const pool = getGenderWordPool(words, lessons, new Set())
	const round = createGenderRound(pool)
	assert.equal(round.length, 10, `${name} should have a playable round`)
	assert.equal(new Set(pool.map(({ id }) => id)).size, pool.length)
	console.log(`${name}: ${pool.length} eligible nouns with all bundled lessons completed`)
}
console.log('Genders vocabulary and round selection checks passed.')
