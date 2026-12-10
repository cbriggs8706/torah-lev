import type { ReactNode } from 'react'
import Image from 'next/image'

import { FeedWrapper } from '@/components/feed-wrapper'

export default function HebrewPracticePage({ title, hebrewTitle, children }: {
	title: string
	hebrewTitle: string
	children: ReactNode
}) {
	return (
		<div className="flex flex-row-reverse gap-[48px] px-4 sm:px-6">
			<FeedWrapper>
				<div className="flex w-full flex-col items-center">
					<Image src="/gameIcons/groupSort.png" alt="" width={48} height={48} />
					<h1 className="my-6 text-center font-cardo text-4xl text-neutral-800 sm:text-6xl">
						<span lang="he" dir="rtl">{hebrewTitle}</span>
						<span className="mt-2 block font-sans text-base font-bold">{title}</span>
					</h1>
					{children}
				</div>
			</FeedWrapper>
		</div>
	)
}
