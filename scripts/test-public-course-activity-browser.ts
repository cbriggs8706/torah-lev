import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import PublicCourseActivityBrowser from '../components/courses/public-course-activity-browser'
import {
	buildPublicCourseActivityHref,
	PUBLIC_COURSE_ACTIVITY_DEFINITIONS,
} from '../lib/public-course-activities'

type BrowserProps = Parameters<typeof PublicCourseActivityBrowser>[0]

const lesson: BrowserProps['lessons'][number] = {
	publicCourseLessonId: 1,
	order: 1,
	lessonId: 1,
	title: 'Fixture',
	lessonNumber: '1',
	unitTitle: null,
	platformCourseId: 1,
	platformCourseTitle: 'Hebrew',
	lessonScriptId: null,
	lessonScriptPartBId: null,
	lessonScriptReviewId: null,
	activities: [
		{ id: 1, activityKey: 'lesson_script', order: 1, isEnabled: true, filterConfig: {} },
		{ id: 2, activityKey: 'quiz', order: 2, isEnabled: true, filterConfig: {} },
	],
}

const enrollment: NonNullable<BrowserProps['initialEnrollment']> = {
	id: 1,
	goalDays: 1,
	startDate: '2026-12-09',
	targetEndDate: '2026-12-09',
	lessons: [],
	activityProgress: [],
}

function render(props: Partial<BrowserProps> = {}) {
	return renderToStaticMarkup(createElement(PublicCourseActivityBrowser, {
		courseId: 1,
		isAuthenticated: true,
		lessons: [lesson],
		initialEnrollment: enrollment,
		...props,
	}))
}

const incompleteConfig = render()
assert.match(incompleteConfig, /href="\/he\/quiz\?/)
assert.match(incompleteConfig, /This activity is unavailable/)
assert.equal((incompleteConfig.match(/Start here/g) ?? []).length, 1)
assert.match(incompleteConfig, /href="\/he\/quiz\?[^"]+"[^>]*>.*Start here/)

const configuredLesson = { ...lesson, lessonScriptId: 42 }
const locked = render({ lessons: [configuredLesson] })
assert.match(locked, /href="\/he\/videos\/42\?/)
assert.doesNotMatch(locked, /href="\/he\/quiz\?/)

const unlocked = render({ lessons: [configuredLesson], completedLessonVideoIds: [42] })
assert.match(unlocked, /href="\/he\/quiz\?/)

const disabledIntro = render({
	lessons: [{
		...configuredLesson,
		activities: [{ ...lesson.activities[0], isEnabled: false }, lesson.activities[1]],
	}],
})
assert.doesNotMatch(disabledIntro, /href="\/he\/videos\/42\?/)
assert.match(disabledIntro, /href="\/he\/quiz\?/)

const revisiting = render({
	lessons: [configuredLesson],
	initialEnrollment: {
		...enrollment,
		activityProgress: [{
			publicCourseLessonId: 1,
			publicCourseLessonActivityId: 2,
			status: 'completed',
			scorePercent: 100,
			completedAt: '2026-12-09',
		}],
	},
})
assert.match(revisiting, /href="\/he\/quiz\?/)
console.log('Public-course activity browser regression checks passed (5 scenarios).')

const expectedPaths = {
	lesson_script: '/he/videos/42',
	lesson_script_part_b: '/he/videos/43',
	lesson_script_review: '/he/videos/44',
	lesson_video: '/he/videos/45',
	lesson_song: '/he/music/46',
	introduction: '/he/vocabulary',
	introduction_phrases: '/he/vocabulary',
	flashcards: '/he/flashcards',
	quiz: '/he/quiz',
	matchup: '/he/matchup',
	opposites: '/he/opposites',
	spelling: '/he/spelling',
	scramble: '/he/scramble',
} satisfies Record<BrowserProps['lessons'][number]['activities'][number]['activityKey'], string>

for (const { key } of PUBLIC_COURSE_ACTIVITY_DEFINITIONS) {
	const href = buildPublicCourseActivityHref({
		activityKey: key,
		courseId: 7,
		lessonNumber: '1',
		publicCourseId: 8,
		publicCourseLessonId: 9,
		publicCourseLessonActivityId: 10,
		enrollmentId: 11,
		lessonScriptId: 42,
		lessonScriptPartBId: 43,
		lessonScriptReviewId: 44,
		filterConfig: { videoId: 45, musicId: 46 },
	})
	assert.ok(href, `Expected a launch URL for ${key}`)
	const { pathname, searchParams } = new URL(href, 'https://torahlev.test')
	assert.equal(pathname, expectedPaths[key])
	const route = pathname.replace(/\/\d+$/, '/[id]')
	assert.ok(existsSync(new URL(`../app/(main)${route}/page.tsx`, import.meta.url)))
	assert.equal(searchParams.get('scheduled'), '1')
	assert.equal(searchParams.get('courseId'), '7')
	assert.equal(searchParams.get('lesson'), '1')
	assert.equal(searchParams.get('publicCourseId'), '8')
	assert.equal(searchParams.get('publicCourseLessonId'), '9')
	assert.equal(searchParams.get('publicCourseLessonActivityId'), '10')
	assert.equal(searchParams.get('enrollmentId'), '11')
	assert.equal(searchParams.get('publicCourseActivityKey'), key)
	assert.equal(searchParams.get('returnTo'), '/courses/public/8')
}
console.log('Scheduled launch link checks passed for all 13 configured activity types.')
