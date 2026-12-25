import { masei } from './masei'
import { world, cityNotes } from './world'
import places from './places.json'
import { early, late, type Stage } from './timeline'
export const stages: Stage[] = [
	...early,
	[
		'canaan',
		'Canaan',
		'Josh 12',
		'Before the allotments. Sites across the atlas serve as geographic references.',
	],
	[
		'east',
		'Across the Jordan',
		'Josh 13',
		'Reuben, Gad and half of Manasseh receive land east of the Jordan.',
	],
	[
		'judah',
		'Judah',
		'Josh 15',
		'Judah’s boundaries extend from the Salt Sea toward the Mediterranean.',
	],
	[
		'joseph',
		'House of Joseph',
		'Josh 16–17',
		'Ephraim and western Manasseh receive the central hills.',
	],
	[
		'lots',
		'Lots at Shiloh',
		'Josh 18–19:48',
		'Benjamin and the other lots follow. Shiloh marks the gathering.',
	],
	[
		'tribal-allotments',
		'Tribal inheritances',
		'Josh 19:49–51',
		'The allotments conclude at Shiloh. These are literary boundaries, not a record of occupation.',
	],
	[
		'refuge',
		'Cities of refuge',
		'Josh 20',
		'Six cities provide sanctuary, three on each side of the Jordan.',
	],
	[
		'levi',
		'Levitical cities',
		'Josh 21',
		'Levi receives towns and pastureland across the inheritances. Selected sites shown.',
	],
	[
		'migration',
		'Dan moves north',
		'Judg 18',
		'From Zorah and Eshtaol to Laish, renamed Dan. The dashed line connects endpoints only.',
	],
	...late,
]
export const canaan = early.length
export const defaultStage = stages.findIndex(
	(s) => s[0] === 'tribal-allotments',
)
export const migration = stages.length - late.length - 1
export const last = stages.length - 1
export function featured(i: number) {
	return (stages[i][5] ?? []).map((name) => sites.find((e) => e.name === name)!)
}
export function periodDate(i: number) {
	return (
		stages[i][4] ??
		(i === migration
			? 'Judges era'
			: i === canaan
				? '2488 AM'
				: 'c. 2495–2502 AM')
	)
}
export const chronologies = [{ id: 'narrative', stages }]
export function year(n: number) {
	if (!Number.isInteger(n) || !n) throw RangeError()
	return Math.abs(n) + (n < 0 ? ' BC' : ' AD')
}
export const next = (i: number) => Math.min(i + 1, stages.length - 1)
export const languages = {
	hebrew: 'Hebrew · pointed',
	plain: 'Hebrew · unpointed',
	en: 'English',
	latin: 'Transliteration',
}
export const layers = [
	'Tribal territories',
	'Biblical cities',
	'Physical geography',
	'Boundaries',
	'Levitical cities',
	'Cities of refuge',
	'Confidence marks',
]
export const normalize = (s: string) =>
	s
		.normalize('NFD')
		.replace(/[\u0591-\u05bd\u05bf-\u05c2\u05c4\u05c5\u05c7]/g, '')
		.toLowerCase()
