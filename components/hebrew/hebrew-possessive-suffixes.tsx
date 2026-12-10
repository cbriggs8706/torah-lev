'use client'

import { DndContext, PointerSensor, pointerWithin, useDroppable, useSensor } from '@dnd-kit/core'
import { Fragment, useEffect, useId, useMemo, useRef, useState } from 'react'

import { usePracticeLocale } from '@/components/hebrew/hebrew-practice-locale'
import { formatPracticeCount, getPracticeMessages, practiceDragAccessibility } from '@/lib/hebrew-practice-translations'
import HebrewPracticeFilters, { useHebrewPracticeFilters } from '@/components/hebrew/hebrew-practice-filters'
import SortableHebrewWord from '@/components/hebrew/sortable-hebrew-word'
import { Button } from '@/components/ui/button'
import { createPossessiveRound, possessiveSlots, type PossessiveSlot, type PossessiveWord, type SuffixMode } from '@/lib/possessive-suffixes'
import { filterHebrewPracticeWords } from '@/lib/hebrew-practice-filters'
import { cn } from '@/lib/utils'

const modes = ['singular', 'plural', 'both'] as const
const chartRows = {
	singular: [['1cs'], ['2ms', '2fs'], ['3ms', '3fs']],
	plural: [['1cp'], ['2mp', '2fp'], ['3mp', '3fp']],
} as const
const persons = ['first', 'second', 'third'] as const

function ChartTarget({ slot, onAssign, selected, showHints }: {
	slot: PossessiveSlot
	onAssign: (slot: PossessiveSlot) => void
	selected: boolean
	showHints: boolean
}) {
	const { setNodeRef, isOver } = useDroppable({ id: slot })
	const hintId = useId()
	const { example } = possessiveSlots[slot]
	const text = getPracticeMessages(usePracticeLocale())
	return (
		<button
			ref={setNodeRef}
			type="button"
			aria-disabled={!selected}
			aria-label={text[slot]}
			aria-describedby={showHints ? hintId : undefined}
			onClick={() => onAssign(slot)}
			className={cn(
				'flex min-h-11 w-full items-center justify-center rounded border border-slate-300 p-0.5 text-slate-800 sm:min-h-16 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700',
				isOver ? 'border-sky-700 bg-sky-100' : 'bg-white',
			)}
		>
			{showHints && (
				<bdi id={hintId} lang="he" dir="rtl" className="font-cardo text-xl leading-relaxed sm:text-2xl">{example}</bdi>
			)}
		</button>
	)
}

function SuffixChart({ mode, selected, onAssign, answers, showHints }: {
	mode: SuffixMode
	answers: Answer[]
	selected: boolean
	showHints: boolean
	onAssign: (slot: PossessiveSlot) => void
}) {
	const text = getPracticeMessages(usePracticeLocale())
	const numbers = mode === 'both' ? ['singular', 'plural'] as const : [mode]
	return (
		<table className="w-full table-fixed border-separate border-spacing-0.5 text-center text-[10px] leading-tight sm:border-spacing-1 sm:text-sm">
			<caption className="sr-only">{text.chart}</caption>
			<colgroup><col className="w-10 sm:w-20" /></colgroup>
			{numbers.map((number) => <colgroup key={number} span={2} />)}
			<thead>
				<tr>
					<th scope="col" rowSpan={2} className="align-bottom">{text.person}</th>
					{numbers.map((number) => (
						<th key={number} scope="colgroup" colSpan={2} className="text-sm sm:text-lg">{text[number]}</th>
					))}
				</tr>
				<tr>
					{numbers.map((number) => (
						<Fragment key={number}>
							<th scope="col" className="break-words">{text.masculine}</th>
							<th scope="col" className="break-words">{text.feminine}</th>
						</Fragment>
					))}
				</tr>
			</thead>
			<tbody>
				{persons.map((person, index) => (
					<tr key={person}>
						<th scope="row" className="px-0.5 py-0 text-[10px] sm:text-sm">{text[person]}</th>
						{numbers.flatMap((number) => {
							const slots = chartRows[number][index]
							return slots.map((slot) => (
								<td key={slot} colSpan={slots.length === 1 ? 2 : 1} className="p-0 align-top">
									<ChartTarget slot={slot} onAssign={onAssign} selected={selected} showHints={showHints} />
									{answers.filter(({ word }) => word.slot === slot).map(({ word }) => (
										<bdi key={word.id} lang="he" dir="rtl"
											className="mt-1 block break-words rounded bg-slate-100 px-0.5 font-cardo text-sm sm:text-lg">
											{word.hebrew}
										</bdi>
									))}
								</td>
							))
						})}
					</tr>
				))}
			</tbody>
		</table>
	)
}

type Answer = { word: PossessiveWord; assigned: PossessiveSlot }

