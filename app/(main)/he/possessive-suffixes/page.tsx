import Link from 'next/link'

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
		content = (
			<p>
				<Link className="font-semibold underline" href="/auth/signin?callbackUrl=%2Fhe%2Fpossessive-suffixes">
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
			const { vocabulary, completedLessons, masteredIds } = await loadHebrewPracticeVocabulary(userId, courseId)
			const pool = getPossessiveWordPool(vocabulary, completedLessons, masteredIds)
			const initialRound = createPossessiveRound(pool, 'both')
			content = initialRound.length ? (
				<HebrewPossessiveSuffixes pool={pool} initialRound={initialRound} />
			) : (
				<p>
					Your completed lessons don&apos;t have eligible nouns with possessive suffixes yet. <Link className="font-semibold underline" href="/he/learn">
						Continue learning
					</Link>{' '}and check back after completing more lessons.
				</p>
			)
		}
	}

	return (
		<section className="mx-auto w-full max-w-5xl space-y-4 px-4 py-6">
			<h1 className="text-3xl font-bold text-neutral-900">Possessive Suffixes</h1>
			{content}
		</section>
	)
}
