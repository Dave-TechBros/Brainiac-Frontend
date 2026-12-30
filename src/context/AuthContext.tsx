import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { authService } from '@/services'
import { readSession, writeSession } from '@/services/session'
import type { AuthSession, LoginPayload, SignupPayload, User } from '@/types'

interface AuthContextValue {
  user: User | null
  isAuthenticated: boolean
  isAdmin: boolean
  loading: boolean
  login: (payload: LoginPayload) => Promise<User>
  signup: (payload: SignupPayload) => Promise<User>
  logout: () => Promise<void>
  setUser: (user: User) => void
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(() => readSession())
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const stored = readSession()
    if (stored) {
      writeSession(stored)
      authService.me().then((user) => {
        setSession((prev) => prev ? { ...prev, user } : null)
      }).catch(() => {
        writeSession(null)
        setSession(null)
      })
    }
  }, [])

  const login = useCallback(async (payload: LoginPayload) => {
    setLoading(true)
    try {
      const next = await authService.login(payload)
      writeSession(next)
      setSession(next)
      return next.user
    } finally {
      setLoading(false)
    }
  }, [])

  const signup = useCallback(async (payload: SignupPayload) => {
    setLoading(true)
    try {
      const next = await authService.signup(payload)
      writeSession(next)
      setSession(next)
      return next.user
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(async () => {
    await authService.logout()
    writeSession(null)
    setSession(null)
  }, [])

  const setUser = useCallback((user: User) => {
    setSession((prev) => prev ? { ...prev, user } : { token: 'mock-token', user })
  }, [])

  const refreshUser = useCallback(async () => {
    const user = await authService.me()
    setSession((prev) => prev ? { ...prev, user } : null)
  }, [])

  return (
    <AuthContext.Provider value={{
      user: session?.user ?? null,
      isAuthenticated: Boolean(session?.user),
      isAdmin: session?.user?.role === 'admin',
      loading,
      login, signup, logout, setUser, refreshUser,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