export default function HebrewPossessiveSuffixes({ pool, initialRound }: {
	pool: PossessiveWord[]
	initialRound: PossessiveWord[]
}) {
	const text = getPracticeMessages(usePracticeLocale())
	const [mode, setMode] = useState<SuffixMode>('both')
	const [showHints, setShowHints] = useState(false)
	const [round, setRound] = useState(initialRound)
	const filters = useHebrewPracticeFilters(pool)
	const filteredPool = useMemo(
		() => filterHebrewPracticeWords(pool, filters.selectedLessons, filters.mastery, filters.withNiqqud, (word) => word.slot),
		[pool, filters.selectedLessons, filters.mastery, filters.withNiqqud],
	)
	const canStartRound = filteredPool.some(({ slot }) => mode === 'both' || slot.endsWith(mode === 'singular' ? 's' : 'p'))
	const [answers, setAnswers] = useState<Answer[]>([])
	const [selectedId, setSelectedId] = useState<number | null>(null)
	const pointer = useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
	const dndId = useId()
	const heading = useRef<HTMLHeadingElement>(null)
	const instructions = useRef<HTMLParagraphElement>(null)
	const remaining = round.filter(({ id }) => !answers.some(({ word }) => word.id === id))
	const latest = answers.at(-1)
	const latestCorrect = latest?.word.slot === latest?.assigned
	const finished = round.length > 0 && remaining.length === 0
	const missed = answers.filter(({ word, assigned }) => word.slot !== assigned)

	useEffect(() => {
		if (finished) heading.current?.focus()
	}, [finished])

	function assign(id: number | null, slot: PossessiveSlot) {
		const word = remaining.find((item) => item.id === id)
		if (!word) return
		setAnswers((current) => current.some((answer) => answer.word.id === id)
			? current
			: [...current, { word, assigned: slot }])
		setSelectedId(null)
	}

	function start(words: PossessiveWord[]) {
		setRound(words)
		setAnswers([])
		setSelectedId(null)
		requestAnimationFrame(() => instructions.current?.focus())
	}

	function startFilteredRound() {
		if (!canStartRound) return
		start(createPossessiveRound(filteredPool, mode))
		filters.setOpen(false)
	}

	return (
		<div className="mx-auto w-full max-w-5xl space-y-4 rounded-xl border border-slate-200 bg-white p-3 text-slate-900 sm:p-5">
			<HebrewPracticeFilters pool={pool} filters={filters} onStart={startFilteredRound}
				extraOptions={(
					<label className="flex min-h-11 items-center gap-2">
						<input type="checkbox" checked={showHints}
							onChange={(event) => setShowHints(event.target.checked)} />
						{text.hint}
					</label>
				)}
				emptyMessage={!canStartRound ? text.suffixEmpty : undefined} />
			<div className="flex flex-wrap items-center gap-2" role="group" aria-label={text.possessor}>
				{modes.map((option) => (
					<Button
						key={option}
						type="button"
						variant={option === mode ? 'primary' : 'default'}
						aria-pressed={option === mode}
						onClick={() => {
							if (option === mode) return
							setMode(option)
							start(createPossessiveRound(filteredPool, option))
						}}
					>
						{text[option]}
					</Button>
				))}
			</div>
			{!round.length ? (
				<p role="status">{text.suffixEmpty}</p>
			) : finished ? (
				<div className="space-y-3">
					<h2 ref={heading} tabIndex={-1} className="text-2xl font-bold">{text.complete}</h2>
					<p>{formatPracticeCount(text.score, answers.length - missed.length, round.length)}</p>
					{missed.length > 0 && (
						<ul aria-label={text.review}>
							{missed.map(({ word }) => (
								<li key={word.id}>
									<bdi lang="he" dir="rtl" className="font-cardo text-xl">{word.hebrew}</bdi>
									{' · '}{text[word.slot]}{word.gloss && <> · <bdi lang="en" dir="ltr">{word.gloss}</bdi></>}
								</li>
							))}
						</ul>
					)}
					<div className="flex flex-wrap gap-2">
						{missed.length > 0 && (
							<Button onClick={() => start(missed.map(({ word }) => word))}>{text.retry}</Button>
						)}
						<Button variant="primary" disabled={!canStartRound} onClick={startFilteredRound}>{text.newRound}</Button>
					</div>
				</div>
			) : (
				<>
					<p ref={instructions} tabIndex={-1}>{text.suffixInstruction}</p>
					<p className="text-sm">{formatPracticeCount(text.sorted, answers.length, round.length)}</p>
					<DndContext
						id={dndId}
						sensors={[pointer]}
						collisionDetection={pointerWithin}
						accessibility={practiceDragAccessibility(text)}
						onDragEnd={({ active, over }) => {
							if (over && typeof over.id === 'string' && Object.hasOwn(possessiveSlots, over.id)) {
								assign(Number(active.id), over.id as PossessiveSlot)
							}
						}}
					>
						<ul aria-label={text.pool} className="flex flex-wrap gap-2">
							{remaining.map((word) => (
								<li key={word.id}>
									<SortableHebrewWord word={word} selected={selectedId === word.id}
										onSelect={() => setSelectedId(selectedId === word.id ? null : word.id)} />
								</li>
							))}
						</ul>
						<SuffixChart mode={mode} answers={answers} selected={selectedId !== null} showHints={showHints}
							onAssign={(slot) => assign(selectedId, slot)} />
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
							{' · '}{text[latest.word.slot]}
						</p>
					</div>
				)}
			</div>
		</div>
	)
}
