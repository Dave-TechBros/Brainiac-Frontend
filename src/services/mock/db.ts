import { MOCK_DB_STORAGE_KEY } from '../config'
import {
  seedCampaigns, seedComments, seedConnections, seedConversations, seedIdeas,
  seedMessages, seedNotifications, seedPosts, seedProjects, seedReports,
  seedSaved, seedUsers,
} from './seed'
import type {
  Comment, Connection, Conversation, Idea, Message, Notification, Post, Project,
  Report, SavedItem, SponsoredCampaign, User,
} from '@/types'

export interface MockDatabase {
  users: User[]
  posts: Post[]
  ideas: Idea[]
  comments: Comment[]
  connections: Connection[]
  conversations: Conversation[]
  messages: Message[]
  notifications: Notification[]
  saved: SavedItem[]
  reports: Report[]
  campaigns: SponsoredCampaign[]
  projects: Project[]
}

export function createSeedDatabase(): MockDatabase {
  return structuredClone({
    users: seedUsers,
    posts: seedPosts,
    ideas: seedIdeas,
    comments: seedComments,
    connections: seedConnections,
    conversations: seedConversations,
    messages: seedMessages,
    notifications: seedNotifications,
    saved: seedSaved,
    reports: seedReports,
    campaigns: seedCampaigns,
    projects: seedProjects,
  })
}

let db: MockDatabase | null = null

export function getDb(): MockDatabase {
  if (db) return db
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(MOCK_DB_STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as MockDatabase
        if (Array.isArray(parsed.users) && Array.isArray(parsed.posts)) {
          db = parsed
          return db
        }
      }
    } catch {
      // fall through to fresh seed
    }
  }
  db = createSeedDatabase()
  saveDb()
  return db
}

export function saveDb(): void {
  if (!db || typeof window === 'undefined') return
  try {
    window.localStorage.setItem(MOCK_DB_STORAGE_KEY, JSON.stringify(db))
  } catch {
    // storage unavailable; in-memory state still works
  }
}

export function resetDb(): void {
  db = createSeedDatabase()
  saveDb()
}

export function nextId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}${Date.now().toString(36).slice(-3)}`
}

export function delay(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 60))
}

export function requireUser(userId: string): User {
  const user = getDb().users.find((u) => u.id === userId)
  if (!user) throw new Error('User not found')
  return user
}
