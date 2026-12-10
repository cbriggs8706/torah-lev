import Link from 'next/link'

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
		content = (
			<p>
				<Link className="font-semibold underline" href="/auth/signin?callbackUrl=%2Fhe%2Fgenders">
					Sign in
				</Link>{' '}to practice with vocabulary from your completed lessons.
			</p>
		)
	} else {
		const courseId = await getCurrentUserActiveCourseId()
		if (!courseId || !GENDERS_COURSE_IDS.includes(courseId)) {
			content = (
				<p>
					Choose a Hebrew course from the{' '}
					<Link className="font-semibold underline" href="/curriculum">curriculum</Link>
					{' '}to start practicing.
				</p>
			)
		} else {
			const pool = await loadGenderWordPool(userId, courseId)
			const initialRound = createGenderRound(pool)
			content = initialRound.length ? (
				<HebrewGenders pool={pool} initialRound={initialRound} />
			) : (
				<p>
					There aren&apos;t enough masculine and feminine nouns from your completed lessons
					to start a round yet. <Link className="font-semibold underline" href="/he/learn">
						Continue learning
					</Link>{' '}and check back after completing more lessons.
				</p>
			)
		}
	}

	return (
		<HebrewPracticePage title="Genders" hebrewTitle="מִין דִּקְדּוּקִי">
			{content}
		</HebrewPracticePage>
	)
}
