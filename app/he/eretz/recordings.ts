// Keep the full course files on the server. Send only the farm and village entries.
import awb from '@/lib/data/vocab/awbVocab.json'
import hs from '@/lib/data/vocab/hsVocab.json'

function lessonAnimal(id: number, kind: string) {
	const entry = awb.find((v) => v.id === id && v.lessons.includes('1'))
	if (!entry?.hebAudio) throw new Error('Missing Lesson 1 animal ' + id)
	return {
		he: entry.hebNiqqud,
		en: entry.eng,
		kind,
		audio: entry.hebAudio,
	}
}
export const animals = [
	lessonAnimal(15, 'donkey'),
	lessonAnimal(16, 'sheep'),
	lessonAnimal(17, 'horse'),
	lessonAnimal(18, 'goat'),
	lessonAnimal(19, 'bull'),
	lessonAnimal(20, 'cow'),
]
export const recordings: Record<string, string> = {
	...Object.fromEntries(
		awb
			.filter((v) => [45, 107, 196, 380, 696, 697].includes(v.id))
			.map((v) => [v.heb, v.hebAudio]),
	),
	חטה: hs.find((v) => v.id === 241)?.hebAudio || '',
	כבש: animals[1].audio,
}
