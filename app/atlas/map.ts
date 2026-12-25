import L from 'leaflet'
type GeoJsonObject = Parameters<typeof L.geoJSON>[0]
import coast from './coast.json'
import borders from './borders.json'
import rivers from './rivers.json'
import { cityNotes } from './world'
import water from './water.json'
import {
	visible,
	featured,
	stations,
	stages,
	migration,
	canaan,
	groups,
	sites,
	related,
	associated,
	levi,
	refuge,
	confidence,
	label,
	type Entry,
} from './model'
export const coord = ([x, y]: number[]) => L.latLng(y, x)
const bounds = L.latLngBounds([14, 16], [50, 58])
const wet = {
	color: '#397d94',
	weight: 1.4,
	fillColor: '#78b4c6',
	fillOpacity: 1,
	interactive: false,
}
// Rotate Mercator coordinates before Leaflet lays out its interactive layers.
// East runs up the screen, north runs left, and DOM labels stay upright.
const mercator = L.Projection.SphericalMercator
const eastProjection: L.Projection = {
	bounds: mercator.bounds,
	project(latlng) {
		const { x, y } = mercator.project(latlng)
		return L.point(-y, x)
	},
	unproject(point) {
		const { x, y } = L.point(point)
		return mercator.unproject(L.point(y, -x))
	},
}
const eastUp = { ...L.CRS.EPSG3857, projection: eastProjection }

function terrain(east: boolean) {
	const url = '/atlas/relief.webp'
	if (!east) return L.imageOverlay(url, bounds, { pane: 'relief' })
	// Leaflet positions the rotated bounding box. Rotate its pixels inside it.
	const ns = 'http://www.w3.org/2000/svg'
	const svg = document.createElementNS(ns, 'svg')
	svg.setAttribute('viewBox', '0 0 1 1')
	svg.setAttribute('preserveAspectRatio', 'none')
	const image = document.createElementNS(ns, 'image')
	image.setAttribute('width', '1')
	image.setAttribute('height', '1')
	image.setAttribute('preserveAspectRatio', 'none')
	image.setAttribute('transform', 'translate(0 1) rotate(-90)')
	image.setAttribute('href', url)
	svg.append(image)
	return L.svgOverlay(svg, bounds, { pane: 'relief' })
}

