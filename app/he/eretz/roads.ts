import type { Stock } from './game'

export const towns = [
	'Bethlehem',
	'Shepherd camp',
	'Jericho',
	'Salt Sea',
	'Kinneret',
	'Beersheba',
	'Bethel',
	'Shiloh',
	'Shechem',
	'Hebron',
	'Jordan ford',
]
export const home = towns[0]
export function destination(n: number) {
	if (n === 6) return towns[1]
	if ([21, 24, 51, 53, 54].includes(n)) return 'Jericho'
	if ([22, 23, 52].includes(n)) return 'Salt Sea'
	if (n === 27) return 'Kinneret'
	if (n === 28) return 'Beersheba'
	if (n === 29 || n === 30) return 'Bethel'
	if ([31, 32, 36].includes(n)) return 'Shiloh'
	if (n >= 33 && n <= 35) return 'Shechem'
	if (n >= 44 && n <= 49) return 'Hebron'
	if (n === 55) return 'Jordan ford'
	return home
}

export const travelStock = {
	town: 0,
	bound: 0,
	visited: 1,
	salt: 0,
	fish: 0,
	rack: 0,
	oil: 0,
	grapes: 0,
	strap: 0,
	lamps: 0,
	cakes: 0,
	cloth: 0,
	tent: 0,
}
export const cargo = ['salt', 'fish', 'oil', 'grapes', 'cloth'] as const
export const capacity = (s: Stock) => 2 + s.strap
export const used = (s: Stock) => cargo.filter((k) => s[k] > 0).length

// A journey follows actual junctions. Backtracking to the village is always free.
const routes: Record<string, string[]> = {
	'Shepherd camp': ['Shepherd camp'],
	Jericho: ['Jericho'],
	'Salt Sea': ['Jericho', 'Salt Sea'],
	Kinneret: ['Jericho', 'Jordan ford', 'Kinneret'],
	'Jordan ford': ['Jericho', 'Jordan ford'],
	Beersheba: ['Hebron', 'Beersheba'],
	Hebron: ['Hebron'],
	Bethel: ['Bethel'],
	Shiloh: ['Bethel', 'Shiloh'],
	Shechem: ['Bethel', 'Shiloh', 'Shechem'],
	Bethlehem: [],
}
export function route(from: string, to: string) {
	if (to === home || from === to) return []
	const a = routes[from],
		b = routes[to]
	let i = 0
	while (i < a.length && a[i] === b[i]) i++
	return [
		...a.slice(i > 0 && i < b.length ? i - 1 : i, -1).reverse(),
		...(i === 0 && a.length ? [home] : []),
		...b.slice(Math.max(0, Math.min(i, b.length - 1))),
	]
}

export type Question = { prompt: string; ids: number[] }
const questions: Record<string, Question> = {
	Bethlehem: {
		prompt: 'Greet the household as you pass through.',
		ids: [21, 18, 20],
	},
	'Shepherd camp': {
		prompt: 'The flock is beside the tree. Point out the tree.',
		ids: [105, 102, 107],
	},
	Jericho: {
		prompt: 'Our jars are empty. Ask for water at the spring.',
		ids: [196, 189, 170],
	},
	'Salt Sea': {
		prompt: 'The white crystals are ready. Ask for salt.',
		ids: [283, 196, 189],
	},
	Kinneret: {
		prompt: 'Which sea has fishing boats waiting for us?',
		ids: [284, 283, 101],
	},
	'Jordan ford': {
		prompt: 'We need a path to the crossing. Ask for the road.',
		ids: [101, 102, 105],
	},
	Beersheba: {
		prompt: 'The herder is watering a camel. Which animal?',
		ids: [24, 18, 20],
	},
	Bethel: {
		prompt: 'Our route climbs the mountain. Name the landmark.',
		ids: [102, 107, 105],
	},
	Shiloh: {
		prompt: 'The oil maker needs a jar. Name the vessel.',
		ids: [170, 196, 101],
	},
	Shechem: {
		prompt: 'Look between the mountains for the weaver’s house.',
		ids: [45, 102, 105],
	},
	Hebron: {
		prompt: 'Take the baskets to the field. Where are we going?',
		ids: [107, 101, 102],
	},
}
export const roadIds = [
	...new Set([
		...Object.values(questions).flatMap((q) => q.ids),
		17,
		525,
		691,
		380,
		384,
		383,
		824,
		825,
		269,
		290,
		291,
	]),
]
export function crossing(town: string, n: number): Question {
	if (town === 'Jordan ford' && n >= 55)
		return {
			prompt: 'You have reached the far side. Say “I crossed.”',
			ids: [825, 824, 269],
		}
	if (n < 6)
		return { prompt: 'Choose a horse for the journey.', ids: [17, 20, 18] }
	if (n < 14 && ['Jericho', 'Shiloh', 'Salt Sea', 'Kinneret'].includes(town))
		return questions['Shepherd camp']
	if (n < 22 && ['Salt Sea', 'Kinneret'].includes(town))
		return questions['Jordan ford']
	return questions[town]
}

