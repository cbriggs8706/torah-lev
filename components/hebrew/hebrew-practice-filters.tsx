'use client'

import { useId, useState, type ReactNode } from 'react'

import ActivityFilterButton from '@/components/filters/activity-filter-button'
import LessonFilter from '@/components/filters/filter-lesson'
import { Button } from '@/components/ui/button'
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

	return (
		<>
			<div className="flex justify-center">
				<ActivityFilterButton open={filters.open} controls={filtersId}
					onToggle={() => filters.setOpen((current) => !current)} />
			</div>
			<div id={filtersId} hidden={!filters.open} className="space-y-4 rounded-xl border border-slate-200 p-4">
				<LessonFilter data={pool} selectedLessons={filters.selectedLessons} setSelectedLessons={filters.setSelectedLessons} />
				<div className="flex flex-wrap items-end gap-4">
					<label className="space-y-1">
						<span className="block font-medium">Mastery</span>
						<select className="min-h-11 rounded-lg border border-slate-400 bg-white px-3" value={filters.mastery}
							onChange={(event) => {
								const value = event.target.value
								if (value === 'all' || value === 'mastered' || value === 'unmastered') filters.setMastery(value)
							}}>
							<option value="all">All eligible words</option>
							<option value="mastered">Mastered only</option>
							<option value="unmastered">Unmastered only</option>
						</select>
					</label>
					<label className="flex min-h-11 items-center gap-2">
						<input type="checkbox" checked={filters.withNiqqud}
							onChange={(event) => filters.setWithNiqqud(event.target.checked)} />
						Show niqqud
					</label>
					{extraOptions}
				</div>
				{emptyMessage && <p role="status">{emptyMessage}</p>}
				<Button type="button" variant="primary" disabled={!!emptyMessage} onClick={onStart}>
					Start filtered round
				</Button>
			</div>
		</>
	)
}
