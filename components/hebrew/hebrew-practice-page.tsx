import type { ReactNode } from 'react'
import { cookies } from 'next/headers'

import { FeedWrapper } from '@/components/feed-wrapper'
import { HebrewPracticeLocale, HebrewPracticeTitle } from '@/components/hebrew/hebrew-practice-locale'
import { normalizeSidebarLocale } from '@/lib/sidebar-translations'

export default async function HebrewPracticePage({ titleKey, hebrewTitle, children }: {
	titleKey: 'nav.genders' | 'nav.possessiveSuffixes'
	hebrewTitle: string
	children: ReactNode
}) {
	const locale = normalizeSidebarLocale((await cookies()).get('sidebarLocale')?.value ?? 'he')
	return (
		<div className="flex flex-row-reverse gap-[48px] px-4 sm:px-6">
			<FeedWrapper>
				<HebrewPracticeLocale initialLocale={locale}>
					<HebrewPracticeTitle titleKey={titleKey} hebrewTitle={hebrewTitle} />
					{children}
				</HebrewPracticeLocale>
			</FeedWrapper>
		</div>
	)
}
