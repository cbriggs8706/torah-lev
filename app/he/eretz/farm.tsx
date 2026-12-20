'use client'
import { useState } from 'react'
import {
	Volume2,
	Check,
	ArrowLeft,
	Wheat,
	Droplet,
	Milk,
	Scissors,
	Pause,
	Play,
} from 'lucide-react'
import type { Word } from './game'
import { care, finished, has, tasks, type Task } from './care'
import { Livestock } from './livestock'

export type Animal = Word & { kind: string; audio: string }
const icons = { feed: Wheat, water: Droplet, milk: Milk, shear: Scissors }
// Each animal has a strip of pasture to wander without obscuring another tap target.
const paths = [
	[17, 32, 17, -4, 13],
	[64, 26, 17, 6, 17],
	[58, 52, 22, -5, 15],
	[16, 55, 19, -7, 18],
	[17, 74, 21, 4, 16],
	[60, 78, 16, -5, 14],
]
export function Farm({
	animals,
	order,
	play,
	sound,
	issue,
	leave,
	chores,
	tend,
	reset,
}: {
	animals: Animal[]
	order: number[]
	play: (word: Word) => void
	sound: boolean
	issue: string
	leave: () => void
	chores: number
	tend: (i: number, t: Task) => void
	reset: () => void
}) {
	const [selected, select] = useState<number>()
	const [paused, pause] = useState(false)
	const [hint, help] = useState(false)
	const [last, show] = useState('')
	const pending = order.filter((i) => !finished(chores, i, animals[i].kind))
	const next = animals[pending[0]]
	const animal = selected === undefined ? undefined : animals[selected]
	const done = !pending.length
	return (
		<section className="farm">
			<nav>
				<button onClick={leave}>
					<ArrowLeft /> Village
				</button>
				<span>
					Lesson 1 · {animals.length - pending.length}/{animals.length}
				</span>
				<button
					aria-label={paused ? 'Resume movement' : 'Pause movement'}
					onClick={() => pause(!paused)}
				>
					{paused ? <Play /> : <Pause />}
				</button>
			</nav>
			<div className={'meadow' + (paused || done ? ' still' : '')}>
				{animals.map((a, i) => {
					const [x, y, dx, dy, time] = paths[i]
					const ready = finished(chores, i, a.kind)
					return (
						<button
							key={a.kind}
							aria-label={a.en}
							aria-pressed={selected === i}
							className={
								'critter ' +
								a.kind +
								(paused || selected === i || done ? '' : ' walking')
							}
							style={
								{
									left: x + '%',
									top: y + '%',
									animationDuration: time + 's',
									animationDelay: -i * 3.8 + 's',
									'--dx': dx + 'cqw',
									'--dy': dy + 'cqw',
								} as React.CSSProperties
							}
							onClick={() => {
								if (done) return
								select(i)
								show('')
								play(a)
							}}
						>
							<span className="body">
								<Livestock
									kind={a.kind}
									shorn={a.kind === 'sheep' && has(chores, i, 'shear')}
								/>
							</span>
							{ready && <Check className="badge" />}
						</button>
					)
				})}
			</div>
			<article aria-live="polite">
				{done ? (
					<>
						<h2>The herd is settled</h2>
						<p>Collected 2 milk and 1 wool for your village.</p>
						<button className="primary" onClick={leave}>
							Return to village
						</button>
						<button
							onClick={() => {
								reset()
								select(undefined)
								help(false)
								show('')
							}}
						>
							Start another round
						</button>
					</>
				) : animal && selected !== undefined ? (
					<>
						<div className="animalTitle">
							<button onClick={() => play(animal)}>
								{sound && <Volume2 />}
								<b lang="he">{animal.he}</b> · {animal.en}
							</button>
							<button
								onClick={() => {
									select(undefined)
									help(false)
									play(next)
								}}
							>
								Find next →
							</button>
						</div>
						<div className="chores">
							{tasks(animal.kind).map((t) => {
								const Icon = icons[t]
								const complete = has(chores, selected, t)
								const wait =
									care[t].bit === 4 &&
									(!has(chores, selected, 'feed') ||
										!has(chores, selected, 'water'))
								return (
									<button
										key={t}
										disabled={complete || wait}
										onClick={() => {
											tend(selected, t)
											play(t === 'shear' ? animal : care[t])
											show(
												{
													feed: 'Fed',
													water: 'Watered',
													shear: '+1 wool',
													milk: '+1 milk',
												}[t],
											)
										}}
									>
										{complete ? <Check /> : <Icon />}
										<b lang="he">{care[t].he}</b>
										{care[t].en}
									</button>
								)
							})}
						</div>
						<small>
							{finished(chores, selected, animal.kind)
								? last + ' · All cared for'
								: last || 'Give food and water first.'}
						</small>
					</>
				) : (
					<>
						<h2>Morning at the farm</h2>
						<p>
							{sound && !issue ? (
								'Find the animal you hear, or tap any animal.'
							) : (
								<>
									Find <b lang="he">{next.he}</b>
								</>
							)}{' '}
							{hint && next.en}
						</p>
						<div className="tools">
							{sound && (
								<button onClick={() => play(next)}>
									<Volume2 /> Listen again
								</button>
							)}
							<button onClick={() => help(true)}>Show hint</button>
						</div>
					</>
				)}
				{issue && <small>{issue}</small>}
			</article>
		</section>
	)
}
