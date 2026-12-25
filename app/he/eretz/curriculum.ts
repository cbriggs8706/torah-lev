import type { Place, Word } from './game'

export type Stop = Exclude<Place, 'Build'>
export type LessonSpec = {
	number: number
	title: string
	focus: string
	steps: { place: Stop; scene: string; choices: number[]; gloss: string[] }[]
}
export type Mission = { place: Stop; scene: string; options: Word[] }
export type Lesson = Omit<LessonSpec, 'steps'> & { steps: Mission[] }

export const gifts = {
	Home: 'wood',
	Market: 'wheat',
	Flock: 'wool',
	Field: 'wheat',
	Oven: 'bread',
	Well: 'water',
} as const
export const isAlphabet = (n: number) => [7, 10, 13, 16, 19].includes(n)

export type Journal = { lesson: number; progress: Record<number, number> }
export function readJournal(
	raw: unknown,
	lessons: Lesson[],
	start: number,
): Journal {
	const data = raw as Partial<Journal> | null
	const progress: Record<number, number> = {}
	for (const l of lessons) {
		const value = data?.progress?.[l.number]
		progress[l.number] =
			typeof value === 'number' &&
			Number.isInteger(value) &&
			value >= 0 &&
			value <= l.steps.length
				? value
				: 0
	}
	const chosen =
		lessons.find((l) => l.number === data?.lesson) ??
		lessons.find((l) => l.number === start) ??
		lessons[0]
	return { lesson: chosen.number, progress }
}
export function shuffled<T>(list: T[]) {
	const copy = [...list]
	for (let i = copy.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1))
		;[copy[i], copy[j]] = [copy[j], copy[i]]
	}
	return copy
}
