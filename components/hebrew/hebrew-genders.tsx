'use client'

import {
	DndContext,
	PointerSensor,
	useDroppable,
	useSensor,
} from '@dnd-kit/core'
import { useEffect, useId, useMemo, useRef, useState } from 'react'

import { usePracticeLocale } from '@/components/hebrew/hebrew-practice-locale'
import { formatPracticeCount, getPracticeMessages, practiceDragAccessibility } from '@/lib/hebrew-practice-translations'
import HebrewPracticeFilters, { useHebrewPracticeFilters } from '@/components/hebrew/hebrew-practice-filters'
import SortableHebrewWord from '@/components/hebrew/sortable-hebrew-word'
import { Button } from '@/components/ui/button'
import { createGenderRound, filterGenderWords, type Gender, type GenderWord } from '@/lib/genders'
import { cn } from '@/lib/utils'

function GenderTarget({ gender, disabled, onAssign }: {
	gender: Gender
	disabled: boolean
	onAssign: () => void
}) {
	const text = getPracticeMessages(usePracticeLocale())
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
			{text[gender]}
		</Button>
	)
}

type Answer = { word: GenderWord; assigned: Gender }

export default function HebrewGenders({ pool, initialRound }: {
	pool: GenderWord[]
	initialRound: GenderWord[]
}) {
	const text = getPracticeMessages(usePracticeLocale())
	const [round, setRound] = useState(initialRound)
	const filters = useHebrewPracticeFilters(pool)
	const filteredPool = useMemo(
		() => filterGenderWords(pool, filters.selectedLessons, filters.mastery, filters.withNiqqud),
		[pool, filters.selectedLessons, filters.mastery, filters.withNiqqud],
	)
	const canStartRound = filteredPool.some((word) => word.gender === 'masculine')
		&& filteredPool.some((word) => word.gender === 'feminine')
	const [answers, setAnswers] = useState<Answer[]>([])
	const [selectedId, setSelectedId] = useState<number | null>(null)
	const pointer = useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
	const dndId = useId()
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
		filters.setOpen(false)
	}

	return (
		<div className="mx-auto w-full max-w-3xl space-y-5 rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 sm:p-6">
			<HebrewPracticeFilters pool={pool} filters={filters} onStart={startFilteredRound}
				emptyMessage={!canStartRound ? text.genderEmpty : undefined} />
			{finished ? (
				<div className="space-y-4">
					<h2 ref={heading} tabIndex={-1} className="text-2xl font-bold">{text.complete}</h2>
					<p>{formatPracticeCount(text.score, correct, round.length)}</p>
					{missed.length > 0 && (
						<ul className="space-y-1" aria-label={text.review}>
							{missed.map(({ word }) => (
								<li key={word.id}>
									<bdi lang="he" dir="rtl" className="font-cardo text-xl">{word.hebrew}</bdi>
									{word.gloss && <> — <bdi lang="en" dir="ltr">{word.gloss}</bdi></>}
									{' · '}{text[word.gender]}
								</li>
							))}
						</ul>
					)}
					<div className="flex flex-wrap gap-3">
						{missed.length > 0 && (
							<Button onClick={() => start(missed.map(({ word }) => word))}>{text.retry}</Button>
						)}
						<Button variant="primary" disabled={!canStartRound} onClick={startFilteredRound}>{text.newRound}</Button>
					</div>
				</div>
			) : (
				<>
					<p ref={instructions} tabIndex={-1}>
						{text.genderInstruction}
					</p>
					<p className="text-sm">{formatPracticeCount(text.sorted, answers.length, round.length)}</p>
					<DndContext
						id={dndId}
						sensors={[pointer]}
						accessibility={practiceDragAccessibility(text)}
						onDragEnd={({ active, over }) => {
							if (over?.id === 'masculine' || over?.id === 'feminine') {
								assign(Number(active.id), over.id)
							}
						}}
					>
						<ul aria-label={text.pool} className="flex flex-wrap gap-3">
							{remaining.map((word) => (
								<li key={word.id}>
									<SortableHebrewWord word={word} selected={selectedId === word.id}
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
						<p className="text-2xl font-bold">{latestCorrect ? text.correct : text.incorrect}</p>
						<p className="mt-1 text-lg leading-relaxed">
							<bdi lang="he" dir="rtl" className="font-cardo text-2xl">{latest.word.hebrew}</bdi>
							{latest.word.gloss && <> (<bdi lang="en" dir="ltr">{latest.word.gloss}</bdi>)</>}
							{' · '}{text[latest.word.gender]}
						</p>
					</div>
				)}
			</div>
		</div>
	)
}
