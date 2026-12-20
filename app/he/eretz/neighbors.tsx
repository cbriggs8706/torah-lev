'use client'
import { useEffect, useRef, useState } from 'react'
import { MessageCircle, Pause, Play, Volume2, X } from 'lucide-react'
import { Worker } from './worker'
import { Livestock } from './livestock'
import type { Word, Place } from './game'
import './neighbors.css'

// Each waypoint gives the position of the feet, travel time and time spent working.
type Point = [number, number, number, number]
type Resident = {
	name: string
	role: string
	work: Place
	route: Point[]
	start: number
	ask: number
	reply: number
	other: number
	follow: number
	answer: number
	context: string
}
export const residents: Resident[] = [
	{
		name: 'Amos',
		role: 'farmer',
		work: 'Field',
		start: 1,
		route: [
			[35, 25, 3, 5],
			[26, 23, 3, 5],
			[34, 33, 4, 2],
		],
		ask: 1912,
		reply: 3266,
		other: 3265,
		follow: 1889,
		answer: 3265,
		context: 'Help Amos find his pack animal before he brings in the grain.',
	},
	{
		name: 'Miriam',
		role: 'potter',
		work: 'Well',
		start: 7,
		route: [
			[62, 47, 5, 4],
			[69, 35, 3, 1],
			[72, 31, 3, 3],
			[69, 36, 3, 0],
		],
		ask: 3376,
		reply: 3387,
		other: 3381,
		follow: 1916,
		answer: 3270,
		context: 'Miriam needs another jar for the well. Offer yours.',
	},
	{
		name: 'Naomi',
		role: 'baker',
		work: 'Oven',
		start: 4,
		route: [
			[69, 62, 4, 3],
			[55, 65, 4, 0],
			[35, 61, 5, 3],
			[52, 59, 5, 0],
		],
		ask: 1916,
		reply: 3270,
		other: 3266,
		follow: 1912,
		answer: 3266,
		context: 'Naomi is delivering bread. Help her find the house.',
	},
	{
		name: 'Eli',
		role: 'shepherd',
		work: 'Flock',
		start: 3,
		route: [
			[24, 81, 4, 3],
			[39, 71, 4, 1],
			[58, 72, 5, 2],
			[40, 73, 5, 0],
		],
		ask: 1889,
		reply: 3265,
		other: 3270,
		follow: 1912,
		answer: 3266,
		context: 'Eli is gathering the herd. Tell him where the cow is.',
	},
]
function pose(route: Point[], time: number) {
	const duration = route.reduce((n, [, , walk, rest]) => n + walk + rest, 0)
	let t = time % duration
	for (let i = 0; i < route.length; i++) {
		const [x, y, walk, rest] = route[i]
		const [u, v] = route[(i + 1) % route.length]
		if (t < walk + rest) {
			const f = Math.max(0, t - rest) / walk
			return {
				left: x + (u - x) * f,
				top: y + (v - y) * f,
				working: t < rest,
				flip: u < x,
			}
		}
		t -= walk + rest
	}
	throw Error('Invalid path')
}
function Walker({
	person,
	paused,
	talk,
}: {
	person: Resident
	paused: boolean
	talk: () => void
}) {
	const ref = useRef<HTMLButtonElement>(null)
	const elapsed = useRef(person.start)
	const [working, setWorking] = useState(
		pose(person.route, person.start).working,
	)
	useEffect(() => {
		const button = ref.current!
		let frame = 0,
			previous = 0
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
		function animate(now: number) {
			if (
				previous &&
				!paused &&
				!reduced.matches &&
				!button.matches(':focus-visible,:active')
			)
				elapsed.current += Math.min(80, now - previous) / 1000
			previous = now
			const p = pose(person.route, elapsed.current)
			button.style.left = p.left + '%'
			button.style.top = p.top + '%'
			button.style.zIndex = String(Math.round(p.top))
			button.style.setProperty('--face', p.flip ? '-1' : '1')
			setWorking(p.working)
			if (!paused && !reduced.matches) frame = requestAnimationFrame(animate)
		}
		function start() {
			cancelAnimationFrame(frame)
			previous = 0
			animate(performance.now())
		}
		start()
		reduced.addEventListener('change', start)
		return () => {
			cancelAnimationFrame(frame)
			reduced.removeEventListener('change', start)
		}
	}, [paused, person])
	return (
		<button
			className="walker"
			ref={ref}
			onClick={talk}
			aria-label={'Talk to ' + person.name + ' the ' + person.role}
		>
			<div className="figure">
				<Worker role={person.role} working={working} />
			</div>
			<MessageCircle className="chatMark" aria-hidden />
		</button>
	)
}
export function Neighbors({
	taskPlace,
	taskNumber,
	study,
	lines,
	play,
	stop,
	sound,
	issue,
	open,
	busy,
}: {
	taskPlace?: Place
	taskNumber: number
	study: () => void
	lines: Record<number, Word>
	play: (w: Word) => void
	stop: () => void
	sound: boolean
	issue: string
	open: (p: Place) => void
	busy: boolean
}) {
	const [reverse, shuffle] = useState(false)
	const [paused, pause] = useState(false)
	const [person, choose] = useState<Resident>()
	const [stage, step] = useState(0)
	const [translate, show] = useState(false)
	const [miss, wrong] = useState(false)
	const modal = useRef<HTMLDialogElement>(null)
	function talk(n: Resident) {
		choose(n)
		shuffle(Math.random() < 0.5)
		step(0)
		wrong(false)
		show(false)
		modal.current?.showModal()
		play(lines[n.ask])
	}
	function phrase(id: number) {
		const w = lines[id]
		return (
			<div className="phrase">
				<b dir="rtl" lang="he">
					{w.he}
				</b>
				{translate && <small>{w.en}</small>}
			</div>
		)
	}
	const line = person && (stage === 2 ? person.answer : person.ask)
	return (
		<>
			<div className={'streets' + (paused || person ? ' quiet' : '')}>
				<div className="penSheep">
					<Livestock kind="sheep" shorn={false} />
				</div>
				{residents.map((n) => (
					<Walker
						key={n.role}
						person={n}
						paused={paused || !!person || busy}
						talk={() => talk(n)}
					/>
				))}
			</div>
			<button
				className="pauseVillage"
				onClick={() => pause(!paused)}
				aria-label={paused ? 'Resume village' : 'Pause village'}
			>
				{paused ? <Play /> : <Pause />}
			</button>
			<dialog
				ref={modal}
				className="talk"
				aria-label="Village conversation"
				onClose={() => {
					choose(undefined)
					if (!document.querySelector('.eretz dialog[open]')) stop()
				}}
			>
				{person && line && (
					<article>
						<button
							className="close"
							aria-label="End conversation"
							onClick={() => modal.current?.close()}
						>
							<X />
						</button>
						<div className="portrait">
							<Worker role={person.role} working />
						</div>
						<h2>
							{person.name} · {person.role}
						</h2>
						<p>{person.context}</p>
						{(taskPlace === person.work ||
							(taskPlace === 'Market' && person.role === 'farmer') ||
							(taskPlace === 'Home' && person.role === 'baker')) && (
							<button
								className="build"
								onClick={() => {
									modal.current?.close()
									study()
								}}
							>
								Lesson {taskNumber} · Help at {taskPlace} →
							</button>
						)}
						{stage === 2 && (
							<button
								className="said"
								onClick={() => play(lines[person.follow])}
							>
								You {phrase(person.follow)}
								{sound && <Volume2 />}
							</button>
						)}
						<button className="theirLine" onClick={() => play(lines[line])}>
							{sound && <Volume2 />}
							{phrase(line)}
						</button>
						{stage === 0 ? (
							<>
								<small>How will you reply?</small>
								{[person.reply, person.other]
									.sort((a, b) => (reverse ? a - b : b - a))
									.map((id) => (
										<button
											className="primary"
											key={id}
											onClick={() => {
												play(lines[id])
												wrong(id !== person.reply)
												if (id === person.reply) step(1)
											}}
										>
											{phrase(id)}
										</button>
									))}
								{miss && (
									<p role="status">
										Try again. Listen for the word that fits the task.
									</p>
								)}
							</>
						) : stage === 1 ? (
							<>
								<div className="said">You {phrase(person.reply)}</div>
								<small>Ask {person.name} a question</small>
								<button
									className="primary"
									onClick={() => {
										step(2)
										play(lines[person.answer])
									}}
								>
									{phrase(person.follow)}
								</button>
							</>
						) : (
							<button
								className="primary"
								onClick={() => {
									modal.current?.close()
									open(person.work)
								}}
							>
								Visit {person.work} →
							</button>
						)}
						{issue && <small>{issue}</small>}
						<div className="tools">
							<button onClick={() => show(!translate)}>
								{translate ? 'Hide English' : 'Show English'}
							</button>
							<button onClick={() => modal.current?.close()}>
								Back to village
							</button>
						</div>
					</article>
				)}
			</dialog>
		</>
	)
}
