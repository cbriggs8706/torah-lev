'use client'

import {
	DndContext,
	PointerSensor,
	useDraggable,
	useDroppable,
	useSensor,
} from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import { useEffect, useId, useMemo, useRef, useState } from 'react'

import LessonFilter from '@/components/filters/filter-lesson'
import { Button } from '@/components/ui/button'
import { createGenderRound, filterGenderWords, type Gender, type GenderWord } from '@/lib/genders'
import { cn } from '@/lib/utils'

const genderNames = { masculine: 'Masculine', feminine: 'Feminine' } as const

function Word({ word, selected, onSelect }: {
	word: GenderWord
	selected: boolean
	onSelect: () => void
}) {
	const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: word.id })

	return (
		<button
			ref={setNodeRef}
			{...attributes}
			{...listeners}
			type="button"
			aria-pressed={selected}
			onClick={onSelect}
			style={{ transform: CSS.Translate.toString(transform) }}
			className={cn(
				'relative min-h-12 touch-none rounded-lg border-2 bg-white px-4 py-2 text-2xl leading-relaxed text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700',
				selected ? 'border-sky-700 bg-sky-50' : 'border-slate-300',
				isDragging && 'z-10 shadow-lg',
			)}
		>
			<bdi lang="he" dir="rtl" className="font-cardo">{word.hebrew}</bdi>
		</button>
	)
}

function GenderTarget({ gender, disabled, onAssign }: {
	gender: Gender
	disabled: boolean
	onAssign: () => void
}) {
	const { isOver, setNodeRef } = useDroppable({ id: gender })
	return (
		<Button
			ref={setNodeRef}
			type="button"
			aria-disabled={disabled}
			variant="ghost"
			onClick={onAssign}
			className={cn(
				'h-auto min-h-16 w-full whitespace-normal rounded-xl border-2 border-dashed border-slate-400 bg-slate-50 px-2 text-slate-900',
				isOver && 'border-sky-700 bg-sky-100',
			)}
		>
			{genderNames[gender]}
		</Button>
	)
}

type Answer = { word: GenderWord; assigned: Gender }

