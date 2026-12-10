import { and, eq } from 'drizzle-orm'

import db from '@/db/drizzle'
import { getCourseLessons } from '@/db/queries'
import { flashcardUserState } from '@/db/schema'
import { getGenderWordPool } from '@/lib/genders'
import { getHebrewVocabByCourseId } from '@/lib/server/vocab'

export async function loadGenderWordPool(userId: string, courseId: number) {
	const [vocabulary, courseLessons, masteredCards] = await Promise.all([
		getHebrewVocabByCourseId(courseId),
		getCourseLessons(userId),
		db
			.select({ cardId: flashcardUserState.cardId })
			.from(flashcardUserState)
			.where(and(
				eq(flashcardUserState.userId, userId),
				eq(flashcardUserState.courseId, courseId),
				eq(flashcardUserState.language, 'he'),
				eq(flashcardUserState.isMastered, true),
			)),
	])

	return getGenderWordPool(
		vocabulary,
		new Set(courseLessons.filter((lesson) => lesson.completed).map((lesson) => lesson.lessonNumber)),
		new Set(masteredCards.map(({ cardId }) => cardId)),
	)
}
