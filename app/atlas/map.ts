import L from 'leaflet'
type GeoJsonObject = Parameters<typeof L.geoJSON>[0]
import coast from './coast.json'
import borders from './borders.json'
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
const bounds = L.latLngBounds([24, 26], [40, 45])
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
		minZoom: 6,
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
	const hydro = L.layerGroup([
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
	function focus(e: Entry) {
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
				map.unproject(map.project(coord(e.xy), 10).subtract(offset), 10),
				10,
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
		if (on(2)) hydro.addTo(map)
		else hydro.remove()
		labels.clearLayers()
		const size = map.getSize(),
			z = map.getZoom()
		const occupied: number[][] = []
		function mark(
			e: Entry,
			xy: number[],
			style: string,
			dot: string,
			force = false,
		) {
			const p = map.latLngToContainerPoint(coord(xy))
			if (p.x < 0 || p.y < 0 || p.x > size.x || p.y > size.y) return
			const lines = label(e, lang, i).split('\n')
			const title = style.includes('territory')
			const w = Math.max(...lines.map((s) => s.length)) * (title ? 10 : 8) + 10
			const h = lines.length * 21 + (title ? 3 : 0)
			const x = p.x + (dot ? w / 2 + 7 : 0),
				y = p.y
			const collide = occupied.some(
				([a, b, c, d]) =>
					Math.abs(a - x) < (c + w) / 2 && Math.abs(y - b) < (h + d) / 2,
			)
			if (collide && !force && !dot) return
			if (!collide || force) occupied.push([x, y, w, h])
			const node = document.createElement('span')
			node.className = 'place ' + style + (dot ? ' point' : '')
			if (dot) {
				const pin = document.createElement('i')
				pin.innerText = dot
				node.append(pin)
			}
			if (!collide || force)
				for (const line of lines) {
					const b = document.createElement('bdi')
					b.textContent = line
					node.append(b)
				}
			L.marker(coord(xy), {
				icon: L.divIcon({
					className: 'atlas-label',
					html: node,
					iconSize: [0, 0],
				}),
				keyboard: false,
				title: e.name,
				zIndexOffset: force ? 1500 : title ? 600 : 0,
				bubblingMouseEvents: false,
			})
				.on('click', () => select(e))
				.addTo(labels)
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
			mark(selected, selected.xy, 'chosen', '●', true)
		for (const t of groups)
			if (visible(t, i, on(0), hidden) && t.xy[0]) {
				const style = 'territory ' + (related(active, t.id) ? 'chosen' : '')
				if (visible(t, i, on(0), hidden, true))
					mark(t, t.xy, style, '', z >= 7.4)
				if (t.id === 'manasseh') mark(t, [36.08, 32.82], style, '', true)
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
		const cities = sites.filter((s) => s.kind === 'City' && s !== selected)
		for (const e of cities)
			if (special(e)) mark(e, e.xy, 'important', special(e))
		if (on(2))
			for (const e of sites.filter(
				(s) => s.kind !== 'City' && s !== selected,
			)) {
				if (e.kind === 'Mountain' && z < 8.2) continue
				mark(e, e.xy, 'nature', e.kind === 'Mountain' ? '▲' : '')
			}
		if (on(1))
			cities.forEach((e, j) => {
				if (!special(e) && (j < 14 || (z >= 8.6 && j < 45) || z >= 9.4))
					mark(
						e,
						e.xy,
						'city',
						on(6) && confidence(e) === 'Disputed' ? '?' : '•',
					)
			})
	}
	return { map, draw, focus, reset }
}
