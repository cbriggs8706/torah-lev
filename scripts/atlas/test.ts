import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
	atYear,
	canaan,
	migration,
	last,
	featured,
	stations,
	defaultStage,
	normalize,
	search,
	sites,
	groups,
	entries,
	visible,
	related,
	associated,
	initial,
	stages,
	next,
	year,
	label,
	refuge,
	levi,
} from '../../app/atlas/model'
import borders from '../../app/atlas/borders.json'
test('Hebrew marks, Latin names, aliases and mixed search', () => {
	assert.equal(normalize('שְׁכֶ֑ם'), 'שכם')
	for (const q of [
		'ירושלים',
		'יְרוּשָׁלַיִם',
		'Jerusalem',
		'Yerushalayim',
		'Judah',
		'יהודה',
		'Shechem',
		'שכם',
		'Laish',
		'Dan',
	])
		assert.ok(search(q).length, q)
	assert.equal(search('Laish')[0].id, 'dan')
})
test('stable ids and data integrity', () => {
	assert.equal(new Set(entries.map((e) => e.kind + e.id)).size, entries.length)
	for (const e of entries) {
		assert.ok(
			e.he !== normalize(e.he) &&
				e.refs.length &&
				e.from >= 0 &&
				e.from < stages.length,
			e.id,
		)
		for (const t of e.tribes) assert.ok(groups.some((g) => g.id === t))
		for (const site of e.sites || []) {
			const [x, y] = site.xy
			assert.ok(x >= 16 && x <= 58 && y >= 14 && y <= 50, e.id)
			assert.ok(e.source)
		}
	}
	for (const f of borders.features) {
		const ring = f.geometry.coordinates[0]
		assert.deepEqual(ring[0], ring.at(-1))
		assert.ok(ring.every(([x, y]) => x > 34 && x < 37 && y > 30 && y < 34))
		assert.ok(groups.some((g) => g.id === f.properties.id))
	}
})
test('selection and inheritance sequence', () => {
	const m = groups.find((t) => t.id === 'manasseh')!
	assert.equal(borders.features.length, 13)
	assert.equal(
		borders.features.filter((f) => f.properties.id === m.id).length,
		2,
	)
	assert.ok(
		!visible(m, canaan + 0, true, []) &&
			visible(m, canaan + 1, true, []) &&
			!visible(m, canaan + 2, true, [], true) &&
			visible(m, canaan + 3, true, [], true),
	)
	assert.ok(
		!visible(m, canaan + 5, false, []) && !visible(m, canaan + 5, true, [m.id]),
	)
	assert.ok(related('joseph', m.id) && related('joseph', 'ephraim'))
	assert.ok(
		associated(
			'judah',
			sites.find((e) => e.id === 'beersheba')!,
		),
	)
	assert.equal(refuge.length, 6)
	for (const name of levi)
		assert.ok(
			sites.some((s) => s.name === name),
			name,
		)
	assert.ok(refuge.every((n) => levi.includes(n)))
})
test('language modes and later Dan', () => {
	const d = search('Laish')[0]
	assert.deepEqual(
		['hebrew', 'plain', 'both', 'en', 'latin'].map((l) =>
			label(d, l, migration),
		),
		['דָּן', 'דן', 'דָּן', 'Dan', 'Dan'],
	)
	assert.equal(label(d, 'en', migration - 1), 'Laish')
})
test('calendar notation and playback stop', () => {
	assert.throws(() => year(0))
	assert.equal(year(-1), '1 BC')
	assert.equal(year(1), '1 AD')
	assert.equal(next(7), 8)
	assert.equal(next(last), last)
})
test('shared state and bad values', () => {
	const good = initial(
		'?share=1&tribe=judah&lang=plain&period=east&view=32,35,8&hide=gad',
	)
	assert.equal(good.i, canaan + 1)
	assert.equal(good.selected?.name, 'Judah')
	assert.equal(good.lang, 'plain')
	assert.equal(good.view?.z, 8)
	assert.deepEqual(good.hidden, ['gad'])
	assert.equal(initial('?share=1&place=shechem').selected?.name, 'Shechem')
	assert.deepEqual(
		initial(
			'?share=1&view=1,2,3&period=bad&lang=constructor&layers=123&tribe=nope',
		),
		initial(''),
	)
})
test('calendar endpoints are inclusive and gaps stay empty', () => {
	const calendar = {
		id: 'test',
		source: 'fixture',
		intervals: [{ first: -2, last: 1, stage: 'test' }],
	}
	assert.equal(atYear(calendar, -2), 'test')
	assert.equal(atYear(calendar, 1), 'test')
	assert.equal(atYear(calendar, 2), undefined)
	assert.throws(() => atYear(calendar, 0))
})

