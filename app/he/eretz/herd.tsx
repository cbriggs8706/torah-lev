'use client'

import { useState } from 'react'
import { ArrowLeft, Volume2 } from 'lucide-react'
import { Livestock } from './livestock'
import type { Word } from './game'
import './herd.css'

type Form = 'one' | 'many' | 'big' | 'small'
type Species = { kind: string; feminine: boolean } & Record<Form, Word>

// Aleph with Beth, lessons 1–2. Each row uses the four vocabulary IDs
// listed above it, in singular, plural, big and small order.
const species: Species[] = [
	// 15, 32, 2206, 2218
	{
		kind: 'donkey',
		feminine: false,
		one: {
			he: 'חֲמוֹר',
			en: 'one donkey',
			audio: '/awb/awb1/donkey ass khamor.mp3',
		},
		many: {
			he: 'חֲמוֹרִים',
			en: 'donkeys',
			audio: '/awb/awb2/donkeys khamorim.mp3',
		},
		big: {
			he: 'חֲמוֹרִים גְּדֹלִים',
			en: 'big donkeys',
			audio: '/awb/awb2/big donkeys hamorim gedolim.mp3',
		},
		small: {
			he: 'חֲמוֹרִים קְטַנִּים',
			en: 'small donkeys',
			audio: '/awb/awb2/small donkeys hamorim qetanim.mp3',
		},
	},
	// 16, 36, 2203, 2214
	{
		kind: 'sheep',
		feminine: false,
		one: {
			he: 'כֶּבֶשׂ',
			en: 'one sheep',
			audio: '/awb/awb1/sheep lamb keves.mp3',
		},
		many: { he: 'כְּבָשִׂים', en: 'two sheep', audio: '/awb/awb2/sheep kevasim.mp3' },
		big: {
			he: 'כְּבָשִׂים גְּדֹלִים',
			en: 'big sheep',
			audio: '/awb/awb2/big sheep kevasim gedolim.mp3',
		},
		small: { he: 'כְּבָשִׂים קְטַנִּים', en: 'small sheep' },
	},
	// 17, 34, 2204, 2216
	{
		kind: 'horse',
		feminine: false,
		one: { he: 'סוּס', en: 'one horse', audio: '/awb/awb1/horse sus.mp3' },
		many: { he: 'סוּסִים', en: 'horses', audio: '/awb/awb2/horses susim.mp3' },
		big: {
			he: 'סוּסִים גְּדֹלִים',
			en: 'big horses',
			audio: '/awb/awb2/big horses susim gedolim.mp3',
		},
		small: {
			he: 'סוּסִים קְטַנִּים',
			en: 'small horses',
			audio: '/awb/awb2/small horses susim qetanim.mp3',
		},
	},
	// 18, 33, 2208, 2220
	{
		kind: 'goat',
		feminine: true,
		one: { he: 'עֵז', en: 'one goat', audio: '/awb/awb1/goat ez.mp3' },
		many: { he: 'עִזִּים', en: 'goats', audio: '/awb/awb2/goats ayzim.mp3' },
		big: {
			he: 'עִזִּים גְּדֹלוֹת',
			en: 'big goats',
			audio: "/awb/awb2/big goats 'izim gedolot.mp3",
		},
		small: {
			he: 'עִזִּים קְטַנּוֹת',
			en: 'small goats',
			audio: "/awb/awb2/small goats 'izim qetanot.mp3",
		},
	},
	// 19, 30, 2205, 2217
	{
		kind: 'bull',
		feminine: false,
		one: { he: 'פַּר', en: 'one bull', audio: '/awb/awb1/bull par.mp3' },
		many: { he: 'פָּרִים', en: 'bulls', audio: '/awb/awb2/bulls parim.mp3' },
		big: { he: 'פָּרִים גְּדֹלִים', en: 'big bulls' },
		small: { he: 'פָּרִים קְטַנִּים', en: 'small bulls' },
	},
	// 20, 31, 2209, 2221
	{
		kind: 'cow',
		feminine: true,
		one: { he: 'פָּרָה', en: 'one cow', audio: '/awb/awb1/cow parah.mp3' },
		many: { he: 'פָּרוֹת', en: 'cows', audio: '/awb/awb2/cows parot.mp3' },
		big: { he: 'פָּרוֹת גְּדֹלוֹת', en: 'big cows' },
		small: { he: 'פָּרוֹת קְטַנּוֹת', en: 'small cows' },
	},
	// 24, 29, 2207, 2219
	{
		kind: 'camel',
		feminine: false,
		one: { he: 'גָּמָל', en: 'one camel', audio: '/awb/awb2/camel gamal.mp3' },
		many: { he: 'גְּמַלִּים', en: 'camels', audio: '/awb/awb2/camels gamalim.mp3' },
		big: { he: 'גְּמַלִּים גְּדֹלִים', en: 'big camels' },
		small: {
			he: 'גְּמַלִּים קְטַנִּים',
			en: 'small camels',
			audio: '/awb/awb2/small camels gemalim qetanim.mp3',
		},
	},
]
function shuffle<T>(items: T[]) {
	const result = items.slice()
	for (let i = result.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1))
		;[result[i], result[j]] = [result[j], result[i]]
	}
	return result
}

