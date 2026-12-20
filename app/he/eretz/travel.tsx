import { useState, type ReactNode } from 'react'
import { Map as MapIcon, ArrowLeft, Volume2 } from 'lucide-react'
import { Atlas } from './atlas'
import { Landscape } from './landscape'
import { Worker } from './worker'
import { shuffled } from './curriculum'
import type { Stock, Word } from './game'
import {
	home,
	route,
	towns,
	used,
	capacity,
	cargo,
	exchange,
	crossing,
	offer,
	workshops,
	type Question,
	type Offer,
} from './roads'
import './travel.css'

const local: Record<string, string> = {
	Bethlehem: 'Share provisions and put your trade goods to work.',
	Jericho:
		'Water the caravan at the spring. South lies the Salt Sea, north the Jordan valley.',
	'Salt Sea':
		'From Lesson 22, bring wool to the salt workers. Save a packet for the fishers at Kinneret.',
	Kinneret:
		'This is fresh water. From Lesson 27, exchange salt for the catch, then cure it at home.',
	'Shepherd camp': 'Help the shepherd fit another basket to your donkey.',
	Shiloh: 'Bring wheat for a jar of lamp oil from Lesson 36.',
	Bethel: 'Gather timber on the ridge road to Shiloh.',
	Shechem:
		'From Lesson 27, bring wool for woven cloth. Raise a guest tent at home.',
	Hebron: 'From Lesson 47, bring water for grapes to dry at home.',
	'Jordan ford': 'Help the travelers find the crossing.',
	Beersheba: 'Earn wool by helping the herders at the well.',
}
const roles: Record<string, string> = {
	'Shepherd camp': 'shepherd',
	Beersheba: 'shepherd',
	Jericho: 'potter',
	Shiloh: 'potter',
	Bethlehem: 'baker',
	Shechem: 'baker',
}
export function Panorama({
	town,
	act,
	label,
}: {
	town: string
	act?: () => void
	label?: string
}) {
	return (
		<div className="panorama">
			<Landscape town={town} />
			{act && (
				<>
					<button
						className="roadHost"
						aria-label={'Speak to the guide at ' + town}
						onClick={act}
					>
						<Worker role={roles[town] || 'farmer'} working />
					</button>
					<button className="roadLabel primary" onClick={act}>
						{label} →
					</button>
				</>
			)}
		</div>
	)
}

function Ask({
	q,
	words,
	sound,
	play,
	issue,
	solve,
}: {
	q: Question
	words: Record<number, Word>
	sound: boolean
	play: (w: Word) => void
	issue: string
	solve: () => void
}) {
	const [ids] = useState(() => shuffled(q.ids))
	const [hint, show] = useState('')
	return (
		<>
			<p>{q.prompt}</p>
			<div className="roadChoices">
				{ids.map((id) => (
					<button
						key={id}
						lang="he"
						dir="rtl"
						className="primary"
						onClick={() => {
							if (id === q.ids[0]) solve()
							else {
								play(words[id])
								show(words[id].en + ' · Try again.')
							}
						}}
					>
						{words[id].he}
					</button>
				))}
			</div>
			{sound && (
				<button onClick={() => play(words[q.ids[0]])}>
					<Volume2 /> Listen
				</button>
			)}
			<div role="status">{issue || hint}</div>
		</>
	)
}

