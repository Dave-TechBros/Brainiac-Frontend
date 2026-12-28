import '@testing-library/jest-dom/vitest'
import { afterEach, beforeEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'
import { getDb, resetDb } from '@/services/mock/db'
import { writeSession } from '@/services/session'

beforeEach(() => {
  window.localStorage.clear()
  resetDb()
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => undefined,
    removeListener: () => undefined,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    dispatchEvent: () => false,
  }),
})

export function signInAs(userId = 'u-ada') {
  const user = getDb().users.find((u) => u.id === userId)!
  writeSession({ token: `mock-token:${user.id}`, user })
  return user
}
