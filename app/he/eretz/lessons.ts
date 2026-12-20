import vocab from '@/lib/data/vocab/awbVocab.json'
import { early } from './early'
import { later } from './later'
import { isAlphabet, type Lesson } from './curriculum'

const entries = new Map(vocab.map((w) => [w.id, w]))
export const lessons: Lesson[] = [...early, ...later].map(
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
				const he = isAlphabet(number) ? entry.eng : entry.hebNiqqud
				return {
					he: he.normalize('NFKC').trim(),
					en: gloss[index],
					audio: entry.hebAudio || undefined,
				}
			}),
		})),
	}),
)
