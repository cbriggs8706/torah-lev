'use client'
import { useState } from 'react'
import Image from 'next/image'
import { Volume2, Check, ArrowLeft } from 'lucide-react'
import type { Word } from './game'

export type Animal = Word & { image: string; care: string; audio: string }

export function Farm({
	animals,
	order,
	play,
	sound,
	issue,
	leave,
	reward,
}: {
	animals: Animal[]
	order: number[]
	play: (word: Word) => void
	sound: boolean
	issue: string
	leave: () => void
	reward: () => void
}) {
	const [step, advance] = useState(0)
	const [found, select] = useState<Animal>()
	const [hint, help] = useState(false)
	const current = animals[order[step]]
	const done = step === animals.length
	const correct = current === found
	return (
		<section className="farm">
			<button className="back" onClick={leave}>
				<ArrowLeft /> Village
			</button>
			<article>
				<small>Aleph with Beth · Lesson 1</small>
				<h2>{done ? 'The herd is settled' : 'Morning at the farm'}</h2>
				{done ? (
					<>
						<p>
							All six animals are cared for. You brought 1 wool and 1 wheat back
							to the village.
						</p>
						<button className="primary" onClick={leave}>
							Return to village
						</button>
					</>
				) : (
					<>
						<p>
							{step} of {animals.length} cared for · Tap the animal{' '}
							{sound ? 'you hear' : 'below'}.
						</p>
						<div className="tools">
							{sound && (
								<button onClick={() => play(current)}>
									<Volume2 /> Listen again
								</button>
							)}
							<button onClick={() => help(true)}>Show hint</button>
						</div>
						<div role="status">
							{issue && <small>{issue}</small>}
							{(!sound || issue || hint) && (
								<p>
									Find{' '}
									<b lang="he" dir="rtl">
										{current.he}
									</b>
									{hint ? ' · ' + current.en : ''}
								</p>
							)}
							{found && (
								<p>
									{correct ? 'Yes! ' : 'Try again. That’s '}
									<b lang="he" dir="rtl">
										{found.he}
									</b>{' '}
									· {found.en}
								</p>
							)}
						</div>
						<div className="pens">
							{animals.map((a, i) => {
								const cared = order.indexOf(i) < step
								return (
									<button
										key={a.he}
										disabled={cared || correct}
										aria-label={a.en}
										className={
											cared || (a === current && correct) ? 'cared' : ''
										}
										onClick={() => {
											select(a)
											if (a !== current) play(a)
										}}
									>
										<Image unoptimized src={a.image} fill alt="" />
										{cared && <Check />}
										{(cared || found === a) && (
											<span lang="he" dir="rtl">
												{a.he}
											</span>
										)}
									</button>
								)
							})}
						</div>
						{correct && (
							<button
								className="primary"
								onClick={() => {
									const next = step + 1
									advance(next)
									select(undefined)
									help(false)
									if (next === animals.length) reward()
									else play(animals[order[next]])
								}}
							>
								{current.care} →
							</button>
						)}
					</>
				)}
			</article>
		</section>
	)
}
