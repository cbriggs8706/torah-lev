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

const translations: Record<number, string> = {
	1912: 'Where is the big donkey?',
	3266: 'The donkey is under the tree.',
	1889: 'Where is the big cow?',
	3265: 'The cow is under the tree.',
	1916: 'Where is the little house?',
	3270: 'The house is on the mountain.',
	3376: 'There is no water in the jar.',
	3387: 'I have a small jar.',
	3381: 'There is water in the jar.',
}
export const lines = Object.fromEntries(
	Object.entries(translations).map(([id, en]) => {
		const entry = awb.find((v) => v.id === Number(id))
		if (!entry?.hebAudio) throw Error('Missing dialogue ' + id)
		return [id, { he: entry.hebNiqqud, en, audio: entry.hebAudio }]
	}),
)
