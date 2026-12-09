export type ConjugationFormMetadata = {
	status?: 'attested' | 'reconstructed' | 'unavailable'
	note?: string
	alternatives?: string[]
}

export type FutureConjugationTable = {
	strongs: number
	base?: string
	tense: string
	rows: FutureConjugationRow[]
}

export type FutureConjugationRow = ConjugationFormMetadata & {
	person:
		| '1sc' // first-person singular common
		| '1pc' // first-person plural common
		| '2ms' // second-person masculine singular
		| '2fs' // second-person feminine singular
		| '2mp' // second-person masculine plural
		| '2fp' // second-person feminine plural
		| '3ms' // third-person masculine singular
		| '3fs' // third-person feminine singular
		| '3mp' // third-person masculine plural
		| '3fp' // third-person feminine plural
	hebrew: HebrewChar[]
	translit: TransliterationPart[]
	english: EnglishPart[]
}

export type ImperativeConjugationTable = {
	strongs: number
	base?: string
	tense: 'Imperative'
	rows: ImperativeConjugationRow[]
}

export type ImperativeConjugationRow = ConjugationFormMetadata & {
	number: 's' | 'p' // singular / plural
	gender: 'm' | 'f' // masculine / feminine
	hebrew: HebrewChar[]
	translit: TransliterationPart[]
	english: EnglishPart[]
}

export type InfinitiveConjugationTable = {
	strongs: number
	base?: string
	tense: 'Infinitive'
	rows: InfinitiveConjugationRow[]
}

export type InfinitiveConjugationRow = ConjugationFormMetadata & {
	person: 'inf'
	hebrew: HebrewChar[]
	translit: TransliterationPart[]
	english: EnglishPart[]
}

export type PastConjugationTable = {
	strongs: number
	base?: string
	tense: 'Past (Qatal)'
	rows: PastConjugationRow[]
}

export type PastConjugationRow = ConjugationFormMetadata & {
	person:
		| '1sc' // first-person singular
		| '1pc' // first-person plural
		| '2ms' // second-person masculine singular
		| '2fs' // second-person feminine singular
		| '2mp' // second-person masculine plural
		| '2fp' // second-person feminine plural
		| '3ms' // third-person masculine singular
		| '3fs' // third-person feminine singular
		| '3mp' // third-person masculine plural
		| '3fp' // third-person feminine plural
	hebrew: HebrewChar[]
	translit: TransliterationPart[]
	english: EnglishPart[]
}

export type PresentConjugationTable = {
	strongs: number
	base?: string
	tense: 'Present (Participle)'
	rows: PresentConjugationRow[]
}

export type PresentConjugationRow = ConjugationFormMetadata & {
	number: 's' | 'p' // singular / plural
	gender: 'm' | 'f' // masculine / feminine
	hebrew: HebrewChar[]
	translit: TransliterationPart[]
	english: EnglishPart[]
}

export type VayyiqtolConjugationTable = {
	strongs: number
	base?: string
	tense: 'Vayyiqtol (Biblical Narrative)'
	rows: VayyiqtolConjugationRow[]
}

export type VayyiqtolConjugationRow = ConjugationFormMetadata & {
	person: '3ms' | '3fs' | '3mp' | '3fp'
	hebrew: HebrewChar[]
	translit: TransliterationPart[]
	english: EnglishPart[]
}

export type HebrewChar = {
	char: string
	class: string
}

export type TransliterationPart = {
	text: string
	class: string
}

export type EnglishPart = {
	text: string
	class: string
}
