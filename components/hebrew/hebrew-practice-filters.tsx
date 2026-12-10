'use client'

import { useId, useState, type ReactNode } from 'react'

import ActivityFilterButton from '@/components/filters/activity-filter-button'
import LessonFilter from '@/components/filters/filter-lesson'
import { Button } from '@/components/ui/button'
import { usePracticeLocale } from '@/components/hebrew/hebrew-practice-locale'
import { getPracticeMessages } from '@/lib/hebrew-practice-translations'
import type { PracticeMastery } from '@/lib/hebrew-practice-filters'

type LessonItem = { lessons: string[] }

export function useHebrewPracticeFilters(pool: readonly LessonItem[]) {
	const [open, setOpen] = useState(false)
	const [selectedLessons, setSelectedLessons] = useState(() => [...new Set(pool.flatMap((word) => word.lessons))])
	const [mastery, setMastery] = useState<PracticeMastery>('all')
	const [withNiqqud, setWithNiqqud] = useState(true)
	return { open, setOpen, selectedLessons, setSelectedLessons, mastery, setMastery, withNiqqud, setWithNiqqud }
}

export default function HebrewPracticeFilters({ pool, filters, onStart, emptyMessage, extraOptions }: {
	pool: LessonItem[]
	filters: ReturnType<typeof useHebrewPracticeFilters>
	onStart: () => void
	emptyMessage?: string
	extraOptions?: ReactNode
}) {
	const filtersId = useId()
	const text = getPracticeMessages(usePracticeLocale())

	return (
		<>
			<div className="flex justify-center">
				<ActivityFilterButton open={filters.open} controls={filtersId} labels={text}
					onToggle={() => filters.setOpen((current) => !current)} />
			</div>
			<div id={filtersId} hidden={!filters.open} className="space-y-4 rounded-xl border border-slate-200 p-4">
				<LessonFilter data={pool} selectedLessons={filters.selectedLessons} setSelectedLessons={filters.setSelectedLessons} labels={text} />
				<div className="flex flex-wrap items-end gap-4">
					<label className="space-y-1">
						<span className="block font-medium">{text.mastery}</span>
						<select className="min-h-11 rounded-lg border border-slate-400 bg-white px-3" value={filters.mastery}
							onChange={(event) => {
								const value = event.target.value
								if (value === 'all' || value === 'mastered' || value === 'unmastered') filters.setMastery(value)
							}}>
							<option value="all">{text.allWords}</option>
							<option value="mastered">{text.mastered}</option>
							<option value="unmastered">{text.unmastered}</option>
						</select>
					</label>
					<label className="flex min-h-11 items-center gap-2">
						<input type="checkbox" checked={filters.withNiqqud}
							onChange={(event) => filters.setWithNiqqud(event.target.checked)} />
						{text.niqqud}
					</label>
					{extraOptions}
				</div>
				{emptyMessage && <p role="status">{emptyMessage}</p>}
				<Button type="button" variant="primary" disabled={!!emptyMessage} onClick={onStart}>
					{text.start}
				</Button>
			</div>
		</>
	)
}
