// Keep the full course files on the server. Send only the farm and village entries.
import awb from '@/lib/data/vocab/awbVocab.json'
import hs from '@/lib/data/vocab/hsVocab.json'

function lessonAnimal(id: number, care: string) {
	const entry = awb.find((v) => v.id === id && v.lessons.includes('1'))
	if (!entry?.hebAudio || !entry.images[0])
		throw new Error('Missing Lesson 1 animal ' + id)
	return {
		he: entry.hebNiqqud,
		en: entry.eng,
		image: entry.images[0],
		audio: entry.hebAudio,
		care,
	}
}
export const animals = [
	lessonAnimal(15, 'Remove the saddlebags'),
	lessonAnimal(16, 'Comb the fleece'),
	lessonAnimal(17, 'Brush the mane'),
	lessonAnimal(18, 'Bring fresh leaves'),
	lessonAnimal(19, 'Fill the hay rack'),
	lessonAnimal(20, 'Fill the water trough'),
]
export const recordings: Record<string, string> = {
	...Object.fromEntries(
		awb
			.filter((v) => [45, 107, 196, 380].includes(v.id))
			.map((v) => [v.heb, v.hebAudio]),
	),
	חטה: hs.find((v) => v.id === 241)?.hebAudio || '',
	כבש: animals[1].audio,
}
