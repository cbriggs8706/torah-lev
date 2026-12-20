'use client'
import { Companion } from './companion'
import { destination, home } from './roads'
import { Panorama } from './travel'
import { inlineHebrew } from './inline-hebrew'
import { useState } from 'react'
import { Volume2, Check, X, Undo2 } from 'lucide-react'
import {
	gifts,
	isAlphabet,
	shuffled,
	type Lesson,
	type Mission,
} from './curriculum'
import type { Word } from './game'
import { Worker } from './worker'
import { Livestock } from './livestock'
import './journey.css'

const guides = {
	Home: ['Naomi', 'baker'],
	Oven: ['Naomi', 'baker'],
	Market: ['Amos', 'farmer'],
	Field: ['Amos', 'farmer'],
	Well: ['Miriam', 'potter'],
	Flock: ['Eli', 'shepherd'],
}
export function JourneyTask({
	lesson,
	index,
	play,
	sound,
	issue,
	close,
	win,
	review,
	move,
}: {
	lesson: Lesson
	index: number
	play: (word: Word) => void
	sound: boolean
	issue: string
	close: () => void
	win: () => void
	review: boolean
	move: () => void
}) {
	const step = lesson.steps[index]
	const target = step.options[0]
	const [choices] = useState(() => shuffled(step.options))
	const [stage, stageTo] = useState<'choose' | 'build' | 'done'>('choose')
	const [note, say] = useState('')
	const [hint, show] = useState(false)
	const [tokens] = useState(() => {
		const parts = target.he.split(/\s+/)
		const mixed = shuffled(parts)
		if (mixed.join(' ') === target.he) mixed.reverse()
		return mixed
	})
	const [used, put] = useState<number[]>([])
	const [name, role] = guides[step.place]
	const end = index + 1 === lesson.steps.length
	const letters = isAlphabet(lesson.number)
	function finish() {
		stageTo('done')
		if (!review) win()
	}
	function answer(word: Word) {
		if (word.audio) play(word)
		if (word !== target) {
			say(word.en + ' · Try again.')
			return
		}
		say('')
		show(false)
		if (tokens.length > 1) stageTo('build')
		else finish()
	}
	function add(i: number) {
		const sequence = [...used, i]
		put(sequence)
		say('')
		if (sequence.length !== tokens.length) return
		if (sequence.map((k) => tokens[k]).join(' ') === target.he) {
			if (target.audio) play(target)
			finish()
		} else
			say('Check the hint or reveal the phrase. Tap undo to change the order.')
	}
	return (
		<article className="mission">
			<button className="close" aria-label="Leave lesson" onClick={close}>
				<X />
			</button>
			{destination(lesson.number) !== home ? (
				<Panorama town={destination(lesson.number)} />
			) : (
				<div className={'missionView scene' + step.place}>
					<Worker role={role} working />
					{step.place === 'Flock' && <Livestock kind="sheep" shorn={false} />}
				</div>
			)}
			<small>
				Lesson {lesson.number} ·{' '}
				{destination(lesson.number) === home
					? step.place
					: destination(lesson.number)}{' '}
				· {index + 1} / {lesson.steps.length}
			</small>
			{stage === 'done' ? (
				<>
					<h2>{end ? 'Lesson ' + lesson.number + ' complete' : 'Well done'}</h2>
					<div className="phraseResult">
						<b lang="he" dir="rtl">
							{target.he}
						</b>
						<p>{target.en}</p>
					</div>
					{!review && (
						<p>
							+1 {gifts[step.place] === 'wood' ? 'timber' : gifts[step.place]}{' '}
							for your household
						</p>
					)}
					{end && <p>{inlineHebrew(lesson.focus)}</p>}
					{sound && target.audio && (
						<button onClick={() => play(target)}>
							<Volume2 /> Listen again
						</button>
					)}
					{(end ? lesson.number < 55 : true) && (
						<button className="primary" onClick={move}>
							{end
								? 'Choose lesson ' + (lesson.number + 1)
								: 'Continue to ' + lesson.steps[index + 1].place}{' '}
							→
						</button>
					)}
					<button onClick={close}>
						{destination(lesson.number) === home
							? 'Back to village'
							: 'Back to ' + destination(lesson.number)}
					</button>
				</>
			) : (
				<>
					<h2>
						{name} · {lesson.title}
					</h2>
					<p>{inlineHebrew(step.scene)}</p>
					<div className="lessonTools">
						{!target.audio && <small>Reading practice</small>}
						{sound && target.audio && (
							<button onClick={() => play(target)}>
								<Volume2 /> Listen
							</button>
						)}
						<button onClick={() => show(!hint)}>
							{hint ? 'Hide hint' : 'Show hint'}
						</button>
					</div>
					{hint && (
						<p>
							{inlineHebrew(lesson.focus)}{' '}
							<b lang="he" dir="rtl">
								{target.he}
							</b>
						</p>
					)}
					{stage === 'choose' ? (
						<div className={letters ? 'letterSet' : 'phraseSet'}>
							{choices.map((word, i) => (
								<button
									key={i}
									className="primary"
									lang="he"
									dir="rtl"
									onClick={() => answer(word)}
								>
									{word.he}
								</button>
							))}
						</div>
					) : (
						<>
							<small>Put the words in order, starting on the right.</small>
							<div className="assembly" lang="he" dir="rtl">
								{used.map((i) => tokens[i]).join(' ') || '…'}
							</div>
							<div className="tiles" dir="rtl">
								{tokens.map((t, i) => (
									<button
										key={i}
										className="primary"
										lang="he"
										disabled={used.includes(i)}
										onClick={() => add(i)}
									>
										{t}
									</button>
								))}
							</div>
							<button
								disabled={!used.length}
								onClick={() => {
									put(used.slice(0, -1))
									say('')
								}}
							>
								<Undo2 /> Undo
							</button>
						</>
					)}
				</>
			)}
			<div role="status">{issue || note}</div>
		</article>
	)
}

export function JourneyCard({
	lessons,
	lesson,
	progress,
	pick,
	visit,
}: {
	lessons: Lesson[]
	lesson: Lesson
	progress: Record<number, number>
	pick: (n: number) => void
	visit: (step: Mission) => void
}) {
	const count = progress[lesson.number] || 0
	const done = count === lesson.steps.length
	const current = lesson.steps[done ? 0 : count]
	return (
		<div className="journal">
			<select
				aria-label="Village lesson"
				value={lesson.number}
				onChange={(e) => pick(Number(e.target.value))}
			>
				{lessons.map((l) => (
					<option key={l.number} value={l.number}>
						{progress[l.number] === l.steps.length ? '✓ ' : ''}Lesson {l.number}{' '}
						· {l.title}
					</option>
				))}
			</select>
			<p>{inlineHebrew(lesson.focus)}</p>
			<div className="journeyActions">
				<small>
					{done && <Check />}
					{count}/{lesson.steps.length}
				</small>
				<button onClick={() => visit(current)}>
					{done ? 'Review' : 'Task at'}{' '}
					{destination(lesson.number) === home
						? current.place
						: destination(lesson.number)}{' '}
					→
				</button>
				{done && lesson.number < 55 && (
					<button onClick={() => pick(lesson.number + 1)}>Next lesson</button>
				)}
			</div>
			<Companion key={lesson.number} n={lesson.number} />
		</div>
	)
}