type Goods = Partial<Record<keyof Stock, number>>
export type Offer = {
	label: string
	cost: Goods
	gain: Goods
	question: Question
}
export function offer(s: Stock, n: number): Offer | undefined {
	const town = towns[s.town]
	const opens: Record<string, number> = {
		'Salt Sea': 22,
		Kinneret: 27,
		Shechem: 27,
		'Jordan ford': 27,
		Jericho: 14,
		Bethel: 6,
		'Shepherd camp': 1,
		Beersheba: 2,
	}
	if (n < (opens[town] || 1)) return undefined
	const make = (
		label: string,
		cost: Goods,
		gain: Goods,
		prompt: string,
		ids: number[],
	): Offer => ({ label, cost, gain, question: { prompt, ids } })
	switch (town) {
		case 'Salt Sea':
			return make(
				'1 wool → 2 salt',
				{ wool: 1 },
				{ salt: 2 },
				'Tell the woman carrying the salt to go.',
				[291, 290, 269],
			)
		case 'Kinneret':
			return make(
				'1 salt → 2 fish',
				{ salt: 1 },
				{ fish: 2 },
				'What did you receive from the fisher?',
				[189, 283, 196],
			)
		case 'Shiloh':
			return n >= 36
				? make(
						'1 wheat → 1 oil',
						{ wheat: 1 },
						{ oil: 1 },
						'Which jar holds oil?',
						[525, 196, 283],
					)
				: undefined
		case 'Hebron':
			return n >= 47
				? make(
						'1 water → 2 grapes',
						{ water: 1 },
						{ grapes: 2 },
						'Which fruit will you dry for the journey?',
						[691, 525, 380],
					)
				: undefined
		case 'Shechem':
			return make(
				'1 wool → 1 cloth',
				{ wool: 1 },
				{ cloth: 1 },
				'Tell the weaver “I gave” as you hand over the wool.',
				[384, 383, 269],
			)
		case 'Shepherd camp':
			return !s.strap
				? make(
						'Help pack · gain a third slot',
						{},
						{ strap: 1 },
						'Which animal gives us milk? Choose the goat.',
						[18, 17, 20],
					)
				: undefined
		case 'Beersheba':
			return make(
				'Help a herder → 1 wool',
				{},
				{ wool: 1 },
				'Find the camel beside the flock.',
				[24, 17, 18],
			)
		case 'Jericho':
			return make(
				'Fill a jar → 1 water',
				{},
				{ water: 1 },
				'What are you filling at the spring?',
				[170, 189, 101],
			)
		case 'Jordan ford':
			return make(
				'Guide a traveler → 1 bread',
				{},
				{ bread: 1 },
				'What will you share with a hungry traveler?',
				[380, 196, 283],
			)
		case 'Bethel':
			return make(
				'Gather fallen branches → 1 timber',
				{},
				{ wood: 1 },
				'Name the tree beside the path.',
				[105, 107, 102],
			)
	}
}
export function workshops(s: Stock): Offer[] {
	const jobs: Offer[] = []
	function add(
		label: string,
		cost: Goods,
		gain: Goods,
		prompt: string,
		ids: number[],
	) {
		jobs.push({ label, cost, gain, question: { prompt, ids } })
	}
	if (!s.rack && s.salt)
		add(
			'1 salt → build curing rack',
			{ salt: 1 },
			{ rack: 1 },
			'Which supply preserves the catch?',
			[283, 196, 189],
		)
	if (s.rack && s.fish)
		add(
			'Cure 2 fish → share 2 meals',
			{ fish: 2, ...(s.rack === 1 ? {} : { salt: 1 }) },
			{ meals: 2, ...(s.rack === 1 ? { rack: 1 } : {}) },
			'What are you hanging on the rack?',
			[189, 283, 196],
		)
	if (s.oil)
		add(
			'Light a household lamp',
			{ oil: 1 },
			{ lamps: 1 },
			'What goes in the lamp?',
			[525, 196, 283],
		)
	if (s.grapes)
		add(
			'Dry grapes → share 2 meals',
			{ grapes: 2 },
			{ cakes: 1, meals: 2 },
			'What did you bring from the vines?',
			[691, 380, 189],
		)
	if (s.cloth)
		add(
			s.tent ? 'Shelter guests → 1 timber' : 'Raise a guest tent',
			{ cloth: 1 },
			s.tent ? { wood: 1 } : { tent: 1 },
			'Welcome your visitors.',
			[21, 20, 18],
		)
	return jobs
}
export function exchange(s: Stock, o: Offer) {
	const next = { ...s }
	for (const goods of [o.cost, o.gain]) {
		for (const [k, value] of Object.entries(goods)) {
			const key = k as keyof Stock
			next[key] += goods === o.cost ? -value : value
			if (next[key] < 0) return s
		}
	}
	if (used(next) > capacity(next) || cargo.some((k) => next[k] > 2)) return s
	return next
}
