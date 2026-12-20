import { animals, recordings, lines } from './recordings'
import { getSession } from '@/lib/auth'
import { getUserProgress } from '@/db/queries'
import { getHebrewVocabByCourseId } from '@/lib/server/vocab'
import { lessons, roadWords } from './lessons'
import Village from './village'
import type { Word } from './game'

export const metadata = { title: 'Eretz · TorahLev' }
export default async function Eretz() {
	const id = (await getSession())?.user?.id
	let words: Word[] = []
	let startingLesson = 1
	if (id) {
		const progress = await getUserProgress()
		const course = progress?.activeCourseId
		const lesson = progress?.activeLessonNumber
		if (course === 6 && lesson) startingLesson = Number(lesson)
		if (course && [6, 11, 14].includes(course) && lesson) {
			const vocab = await getHebrewVocabByCourseId(course)
			words = vocab
				.filter(
					(v) => v.lessons.includes(lesson) && v.eng && (v.hebNiqqud || v.heb),
				)
				.map((v) => ({
					he: v.hebNiqqud || v.heb,
					en: v.eng,
					audio: v.hebAudio,
				}))
		}
	}
	return (
		<Village
			lessons={lessons}
			roadWords={roadWords}
			startingLesson={startingLesson}
			lines={lines}
			animals={animals}
			recordings={recordings}
			storageKey={'eretz:v1:' + (id || 'guest')}
			words={words}
		/>
	)
}
