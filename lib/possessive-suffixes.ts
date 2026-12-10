import type { HebrewVocab } from '@/lib/vocab'

export const possessiveSlots = {
	'1cs': { example: '־ִי', label: 'My' },
	'2ms': { example: '־ְךָ', label: 'Your (masculine singular)' },
	'2fs': { example: '־ֵךְ', label: 'Your (feminine singular)' },
	'3ms': { example: '־וֹ', label: 'His' },
	'3fs': { example: '־ָהּ', label: 'Her' },
	'1cp': { example: '־ֵנוּ', label: 'Our' },
	'2mp': { example: '־ְכֶם', label: 'Your (masculine plural)' },
	'2fp': { example: '־ְכֶן', label: 'Your (feminine plural)' },
	'3mp': { example: '־ָם', label: 'Their (masculine plural)' },
	'3fp': { example: '־ָן', label: 'Their (feminine plural)' },
} as const

export type PossessiveSlot = keyof typeof possessiveSlots
export type SuffixMode = 'singular' | 'plural' | 'both'
export type PossessiveWord = { id: number; hebrew: string; unpointed: string; lessons: string[]; gloss: string; slot: PossessiveSlot; mastered: boolean }

type Entry = Pick<HebrewVocab, 'id' | 'heb' | 'hebNiqqud' | 'eng' | 'lessons' |
	'partOfSpeech' | 'genderPerson' | 'suffixPerson' | 'suffixNumber' | 'suffixGender'>

const normalize = (value?: string) => value?.trim().toLowerCase() ?? ''
const lessonKey = (value: string) => value.trim().replace(/^"([^"]+)"$/, '$1').trim()
const nounLabel = /^(?:(?:prep\.|direct object)\s*\+\s*)?noun(?:\s*\((?:possessive|construct\s*\+\s*suffix)\)|(?:\s+(?:\(?(?:pl\.|dual)\)?))?\s*\+\s*suffix)?$/i
const isSlot = (value: string): value is PossessiveSlot => Object.hasOwn(possessiveSlots, value)

function slotFromGloss(gloss: string): PossessiveSlot | undefined {
	const text = normalize(gloss)
	if (/^my\b/.test(text)) return '1cs'
	if (/^our\b/.test(text)) return '1cp'
	if (/^his\b/.test(text)) return '3ms'
	if (/^her\b/.test(text)) return '3fs'
	const person = /^your\b/.test(text) ? '2' : /^their\b/.test(text) ? '3' : ''
	const qualifier = /\((masc(?:uline)?|fem(?:inine)?)\.?\s+(sing(?:ular)?|pl(?:ural)?)\.?\)/.exec(text)
	if (person && qualifier) {
		const slot = person + qualifier[1][0] + (qualifier[2].startsWith('pl') ? 'p' : 's')
		if (isSlot(slot)) return slot
	}
}

function annotatedSlot(entry: Entry) {
	const person = normalize(entry.suffixPerson)
	const number = normalize(entry.suffixNumber)
	const gender = normalize(entry.suffixGender)
	if (!person && !number && !gender) return null
	const personKey = /^(1|2|3)(?:st|nd|rd)?(?: person)?$/.exec(person)?.[1]
	const numberKey = /^(?:s|sg\.?|sing\.?|singular)$/.test(number) ? 's'
		: /^(?:p|pl\.?|plural)$/.test(number) ? 'p' : ''
	const genderKey = personKey === '1' ? 'c'
		: /^(?:m|masc\.?|masculine)$/.test(gender) ? 'm'
		: /^(?:f|fem\.?|feminine)$/.test(gender) ? 'f' : ''
	const slot = (personKey ?? '') + genderKey + numberKey
	return isSlot(slot) ? slot : undefined
}

export function getPossessiveWordPool(
	vocabulary: readonly Entry[],
	completedLessons: ReadonlySet<string>,
	masteredIds: ReadonlySet<number>,
): PossessiveWord[] {
	const lessons = new Set([...completedLessons].map(lessonKey).filter(Boolean))
	const pool = new Map<string, PossessiveWord>()
	const slotsBySpelling = new Map<string, PossessiveSlot>()
	const conflicts = new Set<string>()
	for (const entry of vocabulary) {
		if (entry.id == null || !entry.partOfSpeech?.length || !entry.partOfSpeech.every((label) =>
			nounLabel.test(label.trim())
		)) continue

		const structured = annotatedSlot(entry)
		const legacy = normalize(entry.genderPerson)
		const legacySlot = isSlot(legacy) ? legacy : undefined
		const glossSlot = slotFromGloss(entry.eng)
		const markedPossessive = entry.partOfSpeech.some((label) => /possessive|suffix/i.test(label))
		if (!markedPossessive && !structured) continue
		const slot = structured ?? legacySlot ?? glossSlot
		const hebrew = entry.hebNiqqud.trim() || entry.heb.trim()
		if (!slot || !hebrew) continue
		const spelling = hebrew.normalize('NFKC')
		if (structured === undefined || (legacySlot && legacySlot !== slot) || (glossSlot && glossSlot !== slot)) {
			conflicts.add(spelling)
			continue
		}
		const previousSlot = slotsBySpelling.get(spelling)
		if (previousSlot && previousSlot !== slot) conflicts.add(spelling)
		slotsBySpelling.set(spelling, slot)
		const eligible = entry.lessons.map(lessonKey).filter((lesson) => lessons.has(lesson))
		if (!eligible.length) continue
		const mastered = masteredIds.has(entry.id)
		const previous = pool.get(spelling)
		const combinedLessons = [...new Set([...(previous?.lessons ?? []), ...eligible])]
		if (!previous || (mastered && !previous.mastered)) {
			pool.set(spelling, {
				id: entry.id, hebrew, gloss: entry.eng.trim(), slot, mastered, lessons: combinedLessons,
				unpointed: (entry.heb.trim() || hebrew).normalize('NFKD').replace(/\p{M}/gu, '').normalize('NFC'),
			})
		} else {
			previous.lessons = combinedLessons
		}
	}
	return [...pool].flatMap(([spelling, word]) => conflicts.has(spelling) ? [] : [word])
}

export function createPossessiveRound(pool: readonly PossessiveWord[], mode: SuffixMode, random = Math.random) {
	const words = pool.filter(({ slot }) => mode === 'both' || slot.endsWith(mode === 'singular' ? 's' : 'p'))
		.map((word) => ({ word, order: random() }))
		.sort((a, b) => a.order - b.order)
	const ordered = words.map(({ word }) => word).sort((a, b) => Number(b.mastered) - Number(a.mastered))
	const slots = new Set<PossessiveSlot>()
	const varied = ordered.filter(({ slot }) => {
		if (slots.has(slot)) return false
		slots.add(slot)
		return true
	})
	const selected = new Set(varied)
	for (const word of ordered) {
		if (selected.size === 10) break
		selected.add(word)
	}
	return words.map(({ word }) => word).filter((word) => selected.has(word))
}
