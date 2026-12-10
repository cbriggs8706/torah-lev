import { HebrewPracticeNotice } from '@/components/hebrew/hebrew-practice-locale'

import HebrewPracticePage from '@/components/hebrew/hebrew-practice-page'

import HebrewGenders from '@/components/hebrew/hebrew-genders'
import { getCurrentUserActiveCourseId } from '@/db/queries'
import { getSession } from '@/lib/auth'
import { createGenderRound, GENDERS_COURSE_IDS } from '@/lib/genders'
import { loadGenderWordPool } from '@/lib/server/genders'

export default async function GendersPage() {
	const session = await getSession()
	const userId = session?.user?.id

	let content
	if (!userId || userId.startsWith('guest')) {
		content = <HebrewPracticeNotice reason="signIn" route="/he/genders" />
	} else {
		const courseId = await getCurrentUserActiveCourseId()
		if (!courseId || !GENDERS_COURSE_IDS.includes(courseId)) {
			content = <HebrewPracticeNotice reason="chooseCourse" route="/he/genders" />
		} else {
			const pool = await loadGenderWordPool(userId, courseId)
			const initialRound = createGenderRound(pool)
			content = initialRound.length ? (
				<HebrewGenders pool={pool} initialRound={initialRound} />
			) : (
				<HebrewPracticeNotice reason="genderUnavailable" route="/he/genders" />
			)
		}
	}

	return (
		<HebrewPracticePage titleKey="nav.genders" hebrewTitle="מִין דִּקְדּוּקִי">
			{content}
		</HebrewPracticePage>
	)
}