// Optional application overlay. Stops use the same projection and collision pass
// as the gazetteer, without adding fictional locations to its searchable index.
export type MapRoute = {
	stops: Entry[]
	path: Entry[]
	visited: string[]
}
export function createMap(
	el: HTMLElement,
	select: (e: Entry) => void,
	east: boolean,
) {
	const map = L.map(el, {
		crs: east ? eastUp : L.CRS.EPSG3857,
		attributionControl: false,
		zoomControl: false,
		minZoom: 4,
		maxZoom: 12,
		zoomSnap: 0.1,
		maxBounds: bounds,
		maxBoundsViscosity: 1,
		zoomAnimation: false,
	})
	L.control.scale({ imperial: false, position: 'bottomleft' }).addTo(map)
	L.geoJSON(coast as GeoJsonObject, {
		interactive: false,
		style: { fillColor: '#e4d4af', fillOpacity: 1, weight: 0 },
	}).addTo(map)
	map.createPane('relief').style.zIndex = '401'
	const relief = terrain(east).addTo(map)
	relief.on('error', () => relief.remove())
	map.createPane('land').style.zIndex = '402'
	map.createPane('water').style.zIndex = '403'
	const areas = borders.features.map((f) => {
		const t = groups.find((e) => e.id === f.properties.id)!
		const polygon = L.polygon(f.geometry.coordinates[0].map(coord), {
			pane: 'land',
			color: t.color,
			bubblingMouseEvents: false,
		}).on('click', () => select(t))
		return { polygon, t }
	})
	const waterways = Object.entries(rivers).map(([id, geometry]) => {
		const river = sites.find((s) => s.id === id)!
		const path = L.geoJSON(geometry as GeoJsonObject, {
			pane: 'water',
			style: { color: '#397d94', weight: 2.5 },
			bubblingMouseEvents: false,
		}).on('click', () => select(river))
		return { id, path }
	})
	const hydro = L.layerGroup([
		...waterways.map((r) => r.path),
		L.geoJSON(water.lakes as GeoJsonObject, {
			pane: 'water',
			style: wet,
			interactive: false,
		}),
		...water.rivers.map((line) =>
			L.polyline(line.map(coord), { ...wet, pane: 'water' }),
		),
	]).addTo(map)
	const labels = L.layerGroup().addTo(map)
	function reset() {
		map.fitBounds(
			[
				[30.57, 34.21],
				[33.55, 36.76],
			],
			{ padding: [14, 14], animate: false },
		)
	}
	function biblicalWorld() {
		map.fitBounds(
			[
				[23.6, 29.7],
				[38, 53.6],
			],
			{ padding: [32, 40], animate: false },
		)
	}
	function frame(i: number) {
		const points = featured(i).map((e) => coord(e.xy))
		if (!points.length) return reset()
		map.fitBounds(L.latLngBounds(points), {
			paddingTopLeft: [52, Math.min(60, map.getSize().y / 5)],
			paddingBottomRight: [108, Math.min(83, map.getSize().y / 4)],
			maxZoom: 10.5,
			animate: false,
		})
	}
	function focus(e: Entry) {
		const zoom = e.kind === 'Region' ? 7.5 : e.kind === 'River' ? 8 : 10
		const offset = window.innerWidth > 760 ? L.point(155, 0) : L.point(0, -90)
		if (e.kind === 'Tribe') {
			const box = L.latLngBounds([])
			areas
				.filter((a) => related(e.id, a.t.id))
				.forEach((a) => box.extend(a.polygon.getBounds()))
			if (e.id === 'levi')
				sites
					.filter((s) => associated(e.id, s))
					.forEach((s) => box.extend(coord(s.xy)))
			map.fitBounds(box, {
				paddingTopLeft: [24 + offset.x * 2, 25],
				paddingBottomRight: [24, 25 - offset.y * 2],
				animate: false,
			})
		} else
			map.setView(
				map.unproject(map.project(coord(e.xy), zoom).subtract(offset), zoom),
				zoom,
				{ animate: false },
			)
	}
	function draw(
		i: number,
		lang: string,
		bits: string,
		hidden: string[],
		selected?: Entry,
		route?: MapRoute,
	) {
		const active =
			selected?.kind === 'Tribe' && selected.from <= i && i <= migration
				? selected.id
				: ''
		const on = (n: number) => bits[n] === '1'

		for (const { polygon, t } of areas) {
			const hit = related(active, t.id)
			if (!visible(t, i, on(0), hidden, polygon.getBounds().getWest() < 35))
				polygon.remove()
			else
				polygon
					.setStyle({
						weight: hit ? 3 : on(3) ? 1.4 : 0,
						color: hit ? '#3c2519' : t.color,
						fillColor: t.color,
						fillOpacity: hit ? 0.67 : active ? 0.13 : 0.43,
						dashArray: hit ? '6 3' : '',
					})
					.addTo(map)
		}
		for (const { id, path } of waterways) {
			const chosen = selected?.id === id
			path.setStyle({
				color: chosen ? '#005976' : '#397d94',
				weight: chosen ? 5 : 2.5,
			})
		}
		if (on(2)) hydro.addTo(map)
		else hydro.remove()
		labels.clearLayers()
		const size = map.getSize(),
			z = map.getZoom()
		// Measure shaped text in one batch. Niqqud add code points but little width.
		const growth = Math.max(0, z - 7)
		const candidates: {
			e: Entry
			xy: number[]
			p: L.Point
			node: HTMLElement
			dot: string
			title: boolean
			priority: boolean
		}[] = []
		const sample = document.createElement('div')
		sample.style.cssText =
			'position:absolute;visibility:hidden;pointer-events:none'
		function mark(e: Entry, xy: number[], style: string, dot: string) {
			const p = map.latLngToContainerPoint(coord(xy))
			if (p.x < 0 || p.y < 0 || p.x > size.x || p.y > size.y) return
			const title = style.includes('territory')
			const node = document.createElement('span')
			node.className = 'place ' + style + (dot ? ' point' : '')
			node.style.fontSize =
				(style.includes('waypoint')
					? 16 + Math.min(4, growth)
					: title
						? 24 + growth * 3
						: 20 + growth * 2.5) + 'px'
			if (dot) {
				const pin = document.createElement('i')
				pin.innerText = dot
				node.append(pin)
			}
			const b = document.createElement('bdi')
			b.textContent = label(e, lang, i)
			node.append(b)
			sample.append(node)
			candidates.push({
				e,
				xy,
				p,
				node,
				dot,
				title,
				priority: style.includes('chosen') || style.includes('arrival'),
			})
		}

		function placeLabels() {
			el.append(sample)
			const measured = candidates.map((c) => ({
				...c,
				w: c.node.offsetWidth + 6,
				h: c.node.offsetHeight + 4,
			}))
			sample.remove()
			const tools = el.parentElement?.querySelector<HTMLElement>('.tools')
			const occupied: number[][] = []
			if (tools)
				occupied.push([
					tools.offsetLeft + tools.offsetWidth / 2,
					tools.offsetTop + tools.offsetHeight / 2,
					tools.offsetWidth + 8,
					tools.offsetHeight + 8,
				])
			// Give selections and tribal names first choice, then fit cities around them.
			measured.sort((a, b) => Number(b.priority) - Number(a.priority))
			for (const { e, xy, p, node, dot, title, priority, w, h } of measured) {
				const free = (x: number, y: number, width: number, height: number) =>
					!occupied.some(
						([a, b, c, d]) =>
							Math.abs(a - x) < (c + width) / 2 &&
							Math.abs(b - y) < (d + height) / 2,
					)
				const numbered = /^\d+$/.test(dot)
				const pinSize = numbered ? 23 : 12
				if (numbered) {
					if (!priority && !free(p.x, p.y, pinSize, pinSize)) continue
					node.classList.add('numbered')
				}
				const offset = dot ? w / 2 + (numbered ? 13 : 8) : 0
				// Allow a modest shift for area labels. City pins stay at their coordinates.
				const positions = dot
					? [
							[offset, 0],
							[-offset, 0],
						]
					: [[0, 0]]
				// Put the departure label on the side away from the destination.
				// Adjacent stops can otherwise hide each other at the initial zoom.
				if (route && node.classList.contains('origin')) {
					const end = route.path[route.path.length - 1]
					if (map.latLngToContainerPoint(coord(end.xy)).x >= p.x)
						positions.reverse()
				}
				if (!dot) {
					for (const d of [6, 12, 18])
						positions.push(
							[0, d],
							[0, -d],
							[d, 0],
							[-d, 0],
							[d, d],
							[-d, -d],
							[d, -d],
							[-d, d],
						)
				}
				const fit = positions.find(
					([dx, dy]) =>
						p.x + dx >= w / 2 &&
						p.x + dx <= size.x - w / 2 &&
						p.y + dy >= h / 2 &&
						p.y + dy <= size.y - h / 2 &&
						free(p.x + dx, p.y + dy, w, h),
				)
				if (!fit && !priority) {
					if (!dot || !free(p.x, p.y, pinSize, pinSize)) continue
					node.querySelectorAll('bdi').forEach((line) => line.remove())
				} else {
					const [dx, dy] = fit ?? [offset, 0]
					if (dot && dx < 0) node.classList.add('left')
					if (!dot) {
						node.style.left = dx + 'px'
						node.style.top = dy + 'px'
					}
					occupied.push([p.x + dx, p.y + dy, w, h])
				}
				if (dot) occupied.push([p.x, p.y, pinSize, pinSize])
				L.marker(coord(xy), {
					icon: L.divIcon({
						className: 'atlas-label atlas-id-' + e.id,
						html: node,
						iconSize: [0, 0],
					}),
					keyboard: false,
					alt: label(e, lang, i),
					zIndexOffset: priority ? 1500 : title ? 600 : 0,
					bubblingMouseEvents: false,
				})
					.on('click', () => select(e))
					.addTo(labels)
			}
		}
		if (route) {
			const { path, stops, visited } = route
			if (path.length > 1) {
				const points = path.map((e) => coord(e.xy))
				const opts = { pane: 'water', interactive: false }
				L.polyline(points, { ...opts, color: '#fff9e7', weight: 7 }).addTo(
					labels,
				)
				L.polyline(points, {
					...opts,
					color: '#9c391d',
					weight: 3,
					dashArray: '7 6',
				}).addTo(labels)
			}
			for (const e of [
				...new Set([path[0], path[path.length - 1], ...stops]),
			]) {
				const here = e === path[0],
					goal = e === path[path.length - 1]
				mark(
					e,
					e.xy,
					'waypoint ' + (here ? 'origin' : goal ? 'end' : ''),
					here ? '●' : goal ? '⚑' : visited.includes(e.id) ? '✓' : '•',
				)
			}
		}
		if (i === migration)
			L.polyline(
				[
					[31.77, 34.98],
					[33.249, 35.652],
				],
				{
					pane: 'water',
					dashArray: '6 6',
					color: '#643f83',
					interactive: false,
				},
			).addTo(labels)
		if (
			selected &&
			selected.kind !== 'Tribe' &&
			!route?.stops.includes(selected)
		)
			mark(
				selected,
				selected.xy,
				'chosen',
				selected.kind === 'Region' ? '' : '●',
			)
		const highlights = featured(i)
		const journey = stages[i][6]
		if (journey && highlights.length > 1) {
			const points = highlights.map((e) => coord(e.xy))
			const options = { pane: 'water', interactive: false }
			L.polyline(points, {
				...options,
				color: '#fff9e7',
				opacity: 0.9,
				weight: 6,
			}).addTo(labels)
			L.polyline(points, {
				...options,
				className: 'journey-line',
				color: '#9c391d',
				weight: 3,
				dashArray: '7 6',
			}).addTo(labels)
		}
		if (journey) highlights.reverse()
		for (const e of highlights)
			if (e !== selected && on(e.kind === 'City' ? 1 : 2))
				mark(
					e,
					e.xy,
					journey && e === highlights[0] ? 'featured arrival' : 'featured',
					journey ? String(highlights.length - highlights.indexOf(e)) : '●',
				)
		const context = sites.filter(
			(e) =>
				e !== selected &&
				!route?.stops.includes(e) &&
				!highlights.includes(e) &&
				!(journey && stations.some((stop) => stop.site === e)),
		)
		for (const e of context) {
			if (
				on(2) &&
				['egypt', 'assyria', 'nile', 'canaan'].includes(e.id) &&
				(e.id !== 'canaan' || z < 6.4)
			)
				mark(e, e.xy, e.kind === 'River' ? 'nature' : 'region', '')
			if (on(1) && e.name === 'Haran') mark(e, e.xy, 'city', '•')
		}
		if (on(2))
			for (const e of context) {
				if (
					e.kind === 'Region' &&
					!['egypt', 'assyria', 'canaan'].includes(e.id)
				)
					mark(e, e.xy, 'region', '')
				if (e.kind === 'River' && e.id !== 'nile' && (!e.sites || z >= 6))
					mark(e, e.xy, 'nature', e.sites ? '≈' : '')
			}
		for (const t of groups)
			if (visible(t, i, on(0), hidden) && t.xy[0]) {
				if (z < 6.4 && !active) continue
				const style = 'territory ' + (related(active, t.id) ? 'chosen' : '')
				if (visible(t, i, on(0), hidden, true)) mark(t, t.xy, style, '')
				if (t.id === 'manasseh') mark(t, [36.08, 32.82], style, '')
			}
		const special = (s: Entry) =>
			refuge.includes(s.name) && on(5)
				? '◆'
				: levi.includes(s.name) && on(4) && !hidden.includes('levi')
					? '✦'
					: (active && associated(active, s)) ||
						  (i === canaan + 4 && s.name === 'Shiloh') ||
						  (i === migration && s.name === 'Dan')
						? '●'
						: ''
		const cities = context.filter(
			(s) => s.kind === 'City' && s !== selected && s.name !== 'Haran',
		)
		for (const e of cities)
			if (special(e)) mark(e, e.xy, 'important', special(e))
		if (on(2))
			for (const e of context.filter(
				(s) =>
					['Geography', 'Mountain', 'Camp', 'Landmark', 'Spring'].includes(
						s.kind,
					) && s !== selected,
			)) {
				if (z < 6.4 || (e.kind === 'Mountain' && z < 8.2)) continue
				mark(e, e.xy, 'nature', e.kind === 'Mountain' ? '▲' : '')
			}
		if (on(1))
			cities.forEach((e, j) => {
				if (
					!special(e) &&
					(Object.hasOwn(cityNotes, e.name) ||
						(z >= 6 && e.note) ||
						(z >= 6.4 && j < 14) ||
						(z >= 9.2 && j < 45) ||
						z >= 10)
				)
					mark(
						e,
						e.xy,
						'city',
						on(6) && confidence(e) === 'Disputed' ? '?' : '•',
					)
			})
		placeLabels()
	}
	return { map, draw, focus, reset, frame, biblicalWorld }
}
