import assert from 'node:assert/strict'

import { getPracticeMessages } from '../lib/hebrew-practice-translations'
import { buildSidebarSections } from '../lib/sidebar-data'
import { getSidebarLabel } from '../lib/sidebar-translations'

const routes = ['/he/genders', '/he/possessive-suffixes']

for (const locale of ['en', 'es', 'he', 'el'] as const) {
	for (const activeCourseId of [6, 11, 14]) {
		const items = buildSidebarSections({ activeCourseId, locale, isSignedIn: true }).flatMap((section) => section.items)
		assert.equal(items.find(({ href }) => href === routes[0])?.label, getSidebarLabel(locale, 'nav.genders'))
		assert.equal(items.find(({ href }) => href === routes[1])?.label, getSidebarLabel(locale, 'nav.possessiveSuffixes'))
	}
	for (const context of [{ activeCourseId: 6, isSignedIn: false }, { activeCourseId: 12, isSignedIn: true }]) {
		const items = buildSidebarSections({ ...context, locale }).flatMap((section) => section.items)
		assert.ok(items.every(({ href }) => !routes.includes(href)))
	}
	assert.deepEqual(Object.keys(getPracticeMessages(locale)), Object.keys(getPracticeMessages('en')))
	assert.ok(Object.values(getPracticeMessages(locale)).every((value) => value.trim()))
}
console.log('Hebrew practice navigation and translation coverage passed for all four locales.')