export function Travel({
	stock: s,
	update,
	n,
	goal,
	words,
	play,
	stop,
	issue,
	sound,
	leave,
	study,
	journal,
	pick,
	startMap,
}: {
	stock: Stock
	update: (fn: (s: Stock) => Stock) => void
	n: number
	goal: string
	words: Record<number, Word>
	play: (w: Word) => void
	stop: () => void
	issue: string
	sound: boolean
	leave: () => void
	study: () => void
	journal: (visit: () => void) => ReactNode
	pick: (n: number) => void
	startMap: boolean
}) {
	const town = towns[s.town]
	const [map, show] = useState(startMap)
	const to = s.bound ? towns[s.bound] : ''
	function select(name: string) {
		update((old) => ({ ...old, bound: name ? towns.indexOf(name) : 0 }))
	}
	const [job, trade] = useState<Offer>()
	const [confirmed, confirm] = useState(false)
	const [receipt, report] = useState('')
	const path = to ? route(town, to) : []
	const next = path[0]
	const deal = offer(s, n)
	const jobs = deal ? [deal] : town === home ? workshops(s) : []
	const visited = towns.filter((_, i) => s.visited & (1 << i))
	function reset() {
		stop()
		select('')
		trade(undefined)
		confirm(false)
		report('')
		show(false)
		window.scrollTo(0, 0)
	}
	function arrive(name: string) {
		const i = towns.indexOf(name)
		update((old) => ({ ...old, town: i, visited: old.visited | (1 << i) }))
	}
	function choose(name: string) {
		reset()
		if (name === home) {
			arrive(home)
			leave()
		} else if (name !== town) select(name)
	}
	function back() {
		reset()
		arrive(home)
		leave()
	}
	function localTask() {
		if (town === goal) study()
		else if (deal && exchange(s, deal) !== s) trade(deal)
		else choose(goal)
	}
	const scene = next || town
	const question = job?.question || (next ? crossing(next, n) : null)
	const basket = cargo
		.filter((k) => s[k])
		.map((k) => s[k] + ' ' + k)
		.join(' · ')
	const tip =
		n < 22
			? 'Meet the salt workers in Lesson 22'
			: !s.rack && !s.salt
				? 'Take 1 wool to the Salt Sea'
				: !s.fish && s.salt
					? 'Take 1 salt to Kinneret · Lesson 27'
					: s.fish
						? 'Cure your catch in Bethlehem'
						: 'Gather more salt at the Salt Sea'
	return (
		<section className="roads">
			<div className="roadNav">
				<button onClick={back}>
					<ArrowLeft /> Village
				</button>
				<strong>{town}</strong>
				<button
					onClick={() => {
						reset()
						show(!map)
					}}
				>
					<MapIcon />
					{map ? 'Close' : 'Map'}
				</button>
			</div>
			{map ? (
				<Atlas town={town} goal={goal} visited={visited} choose={choose} />
			) : (
				<Panorama
					town={scene}
					act={question || receipt ? undefined : localTask}
					label={
						town === goal
							? 'Lesson ' + n
							: deal && exchange(s, deal) !== s
								? 'Help here'
								: 'To ' + goal
					}
				/>
			)}
			{question ? (
				<article>
					<small>{job ? 'Local exchange' : [town, ...path].join(' → ')}</small>
					<h2>{job ? job.label : 'Road to ' + next}</h2>
					{confirmed && job ? (
						<button
							className="primary"
							onClick={() => {
								update((old) => exchange(old, job))
								report(job.label)
								trade(undefined)
								confirm(false)
							}}
						>
							Confirm exchange
						</button>
					) : (
						<Ask
							key={scene + question.prompt}
							q={question}
							words={words}
							sound={sound}
							play={play}
							issue={issue}
							solve={() => {
								stop()
								if (job) {
									confirm(true)
									return
								}
								arrive(next)
								if (next === to) select('')
							}}
						/>
					)}
					<button onClick={reset}>Cancel</button>
				</article>
			) : receipt ? (
				<article>
					<h2>Exchange complete</h2>
					<p>{receipt}</p>
					<button className="primary" onClick={reset}>
						Continue
					</button>
				</article>
			) : (
				<>
					{!map && (
						<article>
							<h2>{town}</h2>
							<p>
								{local[town]}
								{!deal &&
									town !== home &&
									town !== 'Shepherd camp' &&
									town !== 'Shiloh' &&
									town !== 'Hebron' &&
									' Select a later lesson to trade here.'}
							</p>
							{jobs.map((o) => {
								const valid = exchange(s, o) !== s
								const missing = Object.entries(o.cost).find(
									([k, value]) => s[k as keyof Stock] < value,
								)
								return (
									<div key={o.label}>
										<button
											className="primary"
											disabled={!valid}
											onClick={() => trade(o)}
										>
											{o.label}
										</button>
										{!valid && (
											<small>
												{missing
													? 'Bring ' +
														missing[1] +
														' ' +
														missing[0] +
														(missing[0] === 'wool'
															? ' from Flock or Beersheba'
															: missing[0] === 'salt'
																? ' from the Salt Sea'
																: '')
													: 'Unload goods at home first.'}
											</small>
										)}
									</div>
								)
							})}
							{goal !== town && (
								<button onClick={() => choose(goal)}>
									✦ Lesson {n} · Go to {goal} →
								</button>
							)}
						</article>
					)}
					{journal(() => {
						if (town === goal) {
							reset()
							study()
						} else choose(goal)
					})}
					{n < 22 && map && (
						<button
							className="roadLink"
							onClick={() => {
								pick(22)
								choose('Salt Sea')
							}}
						>
							Start the salt trade · Lesson 22 →
						</button>
					)}
					{n >= 22 && n < 27 && s.salt > 0 && town !== 'Kinneret' && (
						<button
							className="roadLink"
							onClick={() => {
								pick(27)
								choose('Kinneret')
							}}
						>
							Take salt to Kinneret · Lesson 27 →
						</button>
					)}
				</>
			)}
			<div className="pack">
				<strong>
					Pack {used(s)}/{capacity(s)} · {basket || 'Empty'}
				</strong>
				<p>
					{s.wool} wool · {s.wheat} wheat · {s.water} water · {s.meals} meals
					shared
				</p>
				<p>{tip}</p>
				<p>
					{[
						s.rack ? 'Curing rack' : '',
						s.lamps ? 'Lit lamps × ' + s.lamps : '',
						s.tent ? 'Guest tent' : '',
						s.cakes ? 'Raisin cakes × ' + s.cakes : '',
					]
						.filter(Boolean)
						.join(' · ')}
				</p>
				<small>
					{visited.length} / {towns.length} places explored
				</small>
			</div>
		</section>
	)
}

