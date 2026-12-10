export type PracticeMastery = 'all' | 'mastered' | 'unmastered'

type PracticeWord = { hebrew: string; unpointed: string; mastered: boolean; lessons: string[] }

export function filterHebrewPracticeWords<T extends PracticeWord>(
	pool: readonly T[],
	selectedLessons: readonly string[],
	mastery: PracticeMastery,
	withNiqqud: boolean,
	classification: (word: T) => string,
) {
	const lessons = new Set(selectedLessons)
	const filtered = pool.filter((word) =>
		word.lessons.some((lesson) => lessons.has(lesson)) &&
		(mastery === 'all' || word.mastered === (mastery === 'mastered')),
	)
	if (withNiqqud) return filtered

	const words = new Map<string, T>()
	const conflicts = new Set<string>()
	for (const word of filtered) {
		const previous = words.get(word.unpointed)
		if (previous && classification(previous) !== classification(word)) conflicts.add(word.unpointed)
		if (!previous || (word.mastered && !previous.mastered)) {
			words.set(word.unpointed, { ...word, hebrew: word.unpointed })
		}
	}
	return [...words.values()].filter((word) => !conflicts.has(word.unpointed))
}
