import { SESSION_STORAGE_KEY } from './config'
import { setHttpToken } from './http'
import type { AuthSession } from '@/types'

export function readSession(): AuthSession | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as AuthSession
    if (!parsed?.token || !parsed?.user?.id) return null
    return parsed
  } catch {
    return null
  }
}

export function writeSession(session: AuthSession | null): void {
  setHttpToken(session?.token ?? null)
  if (typeof window === 'undefined') return
  if (!session) {
    window.localStorage.removeItem(SESSION_STORAGE_KEY)
  } else {
    window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session))
  }
}

export function currentUserId(): string {
  const session = readSession()
  if (!session) throw new Error('Authentication required')
  return session.user.id
}

export function optionalCurrentUserId(): string | null {
  return readSession()?.user.id ?? null
}
