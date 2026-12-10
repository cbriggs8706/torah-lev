import assert from 'node:assert/strict'

import { filterHebrewPracticeWords } from '../lib/hebrew-practice-filters'

import { createPossessiveRound, getPossessiveWordPool, possessiveSlots } from '../lib/possessive-suffixes'
import awb from '../lib/data/vocab/awbVocab.json'
import abc from '../lib/data/vocab/abcVocab.json'
import hs from '../lib/data/vocab/hsVocab.json'

const noun = {
	id: 1, heb: 'ידי', hebNiqqud: 'יָדִי', eng: 'my hand', partOfSpeech: ['noun (possessive)'],
	genderPerson: 'fs', lessons: ['"1"'],
}
const pool = getPossessiveWordPool([
	noun,
	{ ...noun, id: 2, hebNiqqud: 'יָדֵינוּ', eng: 'our hands', genderPerson: '1cp' },
	{ ...noun, id: 3, heb: 'ידם', hebNiqqud: 'יָדָם', eng: 'their hand', partOfSpeech: ['noun'],
		suffixPerson: '3rd person', suffixGender: 'masculine', suffixNumber: 'plural' },
	{ ...noun, id: 4, hebNiqqud: 'יָדֵךְ', eng: 'your hand', genderPerson: '2fs' },
	{ ...noun, id: 5, hebNiqqud: 'יָדָהּ', eng: 'her hand', genderPerson: '3ms' },
	{ ...noun, id: 6, hebNiqqud: 'אֲנַחְנוּ', eng: 'we', partOfSpeech: ['pronoun'], genderPerson: '1cp' },
	{ ...noun, id: 7, hebNiqqud: 'רֹאשִׁי', lessons: ['2'] },
	{ ...noun, id: 8, hebNiqqud: 'יָדוֹ', eng: 'his hand', suffixPerson: '3' },
	{ ...noun, id: 9, hebNiqqud: 'שְׁמוֹ', eng: 'his name', genderPerson: '3ms' },
	{ ...noun, id: 10, hebNiqqud: 'שְׁמוֹ', eng: 'her name', genderPerson: '3fs', lessons: ['2'] },
], new Set(['1']), new Set([3, 7]))
assert.deepEqual(pool.map(({ slot }) => slot), ['1cs', '1cp', '3mp', '2fs'])
assert.deepEqual(pool.filter(({ mastered }) => mastered).map(({ id }) => id), [3])
assert.equal(createPossessiveRound(pool, 'both').length, 4)
assert.deepEqual(createPossessiveRound(pool, 'singular').map(({ slot }) => slot).sort(), ['1cs', '2fs'])
assert.deepEqual(createPossessiveRound(pool, 'plural').map(({ slot }) => slot).sort(), ['1cp', '3mp'])
assert.deepEqual(createPossessiveRound([pool[0]], 'plural'), [])
const masteredRound = filterHebrewPracticeWords(pool, ['1'], 'mastered', false, (word) => word.slot)
assert.deepEqual(masteredRound.map(({ id, hebrew }) => [id, hebrew]), [[3, 'ידם']])
assert.deepEqual(filterHebrewPracticeWords(pool, ['2'], 'all', true, (word) => word.slot), [])

assert.equal(Object.keys(possessiveSlots).length, 10)

for (const [name, vocabulary] of Object.entries({ awb, abc, hs })) {
	const words = getPossessiveWordPool(vocabulary, new Set(vocabulary.flatMap(({ lessons }) => lessons)), new Set())
	assert.equal(new Set(words.map(({ id }) => id)).size, words.length)
	const plural = createPossessiveRound(words, 'plural')
	if (name !== 'hs') {
		assert.equal(createPossessiveRound(words, 'both').length, 10)
		assert.ok(plural.length)
	}
	console.log(`${name}: ${words.length} eligible nouns, ${plural.length} in a plural round`)
}
console.log('Possessive suffix selection and mode checks passed.')
