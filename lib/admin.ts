import { eq, or } from 'drizzle-orm'
import db from '@/db/drizzle'
import { users } from '@/db/schema'
import { getSession } from '@/lib/auth'
import { hasRole } from '@/lib/roles'

export const isAdmin = async () => {
	const session = await getSession()
	const userId = session?.user?.id

	if (!userId) {
		return false
	}

	const email = session?.user?.email
	const userRecords = await db.query.users.findMany({
		where: email
			? or(eq(users.id, userId), eq(users.email, email))
			: eq(users.id, userId),
		columns: {
			roles: true,
		},
	})

	return userRecords.some((userRecord) => hasRole(userRecord.roles, 'admin'))
}
