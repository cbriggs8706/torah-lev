import type { PublicCourseActivityKey } from '@/lib/public-course-activities'

export type PublicCourseActivityProgressPayload = {
	enrollmentId: number
	publicCourseLessonId: number
	publicCourseLessonActivityId?: number
	activityKey: PublicCourseActivityKey
	scorePercent?: number
	points?: number
	hearts?: number
	metadata?: Record<string, unknown>
}

export async function markPublicCourseActivityComplete(
	payload: PublicCourseActivityProgressPayload
) {
	const publicCourseLessonActivityId =
		payload.publicCourseLessonActivityId ??
		(typeof window === 'undefined'
			? undefined
			: Number(new URLSearchParams(window.location.search).get('publicCourseLessonActivityId')) || undefined)

	const response = await fetch('/api/public-course-activity-progress', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			...payload,
			...(publicCourseLessonActivityId ? { publicCourseLessonActivityId } : {}),
		}),
	})

	const data = await response.json().catch(() => ({}))

	if (!response.ok) {
		throw new Error(
			typeof data?.error === 'string'
				? data.error
				: 'Failed to save public course activity progress.'
		)
	}

	return data as {
		progress: unknown
		awardedPoints?: number
		hearts?: number
	}
}
