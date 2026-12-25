import text from './bamidbar33.json'

// The opening departure and the account of Aaron's death interrupt the
// one-verse-per-stage pattern. Each row starts at the arrival verse.
const itinerary: [place: string, verse: number, id?: string][] = [
	['Rameses', 3, 'exodus'],
	['Succoth (Egypt)', 5, 'succoth'],
	['Etham', 6],
	['Pi-hahiroth', 7, 'sea'],
	['Marah', 8],
	['Elim', 9],
	['Yam Suf', 10],
	['Wilderness of Sin', 11],
	['Dophkah', 12],
	['Alush', 13],
	['Rephidim', 14],
	['Wilderness of Sinai', 15, 'sinai'],
	['Kibroth-hattaavah', 16],
	['Hazeroth', 17],
	['Rithmah', 18],
	['Rimmon-perez', 19],
	['Libnah (wilderness)', 20],
	['Rissah', 21],
	['Kehelathah', 22],
	['Mount Shepher', 23],
	['Haradah', 24],
	['Makheloth', 25],
	['Tahath', 26],
	['Terah', 27],
	['Mithkah', 28],
	['Hashmonah', 29],
	['Moseroth', 30],
	['Bene-jaakan', 31],
	['Hor-haggidgad', 32],
	['Jotbathah', 33],
	['Abronah', 34],
	['Ezion-geber', 35, 'ezion'],
	['Kadesh-barnea', 36, 'kadesh'],
	['Mount Hor', 37, 'hor'],
	['Zalmonah', 41],
	['Punon', 42],
	['Oboth', 43],
	['Iye-abarim', 44],
	['Dibon-gad', 45],
	['Almon-diblathaim', 46],
	['Mountains of Abarim', 47],
	['Plains of Moab', 48, 'moab'],
]
const verses: Record<number, string> = text
export const masei = itinerary.map(([name, start, id], index) => {
	const end = itinerary[index + 1]?.[1] ?? 49
	return {
		name,
		id:
			id ??
			name
				.toLowerCase()
				.replace(/[^a-z]+/g, '-')
				.replace(/-$/, ''),
		number: index + 1,
		ref: 'Bamidbar 33:' + start + '–' + end,
		pesukim: Array.from({ length: end - start + 1 }, (_, j) => ({
			verse: start + j,
			he: verses[start + j],
		})),
	}
})
