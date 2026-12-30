function readEnvUrl(value: unknown, fallback = ''): string {
  const raw = String(value ?? '').trim()
  const cleaned = raw.replace(/^[A-Z0-9_]+\s*=\s*/i, '').trim()
  return cleaned || fallback
}

export const API_BASE_URL = readEnvUrl(import.meta.env.VITE_API_BASE_URL, '/api/v1')
export const WS_BASE_URL = readEnvUrl(import.meta.env.VITE_WS_BASE_URL, '')

export const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA !== 'false'
export const MOCK_LATENCY_MS = 90

export const SESSION_STORAGE_KEY = 'brainiac.session.v1'
export const MOCK_DB_STORAGE_KEY = 'brainiac.mock-db.v1'
