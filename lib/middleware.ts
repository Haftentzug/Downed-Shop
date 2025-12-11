import { getServerSession } from 'next-auth'
import { authOptions } from './auth'
import { NextResponse } from 'next/server'

export async function requireAuth() {
  const session = await getServerSession(authOptions)

  if (!session) {
    return { error: 'Unauthorized', status: 401 }
  }

  return { session }
}

export async function requireAdmin() {
  const session = await getServerSession(authOptions)

  if (!session) {
    return { error: 'Unauthorized', status: 401 }
  }

  if (!(session.user as any)?.isAdmin) {
    return { error: 'Forbidden', status: 403 }
  }

  return { session }
}