export default function HebrewGenders({ pool, initialRound }: {
	pool: GenderWord[]
	initialRound: GenderWord[]
}) {
	const [round, setRound] = useState(initialRound)
	const [showFilters, setShowFilters] = useState(false)
	const [selectedLessons, setSelectedLessons] = useState(() => [...new Set(pool.flatMap((word) => word.lessons))])
	const [mastery, setMastery] = useState<'all' | 'mastered' | 'unmastered'>('all')
	const [withNiqqud, setWithNiqqud] = useState(true)
	const filteredPool = useMemo(
		() => filterGenderWords(pool, selectedLessons, mastery, withNiqqud),
		[pool, selectedLessons, mastery, withNiqqud],
	)
	const canStartRound = filteredPool.some((word) => word.gender === 'masculine')
		&& filteredPool.some((word) => word.gender === 'feminine')
	const [answers, setAnswers] = useState<Answer[]>([])
	const [selectedId, setSelectedId] = useState<number | null>(null)
	const pointer = useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
	const dndId = useId()
	const filtersId = useId()
	const heading = useRef<HTMLHeadingElement>(null)
	const instructions = useRef<HTMLParagraphElement>(null)
	const remaining = round.filter(({ id }) => !answers.some(({ word }) => word.id === id))
	const latest = answers.at(-1)
	const latestCorrect = latest?.word.gender === latest?.assigned
	const finished = remaining.length === 0
	const missed = answers.filter(({ word, assigned }) => word.gender !== assigned)
	const correct = answers.length - missed.length

	useEffect(() => {
		if (finished) heading.current?.focus()
	}, [finished])

	function assign(id: number | null, gender: Gender) {
		const word = remaining.find((item) => item.id === id)
		if (!word) return
		setAnswers((current) => current.some((answer) => answer.word.id === id)
			? current
			: [...current, { word, assigned: gender }])
		setSelectedId(null)
	}

	function start(words: GenderWord[]) {
		setRound(words)
		setAnswers([])
		setSelectedId(null)
		requestAnimationFrame(() => instructions.current?.focus())
	}

	function startFilteredRound() {
		if (!canStartRound) return
		start(createGenderRound(filteredPool))
		setShowFilters(false)
	}

	return (
		<div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 sm:p-6">
			<Button type="button" aria-expanded={showFilters} aria-controls={filtersId}
				onClick={() => setShowFilters((current) => !current)}>
				{showFilters ? 'Hide filters' : 'Show filters'}
			</Button>
			<div id={filtersId} hidden={!showFilters} className="space-y-4 rounded-xl border border-slate-200 p-4">
				<LessonFilter data={pool} selectedLessons={selectedLessons} setSelectedLessons={setSelectedLessons} />
				<div className="flex flex-wrap items-end gap-4">
					<label className="space-y-1">
						<span className="block font-medium">Mastery</span>
						<select className="min-h-11 rounded-lg border border-slate-400 bg-white px-3" value={mastery}
							onChange={(event) => {
								const value = event.target.value
								if (value === 'all' || value === 'mastered' || value === 'unmastered') setMastery(value)
							}}>
							<option value="all">All eligible words</option>
							<option value="mastered">Mastered only</option>
							<option value="unmastered">Unmastered only</option>
						</select>
					</label>
					<label className="flex min-h-11 items-center gap-2">
						<input type="checkbox" checked={withNiqqud}
							onChange={(event) => setWithNiqqud(event.target.checked)} />
						Show niqqud
					</label>
				</div>
				{!canStartRound && (
					<p role="status">Choose filters that include at least one masculine and one feminine noun.</p>
				)}
				<Button type="button" variant="primary" disabled={!canStartRound} onClick={startFilteredRound}>
					Start filtered round
				</Button>
			</div>
			{finished ? (
				<div className="space-y-4">
					<h2 ref={heading} tabIndex={-1} className="text-2xl font-bold">Round complete</h2>
					<p>{correct} of {round.length} correct</p>
					{missed.length > 0 && (
						<ul className="space-y-1" aria-label="Words to review">
							{missed.map(({ word }) => (
								<li key={word.id}>
									<bdi lang="he" dir="rtl" className="font-cardo text-xl">{word.hebrew}</bdi>
									{word.gloss && ` — ${word.gloss}`}
									{' · '}{genderNames[word.gender]}
								</li>
							))}
						</ul>
					)}
					<div className="flex flex-wrap gap-3">
						{missed.length > 0 && (
							<Button onClick={() => start(missed.map(({ word }) => word))}>Retry missed words</Button>
						)}
						<Button variant="primary" disabled={!canStartRound} onClick={startFilteredRound}>New round</Button>
					</div>
				</div>
			) : (
				<>
					<p ref={instructions} tabIndex={-1}>
						Select a word, then choose Masculine or Feminine. You can also drag a word to a category.
					</p>
					<p className="text-sm">{answers.length} of {round.length} sorted</p>
					<DndContext
						id={dndId}
						sensors={[pointer]}
						accessibility={{ screenReaderInstructions: {
							draggable: 'Press Enter or Space to select this word, then choose Masculine or Feminine.',
						} }}
						onDragEnd={({ active, over }) => {
							if (over?.id === 'masculine' || over?.id === 'feminine') {
								assign(Number(active.id), over.id)
							}
						}}
					>
						<ul aria-label="Words to sort" className="flex flex-wrap gap-3">
							{remaining.map((word) => (
								<li key={word.id}>
									<Word word={word} selected={selectedId === word.id}
										onSelect={() => setSelectedId(selectedId === word.id ? null : word.id)}
									/>
								</li>
							))}
						</ul>
						<div className="grid grid-cols-2 gap-3">
							<GenderTarget gender="masculine" disabled={selectedId === null} onAssign={() => assign(selectedId, 'masculine')} />
							<GenderTarget gender="feminine" disabled={selectedId === null} onAssign={() => assign(selectedId, 'feminine')} />
						</div>
					</DndContext>
				</>
			)}
			<div role="status" aria-atomic="true">
				{latest && (
					<div className={cn(
						'rounded-xl border p-4 sm:p-5',
						latestCorrect
							? 'border-emerald-200 bg-emerald-50 text-emerald-950'
							: 'border-amber-200 bg-amber-50 text-amber-950',
					)}>
						<p className="text-2xl font-bold">{latestCorrect ? 'Correct' : 'Incorrect'}</p>
						<p className="mt-1 text-lg leading-relaxed">
							<bdi lang="he" dir="rtl" className="font-cardo text-2xl">{latest.word.hebrew}</bdi>
							{latest.word.gloss && ` (${latest.word.gloss})`}
							{' is '}{genderNames[latest.word.gender].toLowerCase()}.
						</p>
					</div>
				)}
			</div>
		</div>
	)
}
