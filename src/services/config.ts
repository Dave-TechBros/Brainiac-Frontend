export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/v1'
export const WS_BASE_URL = import.meta.env.VITE_WS_BASE_URL || ''

export const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA !== 'false'
export const MOCK_LATENCY_MS = 90

export const SESSION_STORAGE_KEY = 'brainiac.session.v1'
export const MOCK_DB_STORAGE_KEY = 'brainiac.mock-db.v1'
