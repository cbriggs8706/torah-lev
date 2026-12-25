'use client'
import { Travel, Improvements } from './travel'
import { towns, destination, travelStock, home, workshops } from './roads'
import { inlineHebrew } from './inline-hebrew'
import { useEffect, useState, useRef } from 'react'
import dynamic from 'next/dynamic'
import { SidebarTrigger } from '@/components/ui/sidebar'
import {
	Volume2,
	VolumeX,
	Wheat,
	Droplet,
	Croissant,
	Logs,
	Spool,
	Sun,
	Moon,
	X,
	Hammer,
	Milk,
} from 'lucide-react'
import {
	initial,
	goal,
	places,
	work,
	match,
	nextMode,
	modes,
	type Mode,
	upgrades,
	type Place,
	type Word,
} from './game'
import { tend, finished } from './care'
import { Farm, type Animal } from './farm'
import { Neighbors } from './neighbors'
import { MatchArt } from './match-art'
import { JourneyTask, JourneyCard } from './journey'
import { gifts, readJournal, type Lesson } from './curriculum'
import Loading from './loading'
import './village.css'

const TravelAtlas = dynamic(() => import('./atlas'), {
	ssr: false,
	loading: Loading,
})
const benefits = [
	'Keep 2 wheat per harvest',
	'Gather 2 wool per shearing',
	'Draw 2 jars per visit',
]
const tasks: Record<Place, string> = {
	Market: 'Trade 1 wool for 1 wheat',
	Well: 'Draw a jar of water',
	Oven: 'Bake with 1 wheat and 1 water',
	Home: 'Bring 1 loaf home for 1 timber',
	Flock: 'Feed, water and shear the sheep for wool',
	Field: 'Harvest 1 wheat and leave the edges',
	Build: 'Build with 2 timber',
}
const prompts: Record<Place, string> = {
	Market: 'שָׁלוֹם! What would you like for your wool?',
	Well: 'What will you carry back from the well?',
	Oven: 'What shall we bake together?',
	Home: 'Where will you take this loaf?',
	Flock: 'Which animal shall we shear for wool?',
	Field:
		'Leave the edges for the poor and the stranger (Leviticus 19:9–10). Where are we harvesting?',
	Build: 'What crop do we store after harvest?',
}
const coords = [
	[14, 55],
	[50, 39],
	[86, 53],
	[86, 10],
	[49, 93],
	[12, 10],
]
const goods = [
	['wool', Spool],
	['milk', Milk],
	['wheat', Wheat],
	['water', Droplet],
	['bread', Croissant],
	['wood', Logs],
] as const

