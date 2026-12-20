import { finished, tend, tasks } from '../app/he/eretz/care'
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
	const next =
		goal(village) === 'Flock'
			? tasks('sheep').reduce((s, t) => tend(s, 1, 'sheep', t), village)
			: work(village, goal(village))
	assert.notEqual(next, village)
	assert(Object.values(next).every((n) => n >= 0))
	village = next
}
assert.equal(village.level, upgrades.length)
assert.equal(work(village, 'Build'), village)
assert.equal(work(village, 'Well').water, village.water + 2)
assert.equal(work(village, 'Field').wheat, village.wheat + 2)
assert.equal(work(village, 'Flock'), village)
assert.equal(
	tasks('sheep').reduce((s, t) => tend(s, 1, 'sheep', t), {
		...village,
		chores: 0,
	}).wool,
	village.wool + 2,
)
console.log('Eretz progression passed')

import { statSync } from 'node:fs'
import { animals, recordings } from '../app/he/eretz/recordings'
import { basics } from '../app/he/eretz/game'

assert.equal(new Set(animals.map((a) => a.audio)).size, 6)
for (const animal of animals) {
	for (const path of [animal.audio]) assert(statSync('public' + path).size > 0)
}
for (const word of basics) {
	const audio = recordings[word.he.normalize('NFKD').replace(/[^א-ת]/g, '')]
	assert(audio && statSync('public' + audio).size > 0, word.he)
}
console.log('Farm animals and recorded vocabulary passed')

let herd = initial
for (const [i, a] of animals.entries()) {
	assert.equal(tend(herd, i, a.kind, 'milk'), herd)
	assert.equal(tend(herd, i, a.kind, 'shear'), herd)
	for (const task of tasks(a.kind)) {
		herd = tend(herd, i, a.kind, task)
		assert.equal(tend(herd, i, a.kind, task), herd)
	}
	assert(finished(herd.chores, i, a.kind))
}
assert.equal(herd.milk, 2)
assert.equal(herd.wool, initial.wool + 1)
assert.equal(tend(herd, 4, 'bull', 'milk'), herd)
console.log('Herd care and single harvest passed')

import { lines } from '../app/he/eretz/recordings'
for (const line of Object.values(lines)) {
	assert(line.he && line.en)
	assert(statSync('public' + line.audio).size > 0, line.en)
}
console.log('Village conversation recordings passed')

import { match, modes, nextMode, type Mode } from '../app/he/eretz/game'
for (const place of places) {
	let last: Mode | undefined
	const seen = new Set<Mode>()
	for (let i = 0; i < 3; i++) {
		const current = nextMode(place, last, true)
		assert.notEqual(last, current)
		seen.add(current)
		last = current
		const round = match(place, initial, words, current)
		assert(round.choices.includes(round.target))
		if (current === 'picture')
			assert(round.choices.every((w) => basics.includes(w)))
		if (current === 'audio')
			assert(round.target.audio || basics.includes(round.target))
	}
	assert.equal(seen.size, modes.length)
	for (const previous of modes) {
		const muted = nextMode(place, previous, false)
		assert.notEqual(previous, muted)
		assert.notEqual(muted, 'audio')
	}
}
console.log('Match rotation passed for all locations')

import { lessons, specs as sources } from '../app/he/eretz/lessons'

import { readJournal } from '../app/he/eretz/curriculum'
import awb from '../lib/data/vocab/awbVocab.json'
assert.equal(lessons.length, 55)

let total = 0
for (const [n, l] of lessons.entries()) {
	assert.equal(l.number, n + 1)
	assert(l.steps.length >= 3)
	assert(
		sources[n].steps.some((step) =>
			awb
				.find((v) => v.id === step.choices[0])
				?.lessons.some((id) => parseInt(id, 10) === l.number),
		),
		l.title,
	)
	assert(new Set(l.steps.map((s) => s.place)).size >= 2)
	for (const [i, step] of l.steps.entries()) {
		total++
		assert.equal(new Set(step.options.map((w) => w.he)).size, 3, step.scene)
		for (const [j, word] of step.options.entries()) {
			const entry = awb.find((v) => v.id === sources[n].steps[i].choices[j])
			assert(
				entry?.lessons.some((num) => parseInt(num, 10) <= l.number),
				step.scene,
			)
			assert(
				word.he &&
					word.en &&
					(word.audio
						? statSync('public' + word.audio).size > 0
						: [43, 44].includes(l.number)),
				step.scene,
			)
		}
	}
}
assert.equal(readJournal(null, lessons, 12).lesson, 12)
assert.equal(
	readJournal({ lesson: 99, progress: { 1: 200, 2: 2 } }, lessons, 3)
		.progress[1],
	0,
)
assert.equal(
	readJournal({ lesson: 1, progress: { 2: 2 } }, lessons, 1).progress[2],
	2,
)
console.log('Verified ' + total + ' village tasks and lesson recordings')
