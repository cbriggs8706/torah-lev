import assert from 'node:assert/strict'
import { statSync } from 'node:fs'
import { initial, type Stock } from '../app/he/eretz/game'
import {
	capacity,
	crossing,
	destination,
	exchange,
	home,
	offer,
	roadIds,
	route,
	towns,
	used,
	workshops,
	type Offer,
} from '../app/he/eretz/roads'
import { locals } from '../app/he/eretz/locals'
import { roadWords } from '../app/he/eretz/lessons'
import vocab from '../lib/data/vocab/awbVocab.json'

// A tree has one simple path between any two towns. Check each leg against
// the geography, independently of how the game computes its junctions.
const edges = [
	[home, 'Shepherd camp'],
	[home, 'Jericho'],
	['Jericho', 'Salt Sea'],
	['Jericho', 'Jordan ford'],
	['Jordan ford', 'Kinneret'],
	[home, 'Hebron'],
	['Hebron', 'Beersheba'],
	[home, 'Bethel'],
	['Bethel', 'Shiloh'],
	['Shiloh', 'Shechem'],
]
assert.equal(new Set(towns).size, edges.length + 1)
const entries = new Map(vocab.map((word) => [word.id, word]))
function checkQuestion(q: Offer['question'], lesson: number) {
	assert(q.prompt.trim())
	assert.equal(q.ids.length, 3)
	assert.equal(new Set(q.ids).size, 3)
	for (const id of q.ids) {
		assert(roadIds.includes(id), q.prompt)
		assert(entries.get(id)?.lessons.some((n) => +n <= lesson), q.prompt)
	}
}
for (let lesson = 1; lesson <= 55; lesson++) {
	assert(towns.includes(destination(lesson)))
	for (const town of towns) {
		checkQuestion(crossing(town, lesson), lesson)
		const deal = offer(at(town), lesson)
		if (deal) checkQuestion(deal.question, lesson)
	}
}

function at(town: string, s: Stock = initial): Stock {
	const index = towns.indexOf(town)
	assert(index >= 0, town)
	return { ...s, town: index }
}
function trade(s: Stock, lesson = 55) {
	const deal = offer(s, lesson)
	assert(deal, towns[s.town])
	checkQuestion(deal.question, lesson)
	return deal
}
function job(s: Stock, item: keyof Stock) {
	const deal = workshops(s).find((o) => o.cost[item])
	assert(deal, item)
	checkQuestion(deal.question, 55)
	return deal
}
function apply(s: Stock, deal: Offer, changes: Partial<Stock>) {
	const next = exchange(Object.freeze(s), deal)
	assert.deepEqual(next, { ...s, ...changes }, deal.label)
	return next
}
function refuse(s: Stock, deal: Offer) {
	assert.equal(exchange(Object.freeze(s), deal), s, deal.label)
}
assert.equal(offer(initial, 55), undefined)
assert.deepEqual(workshops(initial), [])
assert.equal(offer(at('Shiloh'), 35), undefined)
assert.equal(offer(at('Hebron'), 46), undefined)
assert.equal(destination(21), 'Jericho')
assert.equal(destination(22), 'Salt Sea')
assert.equal(destination(27), 'Kinneret')
assert.equal(destination(55), 'Jordan ford')
assert.equal(used(initial), 0)
assert.equal(capacity(initial), 2)

// One wool finances both the fishing trip and the first curing.
const shore = at('Salt Sea')
const salt = trade(shore, 22)
refuse({ ...shore, wool: 0 }, salt)
const salted = apply(shore, salt, { wool: 0, salt: 2 })
assert.equal(used(salted), 1)
refuse({ ...salted, wool: 1 }, salt)
const lake = at('Kinneret', salted)
const fish = trade(lake, 27)
refuse({ ...lake, salt: 0 }, fish)
const landed = apply(lake, fish, { salt: 1, fish: 2 })
assert.equal(used(landed), 2)
refuse(landed, fish)
const returned = at(home, landed)
const rack = job(returned, 'salt')
refuse({ ...returned, salt: 0 }, rack)
const built = apply(returned, rack, { rack: 1, salt: 0 })
assert.equal(used(built), 1)
const first = job(built, 'fish')
refuse({ ...built, fish: 1 }, first)
const cured = apply(built, first, { rack: 2, meals: 2, fish: 0 })
assert.equal(used(cured), 0)
const second = { ...cured, salt: 1, fish: 2 }
const repeat = job(second, 'fish')
refuse({ ...second, salt: 0 }, repeat)
refuse({ ...second, fish: 1 }, repeat)
apply(second, repeat, { salt: 0, fish: 0, meals: 4 })

