import assert from 'node:assert/strict'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

async function main() {
	const sourceArg = process.argv.indexOf('--source-root')
	const sourceRoot = sourceArg < 0 ? process.cwd() : path.resolve(process.argv[sourceArg + 1])
	const { buildSidebarSections } = await import(pathToFileURL(path.join(sourceRoot, 'lib/sidebar-data.ts')).href)
	const english = buildSidebarSections({ activeCourseId: 12 })
	const englishItems = english.flatMap((section: { items: { key: string; icon?: unknown }[] }) => section.items)
	assert.ok(englishItems.find((item: { key: string; icon?: unknown }) => item.key === 'learn')?.icon)
	assert.ok(englishItems.find((item: { key: string; icon?: unknown }) => item.key === 'flashcards')?.icon)
	for (const activeCourseId of [null, 2, 6, 11, 12, 14]) {
		for (const locale of ['en', 'es', 'he', 'el']) {
			const sections = buildSidebarSections({ activeCourseId, locale, isHebrewFriend: false })
			const items = sections.flatMap((section: { items: { label: string; href: string }[] }) => section.items)
			const eretz = items.filter((item: { href: string }) => item.href === '/he/eretz')
			const hebrewCourse = [6, 11, 14].includes(activeCourseId ?? -1)
			assert.equal(eretz.length, hebrewCourse ? 1 : 0)
			if (hebrewCourse) {
				const intro = items.findIndex((item: { href: string }) => item.href === '/he/videos')
				assert.ok(intro >= 0)
				assert.equal(items[intro + 1], eretz[0])
				assert.equal(eretz[0].label, locale === 'he' ? 'אֶרֶץ' : 'Eretz')
				if (locale === 'he') assert.equal(items[intro].label, 'מָבוֹא')
				if (locale === 'en') assert.equal(items[intro].label, 'Introduction')
			}
			assert.equal(new Set(sections.map((section: { key: string }) => section.key)).size, sections.length)
			assert.ok(sections.every((section: { items: { label: string; href: string }[] }) => section.items.every(item => item.label && item.href.startsWith('/'))))
		}
	}
	for (const isHebrewFriend of [false, true]) {
		const items = buildSidebarSections({ activeCourseId: 6, isHebrewFriend }).flatMap((section: { items: { key: string }[] }) => section.items)
		assert.equal(items.some((item: { key: string }) => item.key === 'prayer'), isHebrewFriend)
	}
	console.log('Sidebar regression passed: English icons, 24 course/locale contexts, and Hebrew friend gate.')
}

main().catch(error => {
	console.error(error)
	process.exitCode = 1
})
