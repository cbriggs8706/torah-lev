export type Word = { he: string; en: string; audio?: string }
export const basics: Word[] = [
	{ he: 'חִטָּה', en: 'wheat' },
	{ he: 'מַיִם', en: 'water' },
	{ he: 'לֶחֶם', en: 'bread' },
	{ he: 'בַּיִת', en: 'house' },
	{ he: 'כֶּבֶשׂ', en: 'sheep' },
	{ he: 'שָׂדֶה', en: 'field' },
]
export const initial = {
	wool: 1,
	milk: 0,
	chores: 0,
	wheat: 0,
	water: 0,
	bread: 0,
	wood: 0,
	meals: 0,
	level: 0,
	turn: 0,
	seconds: 0,
}
export type Stock = typeof initial
export const places = [
	'Market',
	'Well',
	'Oven',
	'Home',
	'Flock',
	'Field',
	'Build',
] as const
export type Place = (typeof places)[number]
export const upgrades = ['Storehouse', 'Courtyard', 'Cistern']
export function goal(s: Stock): Place {
	if (s.wood >= 2 && s.level < upgrades.length) return 'Build'
	if (s.bread) return 'Home'
	if (s.wheat) return s.water ? 'Oven' : 'Well'
	if (s.meals % 2) return 'Field'
	return s.wool ? 'Market' : 'Flock'
}
export function work(s: Stock, p: Place): Stock {
	const next = { ...s, turn: s.turn + 1 }
	switch (p) {
		case 'Market':
			if (!s.wool) return s
			next.wool--
			next.wheat++
			break
		case 'Well':
			next.water += s.level >= 3 ? 2 : 1
			break
		case 'Oven':
			if (!s.wheat || !s.water) return s
			next.wheat--
			next.water--
			next.bread++
			break
		case 'Home':
			if (!s.bread) return s
			next.bread--
			next.meals++
			next.wood++
			break
		case 'Field':
			next.wheat += s.level >= 1 ? 2 : 1
			break
		case 'Flock':
			next.wool += s.level >= 2 ? 2 : 1
			break
		case 'Build':
			if (s.wood < 2 || s.level >= upgrades.length) return s
			next.wood -= 2
			next.level++
			break
	}
	return next
}
export function question(p: Place, s: Stock, words: Word[]) {
	const index = places.indexOf(p)
	const target =
		p === 'Market' && words.length
			? words[s.turn % words.length]
			: basics[index % 6]
	const alternatives = [...words, ...basics].filter(
		(w) => w.he !== target.he && w.en !== target.en,
	)
	const start = s.turn % alternatives.length
	const first = alternatives[start]
	const second = alternatives
		.slice(start + 1)
		.concat(alternatives)
		.find((w) => w.he !== first.he && w.en !== first.en)!
	const options = [target, first, second]
	const offset = (s.turn + index + 1) % 3
	return {
		target,
		choices: options.slice(offset).concat(options.slice(0, offset)),
	}
}
