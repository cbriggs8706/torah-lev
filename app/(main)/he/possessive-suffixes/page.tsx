import { HebrewPracticeNotice } from '@/components/hebrew/hebrew-practice-locale'

import HebrewPracticePage from '@/components/hebrew/hebrew-practice-page'

import HebrewPossessiveSuffixes from '@/components/hebrew/hebrew-possessive-suffixes'
import { getCurrentUserActiveCourseId } from '@/db/queries'
import { getSession } from '@/lib/auth'
import { GENDERS_COURSE_IDS } from '@/lib/genders'
import { createPossessiveRound, getPossessiveWordPool } from '@/lib/possessive-suffixes'
import { loadHebrewPracticeVocabulary } from '@/lib/server/hebrew-practice-vocabulary'

export default async function PossessiveSuffixesPage() {
	const session = await getSession()
	const userId = session?.user?.id

	let content
	if (!userId || userId.startsWith('guest')) {
		content = <HebrewPracticeNotice reason="signIn" route="/he/possessive-suffixes" />
	} else {
		const courseId = await getCurrentUserActiveCourseId()
		if (!courseId || !GENDERS_COURSE_IDS.includes(courseId)) {
			content = <HebrewPracticeNotice reason="chooseCourse" route="/he/possessive-suffixes" />
		} else {
			const { vocabulary, completedLessons, masteredIds } = await loadHebrewPracticeVocabulary(userId, courseId)
			const pool = getPossessiveWordPool(vocabulary, completedLessons, masteredIds)
			const initialRound = createPossessiveRound(pool, 'both')
			content = initialRound.length ? (
				<HebrewPossessiveSuffixes pool={pool} initialRound={initialRound} />
			) : (
				<HebrewPracticeNotice reason="suffixUnavailable" route="/he/possessive-suffixes" />
			)
		}
	}

	return (
		<HebrewPracticePage titleKey="nav.possessiveSuffixes" hebrewTitle="סוֹפִיּוֹת שַׁיָּכוּת">
			{content}
		</HebrewPracticePage>
	)
}
