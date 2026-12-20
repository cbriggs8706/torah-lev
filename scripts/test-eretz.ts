import assert from 'node:assert/strict'
import {
	initial,
	goal,
	work,
	question,
	places,
	upgrades,
} from '../app/he/eretz/game'

for (const p of ['Build', 'Oven', 'Home'] as const)
	assert.equal(work(initial, p), initial)
const traded = work(initial, 'Market')
assert.equal(traded.wheat, 1)
assert.equal(work(traded, 'Market'), traded)
const words = [{ he: 'אוֹר', en: 'light' }]
assert.equal(question('Market', initial, words).target, words[0])
let village = initial
for (let i = 0; i < 80; i++) {
	for (const place of places) {
		const { target, choices } = question(place, village, words)
		assert.equal(new Set(choices.map((w) => w.he)).size, 3)
		assert(choices.includes(target))
	}
	const next = work(village, goal(village))
	assert.notEqual(next, village)
	assert(Object.values(next).every((n) => n >= 0))
	village = next
}
assert.equal(village.level, upgrades.length)
assert.equal(work(village, 'Build'), village)
assert.equal(work(village, 'Well').water, village.water + 2)
assert.equal(work(village, 'Field').wheat, village.wheat + 2)
assert.equal(work(village, 'Flock').wool, village.wool + 2)
console.log('Eretz progression passed')

import { statSync } from 'node:fs'
import { animals, recordings } from '../app/he/eretz/recordings'
import { basics } from '../app/he/eretz/game'

assert.equal(new Set(animals.map((a) => a.audio)).size, 6)
for (const animal of animals) {
	for (const path of [animal.audio, animal.image])
		assert(statSync('public' + path).size > 0)
}
for (const word of basics) {
	const audio = recordings[word.he.normalize('NFKD').replace(/[^א-ת]/g, '')]
	assert(audio && statSync('public' + audio).size > 0, word.he)
}
console.log('Farm photos and recorded vocabulary passed')
