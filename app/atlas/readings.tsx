import { useEffect, useState } from 'react'
import type { Entry } from './model'

const books: Record<string, string> = {
	Gen: 'Genesis',
	Exod: 'Exodus',
	Lev: 'Leviticus',
	Num: 'Numbers',
	Deut: 'Deuteronomy',
	Josh: 'Joshua',
	Judg: 'Judges',
	Ruth: 'Ruth',
	'1Sam': 'I Samuel',
	'2Sam': 'II Samuel',
	'1Kgs': 'I Kings',
	'2Kgs': 'II Kings',
	'1Chr': 'I Chronicles',
	'2Chr': 'II Chronicles',
	Ezra: 'Ezra',
	Neh: 'Nehemiah',
	Esth: 'Esther',
	Job: 'Job',
	Ps: 'Psalms',
	Prov: 'Proverbs',
	Eccl: 'Ecclesiastes',
	Song: 'Song of Songs',
	Isa: 'Isaiah',
	Jer: 'Jeremiah',
	Lam: 'Lamentations',
	Ezek: 'Ezekiel',
	Dan: 'Daniel',
	Hos: 'Hosea',
	Joel: 'Joel',
	Amos: 'Amos',
	Obad: 'Obadiah',
	Jonah: 'Jonah',
	Mic: 'Micah',
	Nah: 'Nahum',
	Hab: 'Habakkuk',
	Zeph: 'Zephaniah',
	Hag: 'Haggai',
	Zech: 'Zechariah',
	Mal: 'Malachi',
}
type Verse = [string, string]

export default function Readings({
	entry,
	skip = [],
}: {
	entry: Entry
	skip?: number[]
}) {
	const slug = (entry.kind === 'Tribe' ? 'tribe-' : '') + entry.id
	if (slug === 'coastal-plain' || slug === 'yarmouk')
		return (
			<p>
				This later geographic label has no direct mention under this name in
				Tanakh.
			</p>
		)
	return <Reader key={slug} slug={slug} skip={skip} />
}

function Reader({ slug, skip }: { slug: string; skip: number[] }) {
	const [data, setData] = useState<Verse[]>()
	const [failed, fail] = useState(false)
	const [attempt, retry] = useState(0)
	const [index, move] = useState(0)
	useEffect(() => {
		const controller = new AbortController()
		fetch('/atlas/pesukim/' + slug + '.json', { signal: controller.signal })
			.then((response) => {
				if (!response.ok) throw Error()
				return response.json()
			})
			.then(setData)
			.catch(() => {
				if (!controller.signal.aborted) fail(true)
			})
		return () => controller.abort()
	}, [slug, attempt])
	if (failed)
		return (
			<button
				onClick={() => {
					fail(false)
					retry(attempt + 1)
				}}
			>
				Retry loading pesukim
			</button>
		)
	if (!data) return <small role="status">Loading pesukim…</small>
	const rows = skip.length
		? data.filter(([ref]) => !skip.some((v) => ref === 'Num.33.' + v))
		: data
	if (!rows.length) return null
	const [ref, he] = rows[index]
	const [book, chapter, verse] = ref.split('.')
	const starts = new Map<string, number>()
	rows.forEach(([key], i) => {
		const b = key.split('.')[0]
		if (!starts.has(b)) starts.set(b, i)
	})
	return (
		<section className="pesukim readings" aria-label="Tanakh passages">
			<strong>
				{slug.startsWith('tribe-')
					? 'Tribal allotment'
					: skip.length
						? 'More pesukim'
						: 'Pesukim'}
			</strong>
			{starts.size > 1 && (
				<select
					aria-label="Jump to book"
					value={starts.get(book)}
					onChange={(event) => move(Number(event.target.value))}
				>
					{Array.from(starts, ([key, i]) => (
						<option key={key} value={i}>
							{books[key]}
						</option>
					))}
				</select>
			)}
			{rows.length > 1 && (
				<div className="verse-nav">
					<button
						title="Previous pasuk"
						disabled={!index}
						onClick={() => move(index - 1)}
					>
						←
					</button>
					<select
						aria-label="Jump to pasuk"
						value={index}
						onChange={(event) => move(Number(event.target.value))}
					>
						{rows.map(([key], i) => (
							<option value={i} key={key}>
								{i + 1} / {rows.length} · {key.split('.').slice(1).join(':')}
							</option>
						))}
					</select>
					<button
						title="Next pasuk"
						disabled={index === rows.length - 1}
						onClick={() => move(index + 1)}
					>
						→
					</button>
				</div>
			)}
			<div aria-live="polite">
				<a
					target="_blank"
					rel="noreferrer"
					href={
						'https://www.sefaria.org/' +
						books[book].replaceAll(' ', '_') +
						'.' +
						chapter +
						'.' +
						verse
					}
				>
					{books[book]} {chapter}:{verse}
				</a>
				<p dir="rtl" lang="he">
					{he}
				</p>
			</div>
			<small>Westminster Leningrad Codex · Open Scriptures</small>
		</section>
	)
}
