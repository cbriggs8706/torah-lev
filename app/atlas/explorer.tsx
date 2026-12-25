import Readings from './readings'
import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { SidebarTrigger } from '@/components/ui/sidebar'
import L from 'leaflet'
import {
	Search,
	Layers,
	Maximize,
	Minimize,
	X,
	ChevronDown,
	ChevronUp,
	Plus,
	Minus,
	LocateFixed,
	Ruler,
	Play,
	Pause,
	SkipBack,
	SkipForward,
	RotateCcw,
	Languages,
	BookOpen,
	Map as MapIcon,
	Check,
	Share2,
} from 'lucide-react'
import { createMap, type MapRoute } from './map'
import {
	label,
	neighbors,
	initial,
	groups,
	sites,
	associated,
	related,
	levi,
	refuge,
	confidence,
	stages,
	featured,
	stations,
	periodDate,
	migration,
	last,
	defaultStage,
	next,
	languages,
	layers,
	search,
	vocabulary,
	type Entry,
} from './model'
import 'leaflet/dist/leaflet.css'
import './style.css'

function defaults(n: number) {
	return (
		'1111' +
		(n >= migration - 1 && n <= migration ? '1' : '0') +
		(n >= migration - 2 && n <= migration ? '1' : '0') +
		'0'
	)
}
type Panel = 'masei' | 'search' | 'legend' | 'layers' | 'info' | 'entry' | ''
function Badge({ e }: { e: Entry }) {
	return (
		<Image src={'/tribes/' + e.id + '.svg'} width={25} height={25} alt="" />
	)
}
type Navigation = MapRoute & {
	footer: (lang: string) => React.ReactNode
	select: (entry: Entry) => void
	action: (entry: Entry, lang: string) => React.ReactNode
}
export default function Explorer({ navigation }: { navigation?: Navigation }) {
	const embedded = !!navigation
	const nav = useRef(navigation)
	useEffect(() => {
		nav.current = navigation
	}, [navigation])
	const [start] = useState(() => initial(embedded ? '' : location.search))
	const [i, period] = useState(start.i),
		[lang, language] = useState(start.lang),
		[selected, pick] = useState(start.selected)
	const [hidden, hide] = useState(start.hidden),
		[bits, setBits] = useState(() =>
			start.hasLayers ? start.bits : defaults(start.i),
		)
	const [query, type] = useState(''),
		[panel, open] = useState<Panel>(selected ? 'entry' : '')
	const [collapsed, collapse] = useState(false),
		[playing, play] = useState(false),
		[speed, rate] = useState(1),
		[full, expand] = useState(false)
	const [measuring, measure] = useState(false),
		[distance, read] = useState(''),
		[shared, share] = useState('')
	const root = useRef<HTMLElement>(null),
		el = useRef<HTMLDivElement>(null),
		engine = useRef<ReturnType<typeof createMap> | null>(null)
	const [view, move] = useState('')
	const [east, setEast] = useState(start.east)
	const rotatedView = useRef<{ center: L.LatLng; zoom: number } | null>(null)
	function rotate() {
		const map = engine.current!.map
		rotatedView.current = { center: map.getCenter(), zoom: map.getZoom() }
		measure(false)
		setEast(!east)
	}

	function choose(e: Entry) {
		if (nav.current?.stops.includes(e)) {
			nav.current.select(e)
			if (e.kind === 'Game') {
				pick(undefined)
				open('')
				return
			}
		}
		play(false)
		pick(e)
		open('entry')
		measure(false)
	}
	const go = useCallback(
		(n: number) => {
			if (stages[n][5] || stages[i][5]) {
				pick(undefined)
				open((p) => (p === 'entry' ? '' : p))
				engine.current?.frame(n)
			}
			period(n)
			setBits((b) => b.slice(0, 4) + defaults(n).slice(4, 6) + b[6])
			if (n === last) play(false)
		},
		[i],
	)
	function toggle(p: Panel) {
		open(panel === p ? '' : p)
	}
	function layer(n: number, on: boolean) {
		setBits((b) => b.slice(0, n) + Number(on) + b.slice(n + 1))
	}
	function reveal(e: Entry) {
		if (e.kind === 'River' || e.kind === 'Region') layer(2, true)
		if (e.kind === 'Tribe') {
			hide((h) => h.filter((k) => !related(e.id, k)))
			layer(e.id === 'levi' ? 4 : 0, true)
		}
		choose(e)
		if (e.from <= i) engine.current?.focus(e)
	}
	useEffect(() => {
		const api = createMap(el.current!, choose, east)
		engine.current = api
		const { map } = api
		const update = () => {
			const { lat, lng } = map.getCenter()
			move([lat.toFixed(5), lng.toFixed(5), map.getZoom().toFixed(1)].join(','))
		}
		map.on('moveend resize', update)
		if (rotatedView.current)
			map.setView(rotatedView.current.center, rotatedView.current.zoom)
		else if (start.view)
			map.setView([start.view.lat, start.view.lng], start.view.z)
		else {
			if (nav.current)
				map.fitBounds(
					L.latLngBounds(
						nav.current.stops.map((e) => L.latLng(e.xy[1], e.xy[0])),
					),
					{ padding: [46, 38], animate: false },
				)
			else api.frame(start.i)
			if (start.selected && start.selected.from <= start.i)
				api.focus(start.selected)
		}
		const resize = new ResizeObserver(() => map.invalidateSize())
		resize.observe(el.current!)
		function fullscreen() {
			expand(!!document.fullscreenElement)
		}
		function key(e: KeyboardEvent) {
			if (e.key === 'Escape') {
				open('')
				pick(undefined)
				measure(false)
				expand(false)
			}
		}
		document.addEventListener('fullscreenchange', fullscreen)
		document.addEventListener('keydown', key)
		return () => {
			resize.disconnect()
			map.remove()
			engine.current = null
			document.removeEventListener('fullscreenchange', fullscreen)
			document.removeEventListener('keydown', key)
		}
	}, [start, east])
	useEffect(() => {
		if (!view) return
		engine.current?.draw(i, lang, bits, hidden, selected, navigation)
		if (navigation) return
		const q = new URLSearchParams({
			up: east ? 'east' : 'north',
			period: stages[i][0],
			lang,
			view,
			layers: bits,
		})
		if (selected)
			q.set(selected.kind === 'Tribe' ? 'tribe' : 'place', selected.id)
		if (hidden.length) q.set('hide', hidden.join(','))
		history.replaceState(history.state, '', '?' + q)
	}, [view, i, lang, bits, selected, hidden, east, navigation])
	useEffect(() => {
		if (!playing) return
		const timer = setTimeout(() => go(next(i)), 3000 / speed)
		return () => clearTimeout(timer)
	}, [playing, i, speed, go])
	useEffect(() => {
		if (!measuring) return
		const map = engine.current!.map
		const line = L.polyline([], {
			color: '#173f40',
			pane: 'water',
			interactive: false,
		}).addTo(map)
		let last: L.LatLng | undefined,
			total = 0
		function add(e: L.LeafletMouseEvent) {
			if (last) total += last.distanceTo(e.latlng)
			last = e.latlng
			line.addLatLng(last)
			read((total / 1000).toFixed(1) + ' km')
		}
		read('Tap two or more points')
		map.on('click', add)
		return () => {
			map.off('click', add)
			line.remove()
		}
	}, [measuring])
	async function fullscreen() {
		if (document.fullscreenElement) await document.exitFullscreen()
		else if (full) expand(false)
		else
			try {
				await root.current!.requestFullscreen()
			} catch {
				expand(true)
			}
	}
	const stage = stages[i],
		e = selected
	const camp = stations.find((stop) => stop.site === e)
	const current = stations.find((stop) => stop.stage === i)
	function visit(stop: (typeof stations)[number]) {
		go(stop.stage)
		choose(stop.site)
	}
	const art = e?.kind === 'Tribe'
	const matches = search(query)
	const close = () => {
		if (panel === 'entry') pick(undefined)
		open('')
	}
	return (
		<section
			aria-label="Biblical atlas"
			ref={root}
			className={
				'atlas ' + (full ? 'wide ' : '') + (measuring ? 'measuring' : '')
			}
		>
			<header>
				<SidebarTrigger className="atlas-menu" />
				<div className="lookup">
					<Search size={18} />
					<input
						aria-label="Search atlas"
						placeholder="Places and tribes"
						dir="auto"
						value={query}
						onFocus={() => open('search')}
						onClick={() => open('search')}
						onChange={(ev) => {
							type(ev.target.value)
							open('search')
						}}
						onKeyDown={(ev) => {
							if (ev.key === 'Enter' && matches.length) reveal(matches[0])
						}}
					/>
				</div>
				{!embedded && (
					<button
						className="masei-open"
						title="All 42 stops of Parshat Masei"
						onClick={() => {
							play(false)
							toggle('masei')
						}}
					>
						Masei · 42
					</button>
				)}
				<label title="Label language">
					<Languages size={19} />
					<select
						aria-label="Label language"
						value={lang}
						onChange={(ev) => language(ev.target.value)}
					>
						{Object.entries(languages).map(([id, text]) => (
							<option key={id} value={id}>
								{text}
							</option>
						))}
					</select>
				</label>
				<button title="Layers" onClick={() => toggle('layers')}>
					<Layers size={19} />
					<span>Layers</span>
				</button>
				<button title="Full screen" onClick={fullscreen}>
					{full ? <Minimize /> : <Maximize />}
				</button>
			</header>
			<section className="stage">
				{current ? (
					<button
						className="journey-key paper"
						onClick={() => choose(current.site)}
					>
						Masei · {current.number}/42 <bdi lang="he">{current.site.he}</bdi> ·
						Pesukim
					</button>
				) : (
					stage[6] && (
						<button
							className="journey-key paper"
							onClick={() => toggle('info')}
						>
							{stage[6]} · Stop {featured(i).length} · Schematic
						</button>
					)
				)}
				<div className="ground" ref={el} aria-label="Biblical map" />
				<div className="tools paper">
					{embedded ? (
						<span className="eastCompass" aria-label="East up" title="East up">
							E↑
						</span>
					) : (
						<button
							title={east ? 'Switch to north up' : 'Switch to east up'}
							onClick={rotate}
						>
							{east ? 'E' : 'N'}↑
						</button>
					)}
					<button title="Zoom in" onClick={() => engine.current?.map.zoomIn(1)}>
						<Plus />
					</button>
					<button
						title="Zoom out"
						onClick={() => engine.current?.map.zoomOut(1)}
					>
						<Minus />
					</button>
					<button title="Reset view" onClick={() => engine.current?.reset()}>
						<LocateFixed />
					</button>
					<button
						title="Measure distance"
						aria-pressed={measuring}
						onClick={() => measure(!measuring)}
					>
						<Ruler />
					</button>
					{!embedded && (
						<button
							title="Share view"
							onClick={async () => {
								const link = new URL(location.href)
								link.searchParams.set('share', '1')
								try {
									await navigator.clipboard.writeText(link.href)
									share('Link copied')
								} catch {
									window.prompt('Copy this view link', link.href)
								}
								setTimeout(() => share(''), 2200)
							}}
						>
							<Share2 />
						</button>
					)}
					<button
						title="Atlas guide and sources"
						onClick={() => toggle('info')}
					>
						<BookOpen />
					</button>
				</div>
				{(measuring || shared) && (
					<output className="paper">{shared || distance}</output>
				)}
				{panel !== 'legend' && (
					<button
						className="legendBtn paper"
						title="Tribal legend"
						onClick={() => toggle('legend')}
					>
						<MapIcon size={18} />
						Tribes
					</button>
				)}
				{selected && panel !== 'entry' && (
					<button className="clear paper" onClick={() => pick(undefined)}>
						Clear selection <X size={16} />
					</button>
				)}
				{panel && (
					<aside key={panel + selected?.id} className={'paper ' + panel}>
						<div className="heading">
							<h2>
								{
									{
										masei: 'Parshat Masei',
										entry: camp
											? 'Masei · ' + camp.number + ' / 42'
											: art
												? 'Tribe'
												: 'Gazetteer',
										search: 'Search results',
										legend: 'Tribal allotments',
										info: 'Atlas guide',
										layers: 'Map layers',
									}[panel]
								}
							</h2>
							<button title="Close" onClick={close}>
								<X size={18} />
							</button>
						</div>
						{panel === 'legend' && (
							<>
								<small>Joshua 13–21 · Approximate</small>
								<div className="actions">
									<button
										onClick={() => {
											hide([])
											layer(0, true)
											layer(4, true)
										}}
									>
										Show all
									</button>
									<button
										onClick={() => {
											hide(groups.map((t) => t.id))
											layer(4, false)
										}}
									>
										Hide all
									</button>
								</div>
								{groups.map((t) => (
									<div className="row" key={t.id}>
										<button
											onClick={() => {
												choose(t)
												if (t.from <= i) {
													hide(hidden.filter((k) => !related(t.id, k)))
													layer(t.id === 'levi' ? 4 : 0, true)
												}
											}}
										>
											<Badge e={t} />
											{t.name}
											<bdi>{t.he}</bdi>
										</button>
										{t.id !== 'joseph' && (
											<button
												title={'Toggle ' + t.name}
												aria-pressed={
													!hidden.includes(t.id) &&
													bits[t.id === 'levi' ? 4 : 0] === '1'
												}
												onClick={() => {
													const show =
														hidden.includes(t.id) ||
														bits[t.id === 'levi' ? 4 : 0] === '0'
													if (show) layer(t.id === 'levi' ? 4 : 0, true)
													hide(
														show
															? hidden.filter((k) => k !== t.id)
															: [...hidden, t.id],
													)
												}}
											>
												<span style={{ background: t.color }}>
													{!hidden.includes(t.id) &&
														bits[t.id === 'levi' ? 4 : 0] === '1' && (
															<Check size={14} />
														)}
												</span>
											</button>
										)}
									</div>
								))}
							</>
						)}
						{panel === 'layers' && (
							<>
								{layers.map((title, n) => (
									<label key={title}>
										<input
											type="checkbox"
											checked={bits[n] === '1'}
											onChange={(ev) => layer(n, ev.target.checked)}
										/>
										{title}
									</label>
								))}
								<p>✦ Levitical town · ◆ Refuge · ? Disputed city</p>
								<button
									onClick={() => {
										pick(undefined)
										open('')
										layer(1, true)
										layer(2, true)
										engine.current?.biblicalWorld()
									}}
								>
									Biblical World
								</button>
								<button onClick={() => engine.current?.reset()}>
									Promised Land
								</button>
								<button
									onClick={() =>
										engine.current?.map.setView(
											[32, 35],
											window.innerWidth < 900 ? 6 : 7.4,
										)
									}
								>
									Wider Levant
								</button>
							</>
						)}
						{panel === 'search' && (
							<>
								{!matches.length && <p>No matching places or tribes.</p>}
								{matches.map((t) => (
									<button
										className="result"
										key={t.kind + t.id}
										onClick={() => reveal(t)}
									>
										<span>
											{t.name}
											<small>{t.kind}</small>
										</span>
										<bdi>{t.he}</bdi>
									</button>
								))}
							</>
						)}
						{panel === 'masei' && (
							<>
								<p>
									Bamidbar 33 · Tap any stop to read its pesukim. The route is
									schematic. Several proposed camps share a location.
								</p>
								{stations.map((stop) => (
									<button
										key={stop.id}
										className="station"
										aria-current={current === stop}
										onClick={() => visit(stop)}
									>
										<small>{stop.number}</small>
										<bdi lang="he">{label(stop.site, lang, i)}</bdi>
									</button>
								))}
							</>
						)}
						{panel === 'info' && (
							<>
								<h3>{stage[1]}</h3>
								<small>
									{periodDate(i)} · {stage[2]}
								</small>
								<p>{stage[3]}</p>
								{stage[6] && (
									<p>
										{stage[6]} · Selected stops in biblical order. Dashed lines
										are schematic. Locations and travel paths are uncertain.
									</p>
								)}

								{featured(i).map((site, index) => (
									<button
										key={site.id}
										className="linked-site"
										onClick={() => reveal(site)}
									>
										{stage[6] && index + 1 + ' · '}
										{label(site, lang, i)}
									</button>
								))}
								<p>
									AM dates follow traditional Jewish chronology (Seder Olam). BC
									dates use conventional historical estimates. The slider
									follows the narrative and intervals vary. Colored areas sketch
									inheritances, not dated political borders or settlement. Towns
									provide context across periods. Dan is labeled Laish before
									Judges 18.
								</p>
								<p>
									Sites adapted from{' '}
									<a href="https://www.openbible.info/geo/">OpenBible.info</a>{' '}
									(CC BY 4.0). Natural Earth coast and shaded relief. Modern
									terrain, generalized waterways. Names and boundaries await
									review.
								</p>
								<h3>Map vocabulary</h3>
								{vocabulary.map((v) => (
									<p key={v}>
										<bdi>{v.split(' ')[0]}</bdi> · {v.split(' ')[1]}
									</p>
								))}
							</>
						)}
						{panel === 'entry' && e && (
							<>
								{art && <Badge e={e} />}
								<h1 dir="rtl">{label(e, 'hebrew', i)}</h1>
								<h3>{label(e, 'en', i)}</h3>
								{navigation?.action(e, lang)}
								{camp && (
									<div className="pesukim">
										<div className="row">
											<button
												disabled={camp.number === 1}
												onClick={() => visit(stations[camp.number - 2])}
												title="Previous stop"
											>
												←
											</button>
											<button onClick={() => open('masei')}>
												All 42 stops
											</button>
											<button
												disabled={camp.number === stations.length}
												onClick={() => visit(stations[camp.number])}
												title="Next stop"
											>
												→
											</button>
										</div>
										<a
											href={
												'https://www.sefaria.org/Numbers.33.' +
												camp.pesukim[0].verse
											}
											target="_blank"
											rel="noreferrer"
										>
											{camp.ref}
										</a>
										{camp.pesukim.map((p) => (
											<p key={p.verse} lang="he" dir="rtl">
												<sup>{p.verse}</sup> {p.he}
											</p>
										))}
										<small>Westminster Leningrad Codex · Open Scriptures</small>
										<p>
											Map locations are proposals. Dashed lines show the order
											of travel.
										</p>
									</div>
								)}
								<Readings entry={e} skip={camp?.pesukim.map((p) => p.verse)} />
								<small>
									{label(e, 'latin', i)} · {e.kind}
									{e.alias
										? ' · ' + (label(e, 'en', i) === e.alias ? e.name : e.alias)
										: ''}
								</small>
								{(e.from > i || (art && i > migration)) && (
									<button
										className="primary"
										onClick={() => {
											go(e.from)
											reveal(e)
											engine.current?.focus(e)
										}}
									>
										Available from {stages[e.from][1]} →
									</button>
								)}
								<p>{e.note}</p>
								{art && neighbors[e.id] && (
									<small>Neighbors · {neighbors[e.id]}</small>
								)}
								{e.sites && (
									<>
										<p>
											{e.name === 'Dan'
												? 'Judges recounts how migrants from Dan renamed Laish. '
												: ''}
											{refuge.includes(e.name)
												? 'One of six cities of refuge. '
												: ''}
											{levi.includes(e.name) ? 'A town assigned to Levi. ' : ''}
											{e.name === 'Shiloh'
												? 'The congregation gathered here to allot the remaining land. '
												: ''}
											{e.name === 'Jerusalem'
												? 'The boundary between Judah and Benjamin passes the Jebusite city. '
												: ''}
											{e.name === 'Shechem'
												? 'The town lies between Mount Ebal and Mount Gerizim. '
												: ''}
											The leading proposal places {e.name} at {e.sites[0].site},{' '}
											{e.xy[1].toFixed(3)}° N, {e.xy[0].toFixed(3)}° E.
										</p>
										<strong>{confidence(e)} identification</strong>
										{e.sites.slice(1).map((s) => (
											<button
												key={s.site}
												onClick={() =>
													engine.current?.focus({ ...e, xy: s.xy })
												}
											>
												Alternative · {s.site} ↗
											</button>
										))}
									</>
								)}
								<p>{e.refs.join(' · ')}</p>
								{e.source && (
									<a href={'https://www.openbible.info/geo/' + e.source}>
										OpenBible.info ↗
									</a>
								)}
								<div className="actions">
									<button onClick={() => engine.current?.focus(e)}>
										Zoom to{' '}
										{art || e.kind === 'Region'
											? 'area'
											: e.kind === 'River'
												? 'river'
												: 'site'}
									</button>
									{art && (
										<button
											onClick={() => {
												hide(
													groups
														.filter((t) => !related(e.id, t.id))
														.map((t) => t.id),
												)
												layer(0, true)
												layer(4, e.id === 'levi')
											}}
										>
											Isolate
										</button>
									)}
								</div>
								<div className="links">
									{(art
										? sites.filter((s) => associated(e.id, s))
										: groups.filter(
												(t) => associated(t.id, e) && t.id !== 'joseph',
											)
									).map((t) => (
										<button key={t.id} onClick={() => reveal(t)}>
											{t.name}
										</button>
									))}
								</div>
							</>
						)}
					</aside>
				)}
				<div className="credit">Natural Earth · OpenBible.info CC BY 4.0</div>
			</section>
			{navigation ? (
				navigation.footer(lang)
			) : (
				<footer>
					<div className="controls">
						<button
							title="Previous stage"
							disabled={!i}
							onClick={() => go(i - 1)}
						>
							<SkipBack />
						</button>
						<button
							className="play"
							title={playing ? 'Pause' : 'Play'}
							disabled={i === last}
							onClick={() => play(!playing)}
						>
							{playing ? <Pause /> : <Play />}
						</button>
						<button
							title="Next stage"
							disabled={i === last}
							onClick={() => go(next(i))}
						>
							<SkipForward />
						</button>
						<div className="period">
							<small>
								{periodDate(i)} · {i + 1} / {stages.length}
							</small>
							<select
								aria-label="Period"
								title={stage[3]}
								value={i}
								onChange={(ev) => go(+ev.target.value)}
							>
								{stages.map((s, j) => (
									<option value={j} key={s[0]}>
										{s[1]}
									</option>
								))}
							</select>
						</div>
						<span>{stage[2]}</span>
						<button title="Period details" onClick={() => toggle('info')}>
							ⓘ
						</button>
						<select
							title="Playback speed"
							value={speed}
							onChange={(ev) => rate(+ev.target.value)}
						>
							{[0.5, 1, 2, 4].map((n) => (
								<option key={n} value={n}>
									{n}×
								</option>
							))}
						</select>
						<button
							title="Reset period"
							onClick={() => {
								go(defaultStage)
								engine.current?.reset()
								play(false)
							}}
						>
							<RotateCcw />
						</button>
						<button
							title="Toggle timeline"
							onClick={() => collapse(!collapsed)}
						>
							{collapsed ? <ChevronUp /> : <ChevronDown />}
						</button>
					</div>
					{!collapsed && (
						<div className="track">
							<input
								aria-label="Biblical sequence"
								aria-valuetext={stage[1]}
								type="range"
								min="0"
								max={last}
								value={i}
								onChange={(ev) => go(+ev.target.value)}
							/>
							<div>
								{stages.map((s, j) => {
									const caption = (
										{
											ur: 'Avraham',
											exodus: 'Masei',
											sinai: 'Sinai',
											'mount-shepher': 'Shepher',
											ezion: 'Ezion',
											canaan: 'Canaan',

											fall: 'Fall',
											nehemiah: 'Nehemiah',
										} as Record<string, string>
									)[s[0]]
									return (
										caption && (
											<button
												style={{ left: (100 * j) / last + '%' }}
												key={s[0]}
												title={s[1]}
												aria-current={i === j}
												onClick={() => go(j)}
											>
												{caption}
											</button>
										)
									)
								})}
							</div>
						</div>
					)}
				</footer>
			)}
		</section>
	)
}
