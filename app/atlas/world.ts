// Area anchors indicate geographic context only. River anchors lie on the
// generalized Natural Earth centerlines, not at the mouths of the rivers.
export const world = [
	{
		id: 'canaan',
		name: 'Canaan',
		kind: 'Region',
		he: 'כְּנַעַן',
		latin: 'Kena’an',
		alias: 'Kanaan',
		xy: [35.17, 32.15],
		refs: ['Gen 12:5–7', 'Num 34:2–12'],
		source: 'ancient/a581f0c/canaan',
		note: 'Abram traveled from Haran to Canaan and came to Shechem. This regional label gives context for the tribal allotments. The extent of Canaan varies across biblical texts.',
	},
	{
		id: 'egypt',
		name: 'Egypt',
		kind: 'Region',
		he: 'מִצְרַיִם',
		latin: 'Mitzraim',
		alias: 'Mitzrayim · Mitsrayim · Mizraim',
		xy: [29.85, 29.54],
		refs: ['Gen 12:10', 'Gen 46:3–7', 'Exod 1:1–7'],
		source: 'ancient/af301ca/egypt',
		note: 'Abram went down to Egypt during a famine. Generations later, Jacob took his household there to join Joseph. The label marks the region around the lower Nile. Its borders changed over time.',
	},
	{
		id: 'nile',
		name: 'Nile',
		kind: 'River',
		he: 'הַיְאֹר',
		latin: 'HaYe’or',
		alias: 'היאור · Hayaor · HaYa’or · HaYeor · Yeor · Nile River',
		xy: [30.852, 27.58],
		refs: ['Gen 41:1–3', 'Exod 2:3–5', 'Exod 7:15–21'],
		source: 'ancient/a012705/nile',
		note: 'The Nile flows north through Egypt and divides into branches in the delta. Pharaoh dreams of cows rising from this river, and Moses’ mother places his basket among its reeds. The two modern delta branches shown here differ from ancient channels.',
	},
	{
		id: 'assyria',
		name: 'Assyria',
		kind: 'Region',
		he: 'אַשּׁוּר',
		latin: 'Ashur',
		alias: 'Asshur · Ashshur',
		xy: [42.68, 35.92],
		refs: ['Gen 2:14', '2 Kgs 17:5–6', '2 Kgs 19:36'],
		source: 'ancient/a3d1321/assyria',
		note: 'The Assyrian heartland lay along the upper Tigris. Nineveh became one of its royal capitals. This label locates the heartland without tracing the changing limits of the empire.',
	},
	{
		id: 'tigris',
		name: 'Tigris',
		kind: 'River',
		he: 'חִדֶּקֶל',
		latin: 'Hiddekel',
		alias: 'Chidekel · Hiddeqel',
		xy: [43.254, 35.523],
		refs: ['Gen 2:14', 'Dan 10:4'],
		source: 'ancient/a38ebfd/tigris',
		note: 'The Tigris flows past Nineveh in the Assyrian heartland. Genesis names it alongside the Euphrates, and Daniel describes standing on its bank.',
	},
	{
		id: 'euphrates',
		name: 'Euphrates',
		kind: 'River',
		he: 'פְּרָת',
		latin: 'Perat',
		alias: 'Prat · Phrath',
		xy: [40.205, 35.316],
		refs: ['Gen 2:14', 'Gen 15:18', 'Josh 1:4'],
		source: 'ancient/a62dec4/euphrates',
		note: 'The Euphrates runs southeast through Mesopotamia toward Babylon. Genesis and Joshua refer to it as the great river in descriptions of the land.',
	},
]

export const cityNotes: Record<string, string> = {
	Haran:
		'Terah’s household settled in Haran in northern Mesopotamia. Abram left here for Canaan, and Jacob later traveled here to find his mother’s family (Gen 28:10).',
	Nineveh:
		'This Assyrian city stood on the east bank of the Tigris. Jonah was sent here to call its people to repentance (Jonah 3:1–5).',
	Memphis:
		'This royal city stood near the head of the Nile delta. Isaiah names its princes alongside the princes of Zoan.',
	Babylon:
		'Babylon stood along the Euphrates. The book of Kings describes the deportation of people from Jerusalem to this city (2 Kgs 24:10–16).',
}
