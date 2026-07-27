import { NextResponse } from 'next/server'
import { eq } from 'drizzle-orm'

import db from '@/db/drizzle'
import { users } from '@/db/schema'
import { IMPERSONATION_COOKIE } from '@/lib/auth'
import { isAdmin } from '@/lib/admin'

const cookieOptions = {
	httpOnly: true,
	sameSite: 'lax' as const,
	path: '/',
	maxAge: 60 * 60 * 4,
}

export async function GET() {
	if (!(await isAdmin())) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
	}

	return NextResponse.json({ ok: true })
}

export async function POST(request: Request) {
	if (!(await isAdmin())) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
	}

	const body = await request.json().catch(() => ({}))
	const userId = typeof body?.userId === 'string' ? body.userId.trim() : ''

	if (!userId) {
		return NextResponse.json({ error: 'Missing userId.' }, { status: 400 })
	}

	const targetUser = await db.query.users.findFirst({
		where: eq(users.id, userId),
		columns: {
			id: true,
			username: true,
			email: true,
		},
	})

	if (!targetUser) {
		return NextResponse.json({ error: 'User not found.' }, { status: 404 })
	}

	const response = NextResponse.json({
		impersonating: targetUser,
	})
	response.cookies.set(IMPERSONATION_COOKIE, targetUser.id, cookieOptions)
	return response
}

export async function DELETE() {
	if (!(await isAdmin())) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
	}

	const response = NextResponse.json({ impersonating: null })
	response.cookies.set(IMPERSONATION_COOKIE, '', {
		...cookieOptions,
		maxAge: 0,
	})
	return response
}
