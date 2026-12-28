import { API_BASE_URL } from './config'
import type { ApiError } from '@/types'

let authToken: string | null = null

export function setHttpToken(token: string | null) {
  authToken = token
}

export function getHttpToken(): string | null {
  return authToken
}

export class ServiceError extends Error implements ApiError {
  code: string
  status: number
  fieldErrors?: Record<string, string>

  constructor(message: string, code = 'UNKNOWN_ERROR', status = 400, fieldErrors?: Record<string, string>) {
    super(message)
    this.name = 'ServiceError'
    this.code = code
    this.status = status
    this.fieldErrors = fieldErrors
  }
}

export async function http<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers)
  if (!headers.has('Content-Type') && init.body) headers.set('Content-Type', 'application/json')
  if (authToken) headers.set('Authorization', `Bearer ${authToken}`)

  let response: Response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, { ...init, headers })
  } catch {
    throw new ServiceError('Unable to reach the server. Check your connection and try again.', 'NETWORK_ERROR', 0)
  }

  const text = await response.text()
  let body: unknown = null
  if (text) {
    try {
      body = JSON.parse(text)
    } catch {
      body = null
    }
  }

  if (!response.ok) {
    const parsed = (body ?? {}) as Partial<ApiError>
    throw new ServiceError(parsed.message || `Request failed (${response.status})`, parsed.code || 'HTTP_ERROR', response.status, parsed.fieldErrors)
  }
  return body as T
}

export function toQuery(params: object): string {
  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(params as Record<string, unknown>)) {
    if (value === undefined || value === null || value === '') continue
    if (Array.isArray(value)) {
      for (const item of value) search.append(key, String(item))
    } else {
      search.set(key, String(value))
    }
  }
  const qs = search.toString()
  return qs ? `?${qs}` : ''
}
