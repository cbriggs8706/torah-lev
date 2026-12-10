import { getGenderWordPool } from '@/lib/genders'
import { loadHebrewPracticeVocabulary } from '@/lib/server/hebrew-practice-vocabulary'

export async function loadGenderWordPool(userId: string, courseId: number) {
	const { vocabulary, completedLessons, masteredIds } = await loadHebrewPracticeVocabulary(userId, courseId)
	return getGenderWordPool(vocabulary, completedLessons, masteredIds)
}