// Small, non-interactive landmarks leave the village paths and people tappable.
export function Improvements({ stock }: { stock: Stock }) {
	if (!stock.lamps && !stock.rack && !stock.tent) return null
	return (
		<svg className="improvements" viewBox="0 0 400 400" aria-hidden="true">
			{stock.tent > 0 && (
				<g
					transform="translate(78 112)"
					stroke="#59381d"
					strokeWidth="1.5"
					strokeLinejoin="round"
				>
					<ellipse
						cx="30"
						cy="37"
						rx="35"
						ry="7"
						fill="#533019"
						opacity=".36"
						stroke="none"
					/>
					<path d="M0 36L18 5 48 0 65 28 37 38Z" fill="#84533a" />
					<path d="M18 5L48 0 65 28 37 38Z" fill="#ac6740" />
					<path d="M24 5L43 36M38 2L57 31" stroke="#edcc8d" strokeWidth="4" />
					<path d="M2 36L18 5 37 38Z" fill="#402418" />
					<path d="M2 36L18 5 11 36ZM37 38L18 5 26 37Z" fill="#ebc48a" />
				</g>
			)}
			{stock.rack > 0 && (
				<g transform="translate(285 240) rotate(-7)">
					<ellipse cx="32" cy="43" rx="36" ry="5" fill="#532909" opacity=".4" />
					<path
						d="M5 44L8 0M56 44L54 0M0 6H63"
						stroke="#553219"
						strokeWidth="6"
					/>
					<path
						d="M5 44L8 0M56 44L54 0M0 5H63"
						stroke="#cd8347"
						strokeWidth="2.4"
					/>
					{[16, 31, 46].map((x) => (
						<g key={x} transform={'translate(' + x + ' 6)'}>
							<path d="M0 0V10" stroke="#684121" strokeWidth="1.6" />
							<path
								d="M-5 7L5 7 1 13Q10 25 0 31Q-9 25 -1 13Z"
								fill="#ebcf85"
								stroke="#5a3725"
								strokeWidth="1.3"
							/>
							<path d="M0 15Q6 24 0 29" fill="#899f8d" />
							<circle cy="26" r="1.3" fill="#372822" />
						</g>
					))}
				</g>
			)}
			{stock.lamps > 0 && (
				<g transform="translate(311 99)">
					<circle r="19" fill="#ffb22a" opacity=".38" />
					<path
						d="M0 -14Q11 3 0 6Q-10 3 0 -14"
						fill="#fff89a"
						stroke="#f09017"
						strokeWidth="2"
					/>
					<path
						d="M-10 5H10Q8 17 -7 13Z"
						fill="#bd6428"
						stroke="#62391b"
						strokeWidth="2"
					/>
				</g>
			)}
		</svg>
	)
}