test('Biblical world names resolve across languages and survive sharing', () => {
	for (const [id, names] of Object.entries({
		egypt: ['Mitzraim', 'Mitzrayim', 'מִצְרַיִם', 'Egypt'],
		nile: ['Hayaor', 'Ha-Ye’or', 'הַיְאֹר', 'היאר', 'Nile'],
		haran: ['Haran', 'Harran', 'חָרָן'],
		assyria: ['Assyria', 'Ashur', 'אַשּׁוּר'],
		tigris: ['Hiddekel'],
		euphrates: ['פרת'],
		nineveh: ['נינוה'],
		memphis: ['Nof'],
		babylon: ['Babel'],
	})) {
		const selected = initial('?share=1&place=' + id + '&view=32,37,4.8')
		assert.equal(selected.view?.z, 4.8)
		assert.equal(selected.selected?.id, id)
		for (const name of names) assert.equal(search(name)[0]?.id, id, name)
	}
})

test('ordinary loads reset world links, previous views and bilingual preferences', () => {
	for (const query of [
		'?view=world&lang=both',
		'?view=32,39,5&place=haran&lang=en&up=north',
	])
		assert.deepEqual(initial(query), initial(''))
	assert.equal(initial('?share=1&lang=both').lang, 'hebrew')
})

test('atlas defaults to east up with pointed Hebrew available at every site', () => {
	const view = initial('')
	assert.equal(view.east, true)
	assert.equal(view.lang, 'hebrew')
	for (const site of sites) assert.match(site.he, /[א-ת]/u, site.id)
})

test('timeline locations resolve and later periods hide inheritances', () => {
	assert.equal(initial('').i, defaultStage)
	assert.equal(stages[defaultStage][0], 'tribal-allotments')
	for (const [i, s] of stages.entries()) {
		assert.equal(initial('?share=1&period=' + s[0]).i, i)
		if (!s[5]) continue
		assert.deepEqual(
			featured(i).map((e) => e.name),
			s[5],
		)
		assert.ok(groups.every((e) => !visible(e, i, true, [])))
	}
})
test('journeys advance cumulatively and reset between stories', () => {
	for (const [name, first, lastStop, count] of [
		['Avraham', 'Ur', 'Bethel', 4],
		['Yetziat Mitzraim', 'Rameses', 'Plains of Moab', 42],
	] as const) {
		const steps = stages.filter((s) => s[6] === name)
		let previous: string[] = []
		for (const stage of steps) {
			const names = stage[5]!
			assert.deepEqual(names.slice(0, previous.length), previous)
			assert.equal(names[0], first)
			assert.ok(stage[4])
			previous = names
		}
		assert.equal(previous.length, count)
		assert.equal(previous.at(-1), lastStop)
	}
})
test('Masei covers all stations and their Hebrew verses in order', () => {
	assert.equal(stations.length, 42)
	assert.equal(new Set(stations.map((s) => s.site.id)).size, 42)
	const verses = new Set<number>()
	for (const [index, s] of stations.entries()) {
		assert.equal(s.number, index + 1)
		assert.equal(featured(s.stage).at(-1), s.site)
		for (const p of s.pesukim) {
			assert.match(p.he, /^[א-ת].+׃$/u)
			verses.add(p.verse)
		}
	}
	assert.deepEqual(
		[...verses],
		Array.from({ length: 47 }, (_, i) => i + 3),
	)
})

test('every biblical entry has Hebrew readings in the correct verse numbering', () => {
	const load = (slug: string): [string, string][] =>
		JSON.parse(readFileSync('public/atlas/pesukim/' + slug + '.json', 'utf8'))
	for (const e of entries) {
		if (['coastal-plain', 'yarmouk'].includes(e.id)) continue
		const rows = load((e.kind === 'Tribe' ? 'tribe-' : '') + e.id)
		assert.ok(rows.length, e.id)
		assert.equal(new Set(rows.map(([ref]) => ref)).size, rows.length)
		for (const [ref, text] of rows) {
			assert.match(ref, /^[1-2]?[A-Za-z]+\.\d+\.\d+$/)
			assert.match(text, /[א-ת]/)
			assert.doesNotMatch(text, /[a-zA-Z<>/]/)
		}
	}
	assert.equal(load('jordan-river')[0][0], 'Gen.32.11')
	assert.ok(load('gath').some(([ref]) => ref === 'Ps.56.1'))
	assert.ok(load('babylon').some(([ref]) => ref === 'Gen.11.9'))
	assert.ok(!load('succoth').some(([ref]) => ref === 'Exod.12.37'))
	assert.ok(load('succoth-egypt').some(([ref]) => ref === 'Exod.12.37'))
	assert.notDeepEqual(load('tribe-dan'), load('dan'))
})