function rounds() {
	const stages: [Form, Form][] = [
		['one', 'many'],
		['big', 'small'],
	]
	return stages.flatMap((forms) => {
		const ordered = shuffle(species)
		const offset = Math.random() < 0.5 ? 0 : 1
		return ordered.map((animal, i) => {
			const other = ordered[(i + 1) % ordered.length]
			const target = animal[forms[(i + offset) % 2]]
			const options = shuffle(
				[animal, other].flatMap((a) =>
					forms.map((form) => ({ animal: a, form, word: a[form] })),
				),
			)
			return { animal, target, options, sizes: forms[0] === 'big' }
		})
	})
}

function Camel() {
	return (
		<svg className="livestock" viewBox="0 0 160 122" aria-hidden="true">
			<ellipse cx="70" cy="112" rx="58" ry="6" fill="#452505" opacity=".24" />
			<g
				stroke="#724020"
				strokeWidth="1.7"
				strokeLinejoin="round"
				fill="#ce8440"
			>
				<path
					fill="#99532c"
					d="M38 55L55 56 45 82 49 108 54 112H41L36 81ZM87 54H99L94 80 100 107 105 112H93Z"
				/>
				<path d="M22 47Q40 44 53 25Q66 6 77 27L93 45Q110 47 108 64Q102 83 66 73L46 68 34 82 35 108 40 114H27L24 80 29 66Q19 63 22 47Z" />
				<path d="M93 55Q86 69 91 79L85 110H97L93 106 99 80 105 64" />
				<path d="M27 47Q15 45 13 75" fill="none" strokeWidth="5" />
				<path
					fill="#efb460"
					stroke="none"
					d="M28 49Q43 48 57 25Q65 15 74 26L88 44Q69 36 56 46Z"
				/>
				<g className="graze" style={{ transformOrigin: '101px 59px' }}>
					<path d="M98 45Q111 51 116 39L123 14Q116 0 130 11Q143 10 152 24L149 30 134 28Q134 76 99 70" />
					<circle cx="134" cy="18" r="2.5" fill="#28170c" />
					<path d="M142 25L151 27" fill="none" />
				</g>
			</g>
		</svg>
	)
}

export function Herd({
	play,
	sound,
	issue,
	close,
}: {
	play: (w: Word) => void
	sound: boolean
	issue: string
	close: () => void
}) {
	const [deck, deal] = useState(rounds)
	const [index, setIndex] = useState(0)
	const [picked, pick] = useState<Word>()
	const [hint, help] = useState(false)
	const round = deck[index]
	function go(next: number) {
		setIndex(next)
		pick(undefined)
		help(false)
	}
	if (!round)
		return (
			<section className="herd">
				<article>
					<small>
						Lesson 2 · {deck.length}/{deck.length}
					</small>
					<h2>The herds are home</h2>
					<p>You matched seven kinds of animals by number and size.</p>
					<button
						className="primary"
						onClick={() => {
							deal(rounds())
							go(0)
						}}
					>
						Practice again
					</button>
					<button onClick={close}>Back to pasture</button>
				</article>
			</section>
		)
	const { target, animal, options, sizes } = round
	const correct = picked === target
	return (
		<section className="herd">
			<nav>
				<button onClick={close}>
					<ArrowLeft />
					Back to pasture
				</button>
				<span>
					Lesson 2 · {index + 1}/{deck.length}
				</span>
			</nav>
			<article>
				<h2>{sizes ? 'Big or small?' : 'One or many?'}</h2>
				<p>Tap the matching group.</p>
				<b lang="he" dir="rtl">
					{target.he}
				</b>
				<div className="tools">
					{sound && target.audio && (
						<button onClick={() => play(target)}>
							<Volume2 />
							Listen
						</button>
					)}
					{sound && !target.audio && <span>Reading practice</span>}
					{!correct && <button onClick={() => help(true)}>Show hint</button>}
				</div>
				{sound && issue && target.audio && <small>{issue}</small>}
				{hint && !correct && <p>Find {target.en}.</p>}
				<div className="herd-options">
					{options.map(({ animal: a, form, word }) => (
						<button
							key={word.en}
							aria-label={word.en}
							disabled={correct}
							aria-pressed={picked === word}
							data-form={form}
							data-result={
								picked === word ? (correct ? 'right' : 'retry') : undefined
							}
							onClick={() => pick(word)}
						>
							{Array.from({ length: form === 'one' ? 1 : 2 }, (_, i) => (
								<span key={i}>
									{a.kind === 'camel' ? (
										<Camel />
									) : (
										<Livestock kind={a.kind} shorn={false} />
									)}
								</span>
							))}
						</button>
					))}
				</div>
				<div role="status">
					{picked &&
						(correct ? (
							<>
								<p>
									Yes! {target.en} ·{' '}
									{animal.feminine ? 'feminine' : 'masculine'}
								</p>
								{sizes && animal.kind === 'goat' && (
									<p>
										Goats take a feminine adjective even with the plural ending{' '}
										<b dir="rtl" lang="he">
											־ִים
										</b>
										.
									</p>
								)}
							</>
						) : (
							<p>
								That’s{' '}
								<b lang="he" dir="rtl">
									{picked.he}
								</b>{' '}
								· {picked.en}. Try again.
							</p>
						))}
				</div>
				{correct && (
					<button className="primary" onClick={() => go(index + 1)}>
						{index === deck.length - 1 ? 'Finish' : 'Next herd'}
					</button>
				)}
			</article>
		</section>
	)
}