// Spending the last salt frees its slot in the same trade.
const full = { ...lake, cloth: 1 }
refuse(full, fish)
apply({ ...full, salt: 1 }, fish, { salt: 0, fish: 2 })
const camp = at('Shepherd camp', full)
const packed = apply(camp, trade(camp, 6), { strap: 1 })
assert.equal(capacity(packed), 3)
assert.equal(offer(packed, 55), undefined)
const extra = apply(at('Kinneret', packed), fish, { salt: 1, fish: 2 })
assert.equal(used(extra), 3)
const press = at('Shiloh', { ...extra, wheat: 1 })
refuse(press, trade(press, 36))

// Non-cargo supplies do not compete with the pack.
for (const [town, resource] of [
	['Bethel', 'wood'],
	['Jericho', 'water'],
	['Beersheba', 'wool'],
	['Jordan ford', 'bread'],
] as const) {
	const s = at(town, full)
	apply(s, trade(s), { [resource]: s[resource] + 1 })
}

const mill = at('Shiloh', { ...initial, wheat: 1 })
const oil = trade(mill, 36)
refuse(at('Shiloh'), oil)
const jar = at(home, apply(mill, oil, { wheat: 0, oil: 1 }))
const lamp = job(jar, 'oil')
refuse(initial, lamp)
apply(jar, lamp, { oil: 0, lamps: 1 })

const vines = at('Hebron', { ...initial, water: 1 })
const grapes = trade(vines, 47)
refuse(at('Hebron'), grapes)
const fruit = at(home, apply(vines, grapes, { water: 0, grapes: 2 }))
const dry = job(fruit, 'grapes')
refuse({ ...fruit, grapes: 1 }, dry)
apply(fruit, dry, { grapes: 0, cakes: 1, meals: 2 })

const loom = at('Shechem')
const cloth = trade(loom, 33)
refuse({ ...loom, wool: 0 }, cloth)
const woven = at(home, apply(loom, cloth, { wool: 0, cloth: 1 }))
const tent = job(woven, 'cloth')
refuse(initial, tent)
const raised = apply(woven, tent, { cloth: 0, tent: 1 })
const guests = { ...raised, cloth: 1 }
const host = job(guests, 'cloth')
refuse(raised, host)
apply(guests, host, { cloth: 0, wood: 1 })

for (const from of towns) {
	for (const to of towns) {
		const legs = route(from, to)
		if (to === home || from === to) {
			assert.deepEqual(legs, [])
			continue
		}
		assert.equal(legs[legs.length - 1], to)
		assert.equal(new Set([from, ...legs]).size, legs.length + 1)
		let previous = from
		for (const stop of legs) {
			assert(
				edges.some((edge) => edge.includes(previous) && edge.includes(stop)),
				[from, ...legs].join(' → '),
			)
			previous = stop
		}
	}
}
const recorded = new Set(roadIds)
for (const town of towns.filter((name) => name !== home)) {
	const people = locals[town]
	assert.equal(people.length, 3, town)
	assert.equal(new Set(people.map((person) => person.name)).size, 3)
	for (const person of people) {
		assert(person.context && person.role && person.turns.length >= 2)
		for (const [prompt, right, other] of person.turns) {
			assert.notEqual(roadWords[right].he, roadWords[other].he)
			for (const id of [prompt, right, other]) {
				assert(roadWords[id].en.trim(), String(id))
				recorded.add(id)
			}
		}
	}
}
for (const id of recorded) {
	const word = roadWords[id]
	assert(word?.he.trim() && word.audio, String(id))
	assert(statSync('public' + word.audio).size > 0)
}
console.log(
	'Passed',
	towns.length ** 2,
	'routes, road vocabulary, trade and workshops',
)
