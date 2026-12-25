import { locals, glosses } from './locals'
import { roadIds } from './roads'
import { south } from './south'
import { hills } from './hills'
import { ford, fordText } from './ford'
import vocab from '@/lib/data/vocab/awbVocab.json'
import { early } from './early'
import { later } from './later'
import { isAlphabet, type Lesson } from './curriculum'

const entries = new Map(vocab.map((w) => [w.id, w]))
export const specs = [...early, ...later, ...south, ...hills, ...ford]
export const lessons: Lesson[] = specs.map(
	({ number, title, focus, steps }) => ({
		number,
		title,
		focus,
		steps: steps.map(({ place, scene, choices, gloss }) => ({
			place,
			scene,
			options: choices.map((id, index) => {
				const entry = entries.get(id)
				if (!entry) throw Error('Missing Aleph with Beth entry ' + id)
				const he = isAlphabet(number)
					? entry.eng
					: id === 495
						? 'אֶת־'
						: fordText[id] || entry.hebNiqqud
				return {
					he: he.normalize('NFKC').trim().replace(/\s+/g, ' '),
					en: gloss[index],
					audio: entry.hebAudio || undefined,
				}
			}),
		})),
	}),
)
export const roadWords = Object.fromEntries(
	[
		...new Set([
			...roadIds,
			...Object.values(locals).flatMap((people) =>
				people.flatMap((person) => person.turns.flat()),
			),
		]),
	].map((id) => {
		const w = entries.get(id)!
		return [
			id,
			{
				he: w.hebNiqqud.normalize('NFKC').trim(),
				lesson: Math.min(...w.lessons.map(Number).filter(Number.isFinite)),
				en: glosses[id] || w.eng,
				audio:
					id === 21
						? '/awb/awb1/peace hello shalom.mp3'
						: id === 824
							? '/awb/awb55/he crossed over avar.mp3'
							: w.hebAudio,
			},
		]
	}),
)
