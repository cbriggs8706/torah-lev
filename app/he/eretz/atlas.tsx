'use client'
import { useState } from 'react'
import Explorer from '@/app/atlas/explorer'
import { sites, label, defaultStage, type Entry } from '@/app/atlas/model'
import { towns, home, route } from './roads'
import './atlas.css'

// Only these two stops belong to the game. Never add them to the gazetteer.
function landmark(name: string, he: string, xy: number[]): Entry {
	return {
		id: 'game-' + name.toLowerCase().replace(' ', '-'),
		name,
		latin: name,
		he,
		xy,
		kind: 'Game',
		from: 0,
		refs: [],
		note: '',
		tribes: [],
	}
}
const aliases: Record<string, string> = {
	Kinneret: 'sea-of-galilee',
	'Salt Sea': 'dead-sea',
}
const stops = towns.map((t) => {
	if (t === 'Shepherd camp') return landmark(t, 'מַחֲנֵה הָרֹעִים', [35.239, 31.698])
	if (t === 'Jordan ford') return landmark(t, 'מַעְבַּר הַיַּרְדֵּן', [35.54, 31.93])
	return sites.find((e) => e.id === (aliases[t] || t.toLowerCase()))!
})
const site = (town: string) => stops[towns.indexOf(town)]
const placeName = (town: string, lang: string) =>
	label(site(town), lang, defaultStage)
const townFor = (e: Entry) => towns[stops.indexOf(e)]
export default function TravelAtlas({
	town,
	goal,
	visited,
	lesson,
	salt,
	choose,
	close,
}: {
	town: string
	goal: string
	visited: number
	lesson: number
	salt: number
	choose: (name: string, lesson?: number) => void
	close: () => void
}) {
	const [to, setTo] = useState(
		goal === town ? (town === home ? 'Shepherd camp' : home) : goal,
	)
	const path = [
		town,
		...(to === home && town !== home ? [home] : route(town, to)),
	]
	const shortcut =
		lesson < 22 ? 'Salt Sea' : lesson < 27 && salt ? 'Kinneret' : null
	return (
		<Explorer
			navigation={{
				stops,
				path: path.map(site),
				visited: stops.filter((_, i) => visited & (1 << i)).map((e) => e.id),
				select: (e) => setTo(townFor(e)),
				action: (e, lang) =>
					stops.includes(e) ? (
						<button className="depart" onClick={() => choose(townFor(e))}>
							{townFor(e) === town ? 'Return to' : 'Travel to'}{' '}
							<bdi>{placeName(townFor(e), lang)}</bdi> →
						</button>
					) : null,
				footer: (lang) => (
					<footer className="eretzAtlas">
						<div className="tripLine">
							<button onClick={close}>← Eretz</button>
							<select
								aria-label="Travel destination"
								dir={lang === 'hebrew' || lang === 'plain' ? 'rtl' : 'ltr'}
								value={to}
								onChange={(e) => setTo(e.target.value)}
							>
								{towns.map((name, i) => (
									<option key={name} value={name}>
										{name === goal ? '✦ ' : ''}
										{placeName(name, lang)}
										{lang === 'en' && aliases[name] ? ' · ' + name : ''}
										{name === town ? ' (here)' : visited & (1 << i) ? ' ✓' : ''}
									</option>
								))}
							</select>
							<button className="depart" onClick={() => choose(to)}>
								{to === town ? 'Enter' : 'Travel'} →
							</button>
						</div>
						<div className="tripLine infoLine">
							<span dir="ltr" aria-live="polite">
								{path.map((t, index) => (
									<span key={t}>
										{index > 0 ? ' → ' : ''}
										<bdi>{placeName(t, lang)}</bdi>
									</span>
								))}
							</span>
							{shortcut ? (
								<button
									onClick={() =>
										choose(shortcut, shortcut === 'Salt Sea' ? 22 : 27)
									}
								>
									{shortcut === 'Salt Sea'
										? 'Start the salt trade · Lesson 22'
										: 'Trade for fish · Lesson 27'}{' '}
									→
								</button>
							) : (
								<button onClick={() => setTo(goal)}>
									✦ Lesson {lesson} · <bdi>{placeName(goal, lang)}</bdi>
								</button>
							)}
						</div>
					</footer>
				),
			}}
		/>
	)
}
