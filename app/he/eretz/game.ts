import { travelStock } from './roads'
export type Word = { lesson?: number; he: string; en: string; audio?: string }
export const basics: Word[] = [
	{ he: 'חִטָּה', en: 'wheat' },
	{ he: 'מַיִם', en: 'water' },
	{ he: 'לֶחֶם', en: 'bread' },
	{ he: 'בַּיִת', en: 'house' },
	{ he: 'כֶּבֶשׂ', en: 'sheep' },
	{ he: 'שָׂדֶה', en: 'field' },
]
export const initial = {
	...travelStock,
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
	if (s.meals % 2 || s.chores & 32) return 'Field'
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
			return s // Pasture care is the sole shearing action.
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

export const modes = ['audio', 'picture', 'text'] as const
export type Mode = (typeof modes)[number]
export function nextMode(
	place: Place,
	previous: Mode | undefined,
	sound: boolean,
): Mode {
	const start = previous
		? modes.indexOf(previous) + 1
		: places.indexOf(place) + 2
	const mode = modes[start % modes.length]
	return mode === 'audio' && !sound ? 'picture' : mode
}
export function match(place: Place, stock: Stock, words: Word[], mode: Mode) {
	// Only the illustrated village nouns can be picture choices.
	const pool =
		mode === 'picture'
			? []
			: mode === 'audio'
				? words.filter((w) => w.audio)
				: words
	const { target, choices } = question(place, stock, pool)
	for (let i = choices.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1))
		;[choices[i], choices[j]] = [choices[j], choices[i]]
	}
	return { mode, target, choices }
}
