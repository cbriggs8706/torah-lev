'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import Link from 'next/link'
import Image from 'next/image'

import { normalizeSidebarLocale, getSidebarLabel } from '@/lib/sidebar-translations'
import { getPracticeMessages } from '@/lib/hebrew-practice-translations'
import type { SidebarLocale } from '@/types/sidebar'

const PracticeLocale = createContext<SidebarLocale>('en')

export function usePracticeLocale() {
	return useContext(PracticeLocale)
}

export function HebrewPracticeLocale({ initialLocale, children }: {
	initialLocale: SidebarLocale
	children: ReactNode
}) {
	const [locale, setLocale] = useState(initialLocale)
	useEffect(() => {
		function change(event: Event) {
			const { detail } = event as CustomEvent<{ locale?: string }>
			setLocale(normalizeSidebarLocale(detail?.locale))
		}
		window.addEventListener('sidebar-locale-changed', change)
		return () => window.removeEventListener('sidebar-locale-changed', change)
	}, [])
	return (
		<PracticeLocale.Provider value={locale}>
			<div lang={locale} dir={locale === 'he' ? 'rtl' : 'ltr'} className="w-full">
				{children}
			</div>
		</PracticeLocale.Provider>
	)
}

export function HebrewPracticeNotice({ reason, route }: {
	reason: 'signIn' | 'chooseCourse' | 'genderUnavailable' | 'suffixUnavailable'
	route: string
}) {
	const locale = usePracticeLocale()
	const text = getPracticeMessages(locale)
	const href = reason === 'signIn' ? `/auth/signin?callbackUrl=${encodeURIComponent(route)}`
		: reason === 'chooseCourse' ? '/curriculum' : '/he/learn'
	const action = reason === 'signIn' ? getSidebarLabel(locale, 'actions.logIn')
		: reason === 'chooseCourse' ? getSidebarLabel(locale, 'courses.viewCourses') : text.continue
	return (
		<div className="space-y-2 text-center">
			<p>{text[reason]}</p>
			<Link href={href} className="font-semibold underline">{action}</Link>
		</div>
	)
}

export function HebrewPracticeTitle({ titleKey, hebrewTitle }: {
	titleKey: 'nav.genders' | 'nav.possessiveSuffixes'
	hebrewTitle: string
}) {
	const locale = usePracticeLocale()
	return (
		<header className="flex w-full flex-col items-center">
			<Image src="/gameIcons/groupSort.png" alt="" width={48} height={48} />
			<h1 className="my-6 text-center font-cardo text-4xl text-neutral-800 sm:text-6xl">
				<span lang="he" dir="rtl">{hebrewTitle}</span>
				{locale !== 'he' && <span className="mt-2 block font-sans text-base font-bold">{getSidebarLabel(locale, titleKey)}</span>}
			</h1>
		</header>
	)
}
