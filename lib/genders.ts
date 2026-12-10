import type { HebrewVocab } from '@/lib/vocab'

export type Gender = 'masculine' | 'feminine'
export type GenderWord = {
	id: number
	hebrew: string
	unpointed: string
	gloss: string
	gender: Gender
	mastered: boolean
	lessons: string[]
}

export const GENDERS_COURSE_IDS: readonly number[] = [6, 11, 14]

type VocabularyEntry = Pick<HebrewVocab,
	'id' | 'hebNiqqud' | 'heb' | 'eng' | 'type' | 'partOfSpeech' | 'genderPerson' | 'rootGender' | 'lessons'
>

const genderLabels: ReadonlyMap<string, Gender> = new Map([
	['m', 'masculine'], ['ms', 'masculine'], ['mp', 'masculine'],
	['masc', 'masculine'], ['masculine', 'masculine'],
	['f', 'feminine'], ['fs', 'feminine'], ['fp', 'feminine'],
	['fem', 'feminine'], ['feminine', 'feminine'],
])

function lessonKey(value: string) {
	return value.trim().replace(/^"([^"]+)"$/, '$1').trim()
}

export function getGenderWordPool(
	vocabulary: readonly VocabularyEntry[],
	completedLessons: ReadonlySet<string>,
	masteredIds: ReadonlySet<number>,
): GenderWord[] {
	const eligibleLessons = new Set([...completedLessons].map(lessonKey).filter(Boolean))
	const wordsBySpelling = new Map<string, GenderWord>()
	const conflicts = new Set<string>()
	const observedGenders = new Map<string, Gender>()

	for (const entry of vocabulary) {
		if (entry.id == null || (entry.type && entry.type.trim().toLowerCase() !== 'word')) continue
		const speech = entry.partOfSpeech
		if (!speech?.length || !speech.every(
			(label) => /^noun(?:\s*\((?:masc\.|fem\.)\s+(?:sg\.|pl\.)\))?$/i.test(label.trim()),
		)) continue

		const labels = [entry.rootGender, entry.genderPerson]
			.map((label) => label?.trim().toLowerCase())
			.filter((label): label is string => !!label && !/^[-–—]+$/.test(label))
		for (const label of speech) {
			const annotation = /\((masc|fem)\./i.exec(label)
			if (annotation) labels.push(annotation[1].toLowerCase())
		}
		const genders = new Set(labels.map((label) => genderLabels.get(label)))
		const [gender] = genders
		const hebrew = (entry.hebNiqqud.trim() || entry.heb.trim()).normalize('NFC')
		if (!hebrew) continue
		if (genders.size > 1) conflicts.add(hebrew)
		if (!gender || genders.size !== 1) continue
		const observed = observedGenders.get(hebrew)
		if (observed && observed !== gender) conflicts.add(hebrew)
		observedGenders.set(hebrew, gender)
		const previous = wordsBySpelling.get(hebrew)
		const lessons = entry.lessons.map(lessonKey).filter((lesson) => eligibleLessons.has(lesson))
		if (!lessons.length) continue
		const combinedLessons = [...new Set([...(previous?.lessons ?? []), ...lessons])]
		const mastered = masteredIds.has(entry.id)
		if (!previous || (mastered && !previous.mastered)) {
			wordsBySpelling.set(hebrew, {
				id: entry.id,
				hebrew,
				unpointed: (entry.heb.trim() || hebrew).normalize('NFKD').replace(/\p{M}/gu, '').normalize('NFC'),
				gloss: entry.eng.trim(),
				gender,
				mastered,
				lessons: combinedLessons,
			})
		} else {
			previous.lessons = combinedLessons
		}
	}

	return [...wordsBySpelling.values()].filter((word) => !conflicts.has(word.hebrew))
}

export function filterGenderWords(
	pool: readonly GenderWord[],
	selectedLessons: readonly string[],
	mastery: 'all' | 'mastered' | 'unmastered',
	withNiqqud: boolean,
) {
	const lessons = new Set(selectedLessons)
	const filtered = pool.filter((word) =>
		word.lessons.some((lesson) => lessons.has(lesson)) &&
		(mastery === 'all' || word.mastered === (mastery === 'mastered')),
	)
	if (withNiqqud) return filtered

	const words = new Map<string, GenderWord>()
	const conflicts = new Set<string>()
	for (const word of filtered) {
		const previous = words.get(word.unpointed)
		if (previous && previous.gender !== word.gender) conflicts.add(word.unpointed)
		if (!previous || (word.mastered && !previous.mastered)) {
			words.set(word.unpointed, { ...word, hebrew: word.unpointed })
		}
	}
	return [...words.values()].filter((word) => !conflicts.has(word.unpointed))
}

function shuffle<T>(values: readonly T[], random: () => number) {
	const shuffled = [...values]
	for (let index = shuffled.length - 1; index > 0; index--) {
		const other = Math.floor(random() * (index + 1))
		const current = shuffled[index]
		shuffled[index] = shuffled[other]
		shuffled[other] = current
	}
	return shuffled
}

export function createGenderRound(pool: readonly GenderWord[], random = Math.random) {
	const shuffled = shuffle(pool, random).sort((a, b) => Number(b.mastered) - Number(a.mastered))
	const masculine = shuffled.filter((word) => word.gender === 'masculine')
	const feminine = shuffled.filter((word) => word.gender === 'feminine')
	if (!masculine.length || !feminine.length) return []

	const balanced = [...masculine.slice(0, 5), ...feminine.slice(0, 5)]
	const selected = new Set(balanced)
	const fill = shuffled.filter((word) => !selected.has(word)).slice(0, 10 - balanced.length)
	return shuffle([...balanced, ...fill], random)
}