export default function Village({
	storageKey,
	roadWords,
	lessons,
	startingLesson,
	lines,
	words,
	animals,
	recordings,
}: {
	storageKey: string
	roadWords: Record<number, Word>
	lessons: Lesson[]
	startingLesson: number
	lines: Record<number, Word>
	words: Word[]
	animals: Animal[]
	recordings: Record<string, string>
}) {
	const [s, set] = useState(initial)
	const [road, go] = useState<'map' | 'local' | null>(null)
	const town = towns[s.town]
	const [book, write] = useState(() =>
		readJournal(null, lessons, startingLesson),
	)
	const [review, revisiting] = useState(false)
	const [index, study] = useState<number | null>(null)
	const studyDialog = useRef<HTMLDialogElement>(null)
	const lesson = lessons[book.lesson - 1]
	const goalTown = destination(book.lesson)
	function travel(view: 'map' | 'local') {
		stop()
		enter([])
		go(view)
		document.querySelector('.eretzScroll')?.scrollTo(0, 0)
	}
	const completed = book.progress[book.lesson]
	const current = lesson.steps[completed]
	const [ready, load] = useState(false)
	const [saved, save] = useState(true)
	const [sound, mute] = useState(true)
	const history = useRef<Partial<Record<Place, Mode>>>({})
	const [challenge, change] = useState(() => match('Well', initial, [], 'text'))
	const [place, visit] = useState<Place | null>(null)
	const [note, say] = useState('')
	const [hint, help] = useState(false)
	const [confirmed, confirm] = useState(false)
	const [summary, finish] = useState('')
	const [farmMode, setFarmMode] = useState<Mode>('audio')
	const [order, enter] = useState<number[]>([])
	const [issue, report] = useState('')
	const audio = useRef<HTMLAudioElement | null>(null)
	useEffect(
		() => () => {
			audio.current?.pause()
		},
		[],
	)
	const dialog = useRef<HTMLDialogElement>(null)
	useEffect(() => {
		try {
			const data = JSON.parse(localStorage.getItem(storageKey) || 'null')
			write(readJournal(data?.book, lessons, startingLesson))
			if (data) {
				delete data.book
				for (const [k, v] of Object.entries(travelStock)) data[k] ??= v
				if (!towns[data.town]) data.town = 0
				if (!towns[data.bound]) data.bound = 0
				data.milk ??= 0
				data.chores ??= 0
			}
			if (
				data &&
				Object.keys(initial).every(
					(k) => Number.isSafeInteger(data[k]) && data[k] >= 0,
				)
			)
				set(data)
			mute(localStorage.getItem(storageKey + ':audio') !== 'off')
		} catch {
			save(false)
		}
		const portrait = new Image()
		portrait.src = '/eretz/merchant.webp'
		load(true)
		const timer = setInterval(() => {
			if (
				!document.hidden &&
				!document.querySelector('.eretz dialog[open],.eretzAtlas')
			)
				set((old) => ({ ...old, seconds: old.seconds + 1 }))
		}, 1000)
		return () => clearInterval(timer)
	}, [storageKey, lessons, startingLesson])
	useEffect(() => {
		if (!ready) return
		try {
			localStorage.setItem(storageKey, JSON.stringify({ ...s, book }))
			localStorage.setItem(storageKey + ':audio', sound ? 'on' : 'off')
		} catch {
			save(false)
		}
	}, [storageKey, s, ready, sound, book])
	if (!ready) return <Loading />
	const day = 1 + Math.floor(s.seconds / 300)
	const night = s.seconds % 300 >= 220
	const next = goal(s)
	const descriptions = {
		...tasks,
		Build: 'Build with 2 timber. ' + (benefits[s.level] || ''),
		Well: s.level >= 3 ? 'Draw two jars of water' : tasks.Well,
		Field: s.level ? 'Harvest 2 wheat and leave the edges' : tasks.Field,
	}
	const action = place || next
	const { target, choices, mode } = challenge
	const practice = work(s, action) === s
	function stop() {
		audio.current?.pause()
		audio.current = null
		report('')
	}
	function speak(w: Word) {
		stop()
		if (!sound) return
		const src =
			w.audio || recordings[w.he.normalize('NFKD').replace(/[^א-ת]/g, '')]
		if (!src) {
			report('No recording for this word.')
			return
		}
		const clip = new Audio(src)
		audio.current = clip
		clip.play().catch(() => {
			if (audio.current === clip)
				report('Recording unavailable. Use the Hebrew text.')
		})
	}
	function begin(i: number) {
		stop()
		if (town !== goalTown) {
			if (goalTown === home) {
				set((old) => ({ ...old, town: 0 }))
				go(null)
				document.querySelector('.eretzScroll')?.scrollTo(0, 0)
			} else travel('map')
			return
		}
		revisiting(i < completed)
		study(i)
		studyDialog.current?.showModal()
	}
	function pick(n: number) {
		// A shorter next lesson may not have the outgoing step. Clear it before rendering.
		study(null)
		stop()
		write({ ...book, lesson: n })
	}
	function win() {
		if (index === null || index !== completed) return
		const key = gifts[lesson.steps[index].place]
		set((old) => ({ ...old, [key]: old[key] + 1 }))
		write({ ...book, progress: { ...book.progress, [book.lesson]: index + 1 } })
	}
	function startFarm() {
		stop()
		const mode = rotate('Flock')
		setFarmMode(mode)
		const ids = animals.map((_, i) => i)
		for (let i = ids.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1))
			;[ids[i], ids[j]] = [ids[j], ids[i]]
		}
		enter(ids)
		const next = ids.find((i) => !finished(s.chores, i, animals[i].kind))
		if (next !== undefined && mode === 'audio') speak(animals[next])
	}
	function rotate(p: Place) {
		const key = storageKey + ':match:' + p
		let previous = history.current[p]
		try {
			const stored = localStorage.getItem(key) as Mode
			if (modes.includes(stored)) previous = stored
		} catch {
			/* In-memory history still works without device storage. */
		}
		const mode = nextMode(p, previous, sound)
		history.current[p] = mode
		try {
			localStorage.setItem(key, mode)
		} catch {
			/* Keep this visit in memory. */
		}
		return mode
	}
	function open(p: Place) {
		if (p === 'Flock') {
			startFarm()
			return
		}
		const mode = rotate(p)
		const round = match(p, s, words, mode)
		change(round)
		stop()
		if (mode === 'audio') speak(round.target)
		visit(p)
		help(false)
		confirm(false)
		say('')
		finish('')
		dialog.current?.showModal()
	}
	function complete(p: Place) {
		stop()
		const updated = work(s, p)
		if (updated === s) return
		set(updated)
		finish(
			p === 'Build'
				? upgrades[s.level] + ' built! ' + benefits[s.level]
				: p === 'Home'
					? 'Your household shared a loaf. The carpenter brought you 1 timber.'
					: p === 'Market'
						? 'Trade complete. You received 1 wheat.'
						: p === 'Well'
							? s.level >= 3
								? 'You filled two jars.'
								: 'You filled a water jar.'
							: p === 'Oven'
								? 'A fresh loaf is ready.'
								: p === 'Flock'
									? `You gathered ${updated.wool - s.wool} wool.`
									: `You gathered ${updated.wheat - s.wheat} wheat and left grain for gleaners.`,
		)
	}
	const journal = (visit = () => begin(current ? completed : 0)) => (
		<JourneyCard
			lessons={lessons}
			lesson={lesson}
			progress={book.progress}
			pick={pick}
			visit={visit}
		/>
	)
	if (road === 'map')
		return (
			<TravelAtlas
				town={town}
				goal={goalTown}
				visited={s.visited}
				lesson={book.lesson}
				salt={s.salt}
				close={() => go(null)}
				choose={(name, n) => {
					if (n) pick(n)
					set((old) => ({
						...old,
						town: name === home ? 0 : old.town,
						bound: name === town ? 0 : towns.indexOf(name),
					}))
					go(null)
				}}
			/>
		)
	return (
		<div className="eretzScroll">
			<div className="eretz">
				<header>
					<SidebarTrigger className="villageMenu" />
					<h1>
						Eretz <span lang="he">ארץ</span>
					</h1>
					<small>
						{night ? <Moon /> : <Sun />} Day {day}
					</small>
					<button
						aria-label={sound ? 'Mute' : 'Enable sound'}
						onClick={() => {
							mute(!sound)
							stop()
						}}
					>
						{sound ? <Volume2 /> : <VolumeX />}
					</button>
				</header>
				{road || s.bound || town !== home ? (
					<Travel
						stock={s}
						update={set}
						n={book.lesson}
						goal={goalTown}
						words={roadWords}
						play={speak}
						stop={stop}
						issue={issue}
						sound={sound}
						leave={() => go(null)}
						study={() => begin(current ? completed : 0)}
						journal={journal}
						pick={pick}
						openMap={() => travel('map')}
						key={road || 'away'}
					/>
				) : order.length > 0 ? (
					<Farm
						mode={farmMode}
						lessonTask={
							current?.place === 'Flock' ? () => begin(completed) : undefined
						}
						lessonNumber={book.lesson}
						stop={stop}
						doubleWool={s.level >= 2}
						animals={animals}
						order={order}
						play={speak}
						sound={sound}
						issue={issue}
						leave={() => {
							stop()
							enter([])
						}}
						chores={s.chores}
						tend={(index, task) =>
							set((old) => tend(old, index, animals[index].kind, task))
						}
						reset={() => {
							set((old) => ({ ...old, chores: 0 }))
							if (farmMode === 'audio') speak(animals[order[0]])
						}}
					/>
				) : (
					<section className="valley">
						<div className={'terrain' + (night ? ' night' : '')}>
							<Improvements stock={s} />
							<Neighbors
								taskPlace={goalTown === home ? current?.place : undefined}
								taskNumber={book.lesson}
								study={() => begin(completed)}
								busy={!!place || index !== null}
								lines={lines}
								play={speak}
								stop={stop}
								sound={sound}
								issue={issue}
								open={open}
							/>
							{coords.map(([left, top], i) => (
								<button
									key={i}
									aria-label={places[i]}
									className={
										'landmark' +
										(next === places[i] ? ' suggested' : '') +
										(goalTown === home && current?.place === places[i]
											? ' studyMark'
											: '')
									}
									style={{ left: left + '%', top: top + '%' }}
									onClick={() => open(places[i])}
								>
									{places[i]}
								</button>
							))}
							{upgrades.slice(0, s.level).map((name, i) => (
								<span
									key={name}
									style={{
										left: [84, 52, 12][i] + '%',
										top: [74, 7, 36][i] + '%',
									}}
								>
									{name}
								</span>
							))}
						</div>
						<aside>
							<button className="roadLink" onClick={() => travel('map')}>
								Explore Israel ·{' '}
								{goalTown !== home ? '✦ ' + goalTown : 'Travel map'} →
							</button>
							{journal()}
							{(workshops(s).length > 0 || s.rack || s.tent || s.lamps > 0) && (
								<button className="build" onClick={() => travel('local')}>
									Household workshops {s.rack ? '· Curing rack' : ''}{' '}
									{s.tent ? '· Guest tent' : ''} {s.lamps ? '· Lamps lit' : ''}
								</button>
							)}
							<div className="stores">
								{goods.map(([key, Icon]) => (
									<div key={key}>
										<Icon />
										{s[key]}
										<small>{key === 'wood' ? 'timber' : key}</small>
									</div>
								))}
							</div>
							<article>
								<small>Judean hills · {s.meals} meals shared</small>
								<h2>
									{next === 'Build'
										? upgrades[s.level]
										: s.bread
											? 'Bread for the family'
											: 'The household table'}
								</h2>
								<p>{descriptions[next]}.</p>
								<button className="primary" onClick={() => open(next)}>
									{next === 'Build'
										? 'Build ' + upgrades[s.level]
										: 'Visit ' + next}{' '}
									→
								</button>
							</article>
							<button
								className="build"
								disabled={s.level >= 3}
								onClick={() => open('Build')}
							>
								<Hammer /> {upgrades[s.level] || 'Village complete'} ·{' '}
								{s.level < 3 ? s.wood + '/2 timber' : '3/3'}
							</button>
							<small>
								{saved
									? 'Saved on this device'
									: 'Storage unavailable · session only'}
							</small>
						</aside>
					</section>
				)}
				<dialog
					ref={dialog}
					onClose={() => {
						visit(null)
						stop()
					}}
					className={place === 'Market' ? 'merchant' : ''}
				>
					<button
						className="close"
						aria-label="Back to village"
						onClick={() => dialog.current?.close()}
					>
						<X />
					</button>
					<article key={action}>
						{current?.place === action && !summary && !confirmed && (
							<button
								className="primary"
								onClick={() => {
									dialog.current?.close()
									begin(completed)
								}}
							>
								Lesson {book.lesson} · {lesson.title} →
							</button>
						)}
						<small>
							{place === 'Market' ? 'Grain merchant' : place} ·{' '}
							{descriptions[action]}
						</small>
						{summary ? (
							<>
								<h2>{inlineHebrew(summary)}</h2>
								<button
									className="primary"
									onClick={() => dialog.current?.close()}
								>
									Return to village
								</button>
							</>
						) : confirmed ? (
							<>
								<h2 lang="he" dir="rtl">
									מַה תְּבַקֵּשׁ?
								</h2>
								<p>What do you seek? Give 1 wool for 1 wheat?</p>
								<p lang="he" dir="rtl" className="text-2xl">
									חִטָּה אֲבַקֵּשׁ
								</p>
								<p>I seek wheat.</p>
								<button className="primary" onClick={() => complete(action)}>
									Confirm trade
								</button>
							</>
						) : (
							<>
								{practice && (
									<small>Practice only · Gather supplies first</small>
								)}
								<div className="matchPrompt" data-mode={mode}>
									{mode === 'picture' ? (
										<>
											<h2>Which picture matches?</h2>
											<b lang="he" dir="rtl">
												{target.he}
											</b>
										</>
									) : mode === 'audio' ? (
										<>
											<h2>Which word did you hear?</h2>
											<button className="primary" onClick={() => speak(target)}>
												<Volume2 /> Listen again
											</button>
											{issue && (
												<p>
													Choose the Hebrew for <strong>{target.en}</strong>.
												</p>
											)}
										</>
									) : (
										<>
											<h2>
												{inlineHebrew(
													action === 'Market' && words.length
														? 'שָׁלוֹם! Let’s practice before we trade.'
														: prompts[action],
												)}
											</h2>
											<p>
												Choose the Hebrew for <strong>{target.en}</strong>.
											</p>
										</>
									)}
								</div>
								<div
									className={
										mode === 'picture' ? 'answers pictures' : 'answers'
									}
								>
									{choices.map((w, i) => (
										<button
											key={i}
											aria-label={mode === 'picture' ? w.en : undefined}
											lang={mode === 'picture' ? 'en' : 'he'}
											dir={mode === 'picture' ? 'ltr' : 'rtl'}
											onClick={() => {
												if (w !== target) {
													say(w.he + ' means ' + w.en + '. Try again.')
													help(true)
													return
												}
												stop()
												if (practice) {
													finish(
														'Correct! ' +
															target.he +
															' · ' +
															target.en +
															'. ' +
															descriptions[next] +
															'.',
													)
													return
												}
												if (action === 'Market') confirm(true)
												else complete(action)
											}}
										>
											{mode === 'picture' ? <MatchArt word={w.en} /> : w.he}
										</button>
									))}
								</div>
								<p role="status">
									{issue} {inlineHebrew(note)}{' '}
									{hint && (
										<b>
											<bdi lang="he">{target.he}</bdi> · {target.en}
										</b>
									)}
								</p>
								<div className="tools">
									<button onClick={() => help(true)}>Show hint</button>
									{sound && mode !== 'audio' && (
										<button onClick={() => speak(target)}>
											<Volume2 /> Listen
										</button>
									)}
								</div>
							</>
						)}
					</article>
				</dialog>
				<dialog
					ref={studyDialog}
					aria-label="Village lesson activity"
					onClose={() => {
						stop()
						study(null)
					}}
				>
					{index !== null && (
						<JourneyTask
							key={book.lesson + '-' + index}
							lesson={lesson}
							index={index}
							play={speak}
							sound={sound}
							issue={issue}
							close={() => {
								studyDialog.current?.close()
								enter([])
							}}
							review={review}
							win={win}
							move={() => {
								stop()
								enter([])
								if (index + 1 < lesson.steps.length) {
									study(index + 1)
									studyDialog.current?.scrollTo(0, 0)
								} else {
									studyDialog.current?.close()
									pick(book.lesson + 1)
								}
							}}
						/>
					)}
				</dialog>
			</div>
		</div>
	)
}
