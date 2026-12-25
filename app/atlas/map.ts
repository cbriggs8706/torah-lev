import L from 'leaflet'
type GeoJsonObject = Parameters<typeof L.geoJSON>[0]
import coast from './coast.json'
import borders from './borders.json'
import rivers from './rivers.json'
import { cityNotes } from './world'
import water from './water.json'
import {
	visible,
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
				[27.4, 29.7],
				[37.1, 44.5],
			],
			{ padding: [32, 40], animate: false },
		)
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
	) {
		const active =
			selected?.kind === 'Tribe' && selected.from <= i ? selected.id : ''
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
			node.style.fontSize = (title ? 24 + growth * 3 : 20 + growth * 2.5) + 'px'
			if (dot) {
				const pin = document.createElement('i')
				pin.innerText = dot
				node.append(pin)
			}
			for (const line of label(e, lang, i).split('\n')) {
				const b = document.createElement('bdi')
				b.textContent = line
				node.append(b)
			}
			sample.append(node)
			candidates.push({
				e,
				xy,
				p,
				node,
				dot,
				title,
				priority: style.includes('chosen'),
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
			const occupied: number[][] = []
			// Give selections and tribal names first choice, then fit cities around them.
			measured.sort((a, b) => Number(b.priority) - Number(a.priority))
			for (const { e, xy, p, node, dot, title, priority, w, h } of measured) {
				const free = (x: number, y: number, width: number, height: number) =>
					!occupied.some(
						([a, b, c, d]) =>
							Math.abs(a - x) < (c + width) / 2 &&
							Math.abs(b - y) < (d + height) / 2,
					)
				const offset = dot ? w / 2 + 8 : 0
				// Allow a modest shift for area labels. City pins stay at their coordinates.
				const positions = dot
					? [
							[offset, 0],
							[-offset, 0],
						]
					: [[0, 0]]
				if (title) {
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
					if (!dot || !free(p.x, p.y, 12, 12)) continue
					node.querySelectorAll('bdi').forEach((line) => line.remove())
				} else {
					const [dx, dy] = fit ?? [offset, 0]
					if (dot && dx < 0) node.classList.add('left')
					if (title) {
						node.style.left = dx + 'px'
						node.style.top = dy + 'px'
					}
					occupied.push([p.x + dx, p.y + dy, w, h])
				}
				if (dot) occupied.push([p.x, p.y, 12, 12])
				L.marker(coord(xy), {
					icon: L.divIcon({
						className: 'atlas-label',
						html: node,
						iconSize: [0, 0],
					}),
					keyboard: false,
					title: e.name,
					zIndexOffset: priority ? 1500 : title ? 600 : 0,
					bubblingMouseEvents: false,
				})
					.on('click', () => select(e))
					.addTo(labels)
			}
		}
		if (i === 8)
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
		if (selected && selected.kind !== 'Tribe')
			mark(
				selected,
				selected.xy,
				'chosen',
				selected.kind === 'Region' ? '' : '●',
			)
		for (const e of sites) {
			if (e === selected) continue
			if (on(2) && e.kind === 'Region' && (e.id !== 'canaan' || z < 6.4))
				mark(e, e.xy, 'region', '')
			if (on(1) && e.name === 'Haran') mark(e, e.xy, 'city', '•')
		}
		for (const e of sites)
			if (on(2) && e !== selected && e.kind === 'River')
				mark(e, e.xy, 'nature', '')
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
						  (i === 4 && s.name === 'Shiloh') ||
						  (i === 8 && s.name === 'Dan')
						? '●'
						: ''
		const cities = sites.filter(
			(s) => s.kind === 'City' && s !== selected && s.name !== 'Haran',
		)
		for (const e of cities)
			if (special(e)) mark(e, e.xy, 'important', special(e))
		if (on(2))
			for (const e of sites.filter(
				(s) => ['Geography', 'Mountain'].includes(s.kind) && s !== selected,
			)) {
				if (z < 6.4 || (e.kind === 'Mountain' && z < 8.2)) continue
				mark(e, e.xy, 'nature', e.kind === 'Mountain' ? '▲' : '')
			}
		if (on(1))
			cities.forEach((e, j) => {
				if (
					!special(e) &&
					(Object.hasOwn(cityNotes, e.name) ||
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
	return { map, draw, focus, reset, biblicalWorld }
}