export const tribes = [
	[
		'Judah',
		'יְהוּדָה',
		'Yehudah',
		'#af364d',
		2,
		'Josh 15',
		'From the southern highlands to the coast. Philistine cities appear in the list despite contested control.',
		35.14,
		31.36,
	],
	[
		'Simeon',
		'שִׁמְעוֹן',
		'Shimon',
		'#e897aa',
		4,
		'Josh 19:1–9',
		'Towns within Judah around Beersheba. The outline groups sites loosely.',
		34.72,
		31.17,
	],
	[
		'Benjamin',
		'בִּנְיָמִן',
		'Binyamin',
		'#8353ac',
		4,
		'Josh 18:11–28',
		'Between Judah and Joseph, from Jericho toward the western hills.',
		35.31,
		31.86,
	],
	[
		'Dan',
		'דָּן',
		'Dan',
		'#516db4',
		4,
		'Josh 19:40–48',
		'The original western lot includes the Sorek foothills. See Judges 18 for Laish.',
		34.86,
		31.93,
	],
	[
		'Ephraim',
		'אֶפְרַיִם',
		'Efrayim',
		'#259a97',
		3,
		'Josh 16',
		'The central ridge south of the brook Kanah, with towns inside Manasseh.',
		35.22,
		32.06,
	],
	[
		'Manasseh',
		'מְנַשֶּׁה',
		'Menasheh',
		'#347b55',
		1,
		'Josh 13:29–31; 17',
		'Bashan in the east and hill country north of Ephraim in the west. Outlying towns cross other lots.',
		35.18,
		32.36,
	],
	[
		'Reuben',
		'רְאוּבֵן',
		'Reuven',
		'#d2734b',
		1,
		'Josh 13:15–23',
		'Plateau above the Arnon gorge, east of the Salt Sea.',
		35.77,
		31.65,
	],
	[
		'Gad',
		'גָּד',
		'Gad',
		'#8fa94f',
		1,
		'Josh 13:24–28',
		'Jordan lowlands and the hills of Gilead toward Rabbah.',
		35.83,
		32.28,
	],
	[
		'Issachar',
		'יִשָּׂשכָר',
		'Yissakhar',
		'#d99a26',
		4,
		'Josh 19:17–23',
		'The Jezreel plain below Tabor, reaching the Jordan.',
		35.38,
		32.57,
	],
	[
		'Zebulun',
		'זְבוּלֻן',
		'Zevulun',
		'#3489bc',
		4,
		'Josh 19:10–16',
		'Lower Galilee between the plain and the hills near Hannathon.',
		35.27,
		32.76,
	],
	[
		'Asher',
		'אָשֵׁר',
		'Asher',
		'#88872f',
		4,
		'Josh 19:24–31',
		'The coastal strip north of Carmel toward Sidon. Coastal control remained incomplete.',
		35.2,
		33.13,
	],
	[
		'Naphtali',
		'נַפְתָּלִי',
		'Naftali',
		'#a57dcc',
		4,
		'Josh 19:32–39',
		'Upper Galilee and the heights above Chinnereth. The northern limit is uncertain.',
		35.47,
		33,
	],
	[
		'Levi',
		'לֵוִי',
		'Levi',
		'#88531c',
		7,
		'Josh 21',
		'Dispersed towns with pastureland, including the cities of refuge.',
		0,
		0,
	],
	[
		'Joseph',
		'יוֹסֵף',
		'Yosef',
		'#316651',
		3,
		'Josh 16–17',
		'Ancestral grouping of Ephraim and Manasseh. Their allotments are drawn separately.',
		0,
		0,
	],
] as const
export const refuge = [
	'Kedesh',
	'Shechem',
	'Hebron',
	'Bezer',
	'Ramoth-gilead',
	'Golan',
]
export const levi = [
	...refuge,
	'Juttah',
	'Eshtemoa',
	'Libnah',
	'Debir',
	'Beth-shemesh',
	'Gibeon',
	'Geba',
	'Anathoth',
	'Gezer',
	'Aijalon',
	'Taanach',
	'Jokneam',
	'Daberath',
	'Kishion',
	'En-gannim',
	'Rehob',
	'Jahaz',
	'Heshbon',
	'Mahanaim',
	'Jazer',
]
const geography: [string, string, string, number, number, string][] = [
	['Mediterranean Sea', 'הַיָּם הַגָּדוֹל', 'HaYam HaGadol', 34.55, 32.6, 'Num 34:6'],
	['Dead Sea', 'יָם הַמֶּלַח', 'Yam HaMelah', 35.48, 31.48, 'Josh 15:2'],
	['Sea of Galilee', 'יָם כִּנֶּרֶת', 'Yam Kinneret', 35.59, 32.81, 'Num 34:11'],
	['Jordan River', 'הַיַּרְדֵּן', 'HaYarden', 35.56, 32.32, 'Josh 3'],
	['Negev', 'הַנֶּגֶב', 'HaNegev', 34.87, 30.81, 'Gen 12:9'],
	['Gilead', 'גִּלְעָד', 'Gilad', 35.86, 32.42, 'Num 32'],
	['Bashan', 'הַבָּשָׁן', 'HaBashan', 36.39, 32.92, 'Deut 3'],
	['Arnon', 'אַרְנוֹן', 'Arnon', 35.86, 31.43, 'Num 21:13'],
	['Jabbok', 'יַבֹּק', 'Yabbok', 35.96, 32.18, 'Gen 32:22'],
	['Yarmouk', 'יַרְמוּךְ', 'Yarmukh', 35.8, 32.71, 'Later name'],
	[
		'Judean wilderness',
		'מִדְבַּר יְהוּדָה',
		'Midbar Yehudah',
		35.32,
		31.58,
		'Ps 63:1',
	],
	['Sharon Plain', 'הַשָּׁרוֹן', 'HaSharon', 34.91, 32.34, 'Isa 35:2'],
	['Jezreel Valley', 'עֵמֶק יִזְרְעֶאל', 'Emek Yizreel', 35.28, 32.59, 'Josh 17:16'],
	['Jordan Valley', 'כִּכַּר הַיַּרְדֵּן', 'Kikkar HaYarden', 35.51, 31.98, 'Gen 13:10'],
	[
		'Coastal Plain',
		'מִישׁוֹר הַחוֹף',
		'Mishor HaHof',
		34.65,
		31.72,
		'Descriptive modern term',
	],
]
export const vocabulary = [
	'הַר mountain',
	'נָהָר river',
	'יָם sea',
	'מִדְבָּר wilderness',
	'עִיר city',
	'אֶרֶץ land',
	'עֵמֶק valley',
	'נַחַל wadi',
	'גְּבוּל boundary',
	'שֵׁבֶט tribe',
	'מַמְלָכָה kingdom',
	'בְּאֵר well',
	'מַעְיָן spring',
	'דֶּרֶךְ way',
]
export type Entry = {
	id: string
	name: string
	he: string
	latin: string
	kind: string
	xy: number[]
	from: number
	refs: string[]
	note: string
	alias?: string
	tribes: string[]
	color?: string
	sites?: (typeof places)[number]['sites']
	source?: string
}
export const groups: Entry[] = tribes.map(
	([name, he, latin, color, from, ref, note, x, y]) => ({
		id: name.toLowerCase(),
		name,
		he,
		latin,
		color,
		from: from + canaan,
		refs: [ref],
		note,
		xy: [x, y],
		kind: 'Tribe',
		tribes: [],
	}),
)
export const sites: Entry[] = [
	...world.map((e) => ({ ...e, from: 0, tribes: [] })),
	...places.map((p) => ({
		...p,
		id: p.name.toLowerCase().replace(/[()]/g, '').replaceAll(' ', '-'),
		kind: p.kind ?? (p.name.startsWith('Mount') ? 'Mountain' : 'City'),
		from: 0,
		xy: p.sites[0].xy,
		note: p.note ?? cityNotes[p.name] ?? '',
	})),
	...geography.map(([name, he, latin, x, y, ref]) => ({
		name,
		he,
		latin,
		id: name.toLowerCase().replace(/[()]/g, '').replaceAll(' ', '-'),
		kind: 'Geography',
		xy: [x, y],
		refs: [ref],
		from: 0,
		note: 'Approximate label position',
		tribes: [],
	})),
]
export const stations = masei.map((stop) => ({
	...stop,
	site: sites.find((site) => site.name === stop.name)!,
	stage: stages.findIndex((s) => s[0] === stop.id),
}))
export const entries = [...sites, ...groups]
const searchKey = (value: string) => normalize(value).replace(/['’\s-]/g, '')
export function search(q: string) {
	const query = searchKey(q)
	if (!query) return entries
	const exact: Entry[] = [],
		partial: Entry[] = []
	for (const e of entries) {
		const names = [e.he, e.name, e.latin, ...(e.alias || '').split('·')].map(
			searchKey,
		)
		if (names.includes(query)) exact.push(e)
		else if (names.some((name) => name.includes(query))) partial.push(e)
	}
	return [...exact, ...partial]
}
export const related = (id: string, t: string) =>
	id === t || (id === 'joseph' && ['ephraim', 'manasseh'].includes(t))
export const associated = (id: string, e: Entry) =>
	id === 'levi' ? levi.includes(e.name) : e.tribes.some((t) => related(id, t))
export const confidence = (e: Entry) => {
	const score = e.sites?.[0].score ?? 0
	return ['Ai', 'Gilgal', 'Golan', 'Bezer', 'Ramoth-gilead'].includes(e.name) ||
		score < 500
		? 'Disputed'
		: score < 750
			? 'Possible'
			: score < 950
				? 'Probable'
				: 'Strong'
}
export function label(e: Entry, lang: string, i: number) {
	const [he, en, latin] =
		e.name === 'Dan' && e.kind === 'City' && i < migration
			? ['לַיִשׁ', 'Laish', 'Layish']
			: [e.he, e.name, e.latin]
	return lang === 'plain'
		? normalize(he)
		: lang === 'en'
			? en
			: lang === 'latin'
				? latin
				: he
}
export function initial(query: string) {
	// Only links deliberately created with Share view restore a saved session.
	const params = new URLSearchParams(query)
	const q = params.get('share') === '1' ? params : new URLSearchParams()
	const period = q.get('period')
	const i = stages.findIndex(
		(s) => s[0] === (period === 'departure' ? 'sinai' : period),
	)
	const lang = q.get('lang') ?? 'hebrew'
	const selected = (q.has('tribe') ? groups : sites).find(
		(e) => e.id === (q.get('tribe') ?? q.get('place')),
	)
	const [lat, lng, z] = (q.get('view') || '').split(',').map(Number)
	return {
		i: i < 0 ? defaultStage : i,
		east: q.get('up') !== 'north',
		hasLayers: /^[01]{7}$/.test(q.get('layers') || ''),
		lang: Object.hasOwn(languages, lang) ? lang : 'hebrew',
		selected,
		view:
			lat >= 14 && lat <= 50 && lng >= 16 && lng <= 58 && z >= 4 && z <= 12
				? { lat, lng, z }
				: null,
		hidden: (q.get('hide') || '')
			.split(',')
			.filter((k) => groups.some((e) => e.id === k)),
		bits: /^[01]{7}$/.test(q.get('layers') || '')
			? q.get('layers')!
			: '1111000',
	}
}
export function visible(
	t: Entry,
	i: number,
	enabled: boolean,
	hidden: string[],
	west = false,
) {
	return (
		enabled &&
		t.from <= i &&
		i <= migration &&
		!hidden.includes(t.id) &&
		!(west && t.id === 'manasseh' && i < canaan + 3)
	)
}
export const neighbors: Record<string, string> = {
	judah: 'Simeon, Dan, Benjamin',
	simeon: 'Judah',
	dan: 'Judah, Benjamin, Ephraim',
	benjamin: 'Judah, Dan, Ephraim',
	ephraim: 'Dan, Benjamin, Manasseh',
	manasseh: 'Ephraim, Issachar, Asher, Gad',
	reuben: 'Gad',
	gad: 'Reuben, Manasseh',
	issachar: 'Manasseh, Zebulun, Naphtali',
	zebulun: 'Asher, Naphtali, Issachar',
	asher: 'Manasseh, Zebulun, Naphtali',
	naphtali: 'Asher, Zebulun, Issachar',
}

// Inclusive historical years. A chronology can map dated intervals to narrative
// stages without changing the stages or their geographic data.
export type Calendar = {
	id: string
	source: string
	intervals: { first: number; last: number; stage: string }[]
}
export function atYear(calendar: Calendar, n: number) {
	year(n)
	return calendar.intervals.find((range) => range.first <= n && n <= range.last)
		?.stage
}
