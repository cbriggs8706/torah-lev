import { masei } from './masei'
export type Stage = [
	id: string,
	title: string,
	reference: string,
	summary: string,
	date?: string,
	places?: string[],
	journey?: string,
]
type Stop = [
	id: string,
	place: string,
	title: string,
	reference: string,
	summary: string,
	date: string,
]
function journey(name: string, stops: Stop[]): Stage[] {
	return stops.map(([id, , title, reference, summary, date], index) => [
		id,
		title,
		reference,
		summary,
		date,
		Array.from(new Set(stops.slice(0, index + 1).map((stop) => stop[1]))),
		name,
	])
}
export const early: Stage[] = [
	...journey('Avraham', [
		[
			'ur',
			'Ur',
			'Avraham in Ur',
			'Gen 11:27–31',
			'Terah takes Avram, Sarai and Lot from Ur toward Canaan. The location of Ur is debated.',
			'Before 2023 AM',
		],
		[
			'abraham',
			'Haran',
			'Ur to Haran',
			'Gen 11:31–32',
			'The family settles in Haran before Avram continues toward Canaan.',
			'Before 2023 AM',
		],
		[
			'shechem',
			'Shechem',
			'Into Canaan',
			'Gen 12:1–7',
			'At age 75 Avram leaves Haran. At Shechem, near the oak of Moreh, he builds an altar.',
			'2023 AM',
		],
		[
			'bethel',
			'Bethel',
			'Near Bethel',
			'Gen 12:8–9',
			'Avram pitches his tent with Bethel to the west and Ai to the east, then travels toward the Negev.',
			'2023 AM',
		],
	]),
	[
		'goshen',
		'Joseph in Egypt',
		'Gen 41:45 · 47:1–12',
		'Joseph marries Asenath, daughter of a priest of On. His family settles in Goshen in the eastern Nile Delta.',
		'2238 AM',
		['Goshen', 'Heliopolis', 'Rameses'],
	],
	[
		'slavery',
		'Slavery in Egypt',
		'Ex 1:8–22 · Ps 78:12',
		'Pharaoh forces the Israelites to build the storage cities Pithom and Rameses. The Psalms recall signs in the fields of Zoan. Goshen marks the approximate area of settlement.',
		'Before 2448 AM',
		['Pithom', 'Rameses', 'Goshen', 'Zoan'],
	],
	...journey(
		'Yetziat Mitzraim',
		masei.map(({ id, name, number, ref }): Stop => [
			id,
			name,
			number === 1 ? 'Leaving Egypt' : name,
			ref,
			number === 1
				? 'Bnei Yisrael leave Rameses on the fifteenth of Nisan, the day after Pesach.'
				: number === 34
					? 'Aaron dies on Mount Hor in the fortieth year.'
					: number === 42
						? 'The final camp extends along the Jordan from Beth-jeshimoth to Abel-shittim, opposite Jericho.'
						: 'From ' +
							masei[number - 2].name +
							' to ' +
							name +
							'. Tap a stop to read the pesukim.',
			number <= 12
				? '2448 AM'
				: number === 13
					? '2449 AM'
					: number < 33
						? 'Wilderness years'
						: 'Year 40',
		]),
	),
	[
		'jordan-crossing',
		'Across the Jordan',
		'Josh 3:16–17 · 4:19',
		'Under Joshua the people cross opposite Jericho and camp at Gilgal, east of the city.',
		'2488 AM',
		['Plains of Moab', 'Jericho'],
	],
]
export const late: Stage[] = [
	[
		'kingdom',
		'David’s kingdom',
		'2 Sam 5:1–12',
		'David rules first in Hebron and then in Jerusalem. Hiram of Tyre supplies cedar and craftsmen.',
		'c. 1000 BC',
		['Jerusalem', 'Hebron', 'Tyre'],
	],
	[
		'divided',
		'Divided kingdoms',
		'1 Kgs 12:25–33 · 16:24',
		'Jeroboam establishes sanctuaries at Bethel and Dan. Later Omri builds Samaria, capital of the northern kingdom. Jerusalem remains Judah’s capital.',
		'c. 930 BC',
		['Samaria', 'Jerusalem', 'Bethel', 'Dan'],
	],
	[
		'assyria',
		'Assyrian exile',
		'2 Kgs 17:5–6',
		'After Samaria falls, Assyria deports Israelites to Halah, the Habor in Gozan and towns of the Medes.',
		'c. 722–721 BC',
		['Samaria', 'Halah', 'Habor', 'Gozan', 'Media', 'Assyria'],
	],
	[
		'babylon',
		'Judah deported',
		'2 Kgs 24:10–17',
		'Nebuchadnezzar takes King Jehoiachin, officials and skilled workers from Jerusalem into exile in Babylon.',
		'597 BC',
		['Jerusalem', 'Babylon'],
	],
	[
		'fall',
		'Jerusalem falls',
		'2 Kgs 25:1–21',
		'Jerusalem and its temple are burned. Zedekiah is brought to Riblah and taken captive to Babylon.',
		'587/586 BC',
		['Jerusalem', 'Riblah', 'Babylon'],
	],
	[
		'refuge-egypt',
		'Flight to Egypt',
		'Jer 43:5–9 · 44:1',
		'Refugees from Judah reach Tahpanhes. Jeremiah addresses Judeans living in Migdol, Tahpanhes, Memphis and Pathros.',
		'After 586 BC',
		['Tahpanhes', 'Memphis', 'Migdol', 'Pathros'],
	],
	[
		'exile',
		'Life in exile',
		'Ezek 1:1–3 · 3:15 · Ps 137',
		'Ezekiel describes the exiles at Tel-abib beside the Chebar canal. Psalm 137 recalls the rivers of Babylon. These accounts span the exile.',
		'6th century BC',
		['Chebar', 'Tel-abib', 'Babylon'],
	],
	[
		'persia',
		'Persian rule',
		'Ezra 1:1–4 · 6:1–5',
		'Cyrus of Persia conquers Babylon in 539 BC. Ezra describes his permission to rebuild the temple in Jerusalem and a record later found at Ecbatana in Media. Persia marks the homeland of the empire.',
		'539–538 BC',
		['Persia', 'Babylon', 'Ecbatana', 'Jerusalem', 'Media'],
	],
	[
		'return',
		'Return to Zion',
		'Ezra 2:1–2 · 3:8–13 · 6:15',
		'Returnees from Babylon begin rebuilding in Jerusalem. The second temple is completed in the sixth year of Darius.',
		'c. 538–515 BC',
		['Jerusalem', 'Babylon'],
	],
	[
		'esther',
		'Esther in Susa',
		'Est 1:1–9 · 2:5–8 · Dan 8:2',
		'Esther’s story opens in the Persian royal citadel at Susa. Daniel’s earlier vision places Susa in Elam beside the Ulai.',
		'Persian period',
		['Susa', 'Ulai', 'Elam', 'Persia', 'Media'],
	],
	[
		'nehemiah',
		'Nehemiah',
		'Neh 1:1–2:18',
		'In Susa, Nehemiah hears about Jerusalem’s broken walls. With permission from Artaxerxes he travels to Jerusalem to rebuild them.',
		'c. 445–444 BC',
		['Susa', 'Jerusalem'],
	],
]
