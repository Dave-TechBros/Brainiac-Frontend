export type Role = 'member' | 'admin'
export type Visibility = 'public' | 'connections'
export type ReactionType = 'like' | 'insightful' | 'celebrate'
export type DevelopmentStage = 'concept' | 'prototype' | 'mvp' | 'launched' | 'scaling'
export type CollaborationType = 'co-founder' | 'investor' | 'developer' | 'designer' | 'mentor' | 'strategic-partner' | 'distribution'
export type ConnectionStatus = 'pending' | 'accepted' | 'rejected' | 'blocked'
export type TargetType = 'post' | 'idea' | 'user'
export type ReportStatus = 'open' | 'reviewing' | 'resolved' | 'dismissed'

export interface Location {
  city: string
  state: string
  country: string
}

export interface Experience {
  id: string
  role: string
  organization: string
  period: string
  description?: string
}

export interface UserSettings {
  emailNotifications: boolean
  messageNotifications: boolean
  connectionNotifications: boolean
  ideaDigest: boolean
  profileVisibility: Visibility
  showEmail: boolean
  showConnections: boolean
  allowMessagesFrom: 'everyone' | 'connections'
  reducedMotion: boolean
  highContrast: boolean
  compactDensity: boolean
  fontSize: 'normal' | 'large'
  theme: 'light' | 'dark' | 'system'
}

export interface User {
  id: string
  email: string
  fullName: string
  headline: string
  bio: string
  location: Location
  avatarUrl: string | null
  coverUrl: string | null
  profession: string
  skills: string[]
  industries: string[]
  profileCompletion: number
  verified: boolean
  role: Role
  openToCollaboration: boolean
  connectionsCount: number
  followersCount: number
  followingCount: number
  experience: Experience[]
  education: string[]
  createdAt: string
  settings: UserSettings
}

export interface MediaAttachment {
  id: string
  url: string
  name: string
  type: 'image' | 'file'
}

export interface SponsoredMeta {
  campaignId: string
  sponsorName: string
  label: 'Sponsored'
}

export interface Post {
  id: string
  authorId: string
  content: string
  media: MediaAttachment[]
  topics: string[]
  visibility: Visibility
  reactions: Record<ReactionType, number>
  myReaction: ReactionType | null
  commentCount: number
  shareCount: number
  sponsored?: SponsoredMeta
  createdAt: string
  updatedAt: string
}

export interface Idea {
  id: string
  creatorId: string
  title: string
  description: string
  problem: string
  solution: string
  category: string
  industry: string
  targetAudience: string
  stage: DevelopmentStage
  requiredSkills: string[]
  collaborationTypes: CollaborationType[]
  location: Location | null
  remoteFriendly: boolean
  attachments: MediaAttachment[]
  visibility: Visibility
  fundingNeeded: { amount: number; currency: 'NGN' } | null
  status: 'open' | 'in_discussion' | 'closed'
  views: number
  saves: number
  sponsored?: SponsoredMeta
  createdAt: string
  updatedAt: string
}

export interface Comment {
  id: string
  targetType: 'post' | 'idea'
  targetId: string
  authorId: string
  content: string
  parentId: string | null
  likes: number
  createdAt: string
}

export interface Connection {
  id: string
  requesterId: string
  recipientId: string
  status: ConnectionStatus
  message?: string
  createdAt: string
  updatedAt: string
}

export interface Conversation {
  id: string
  participantIds: string[]
  subject?: string
  ideaId?: string
  lastMessage?: Message
  updatedAt: string
}

export interface Message {
  id: string
  conversationId: string
  senderId: string
  body: string
  attachments?: MediaAttachment[]
  createdAt: string
  readAt: string | null
}

export type NotificationType = 'connection_request' | 'connection_accepted' | 'comment' | 'reaction' | 'message' | 'idea_saved' | 'mention' | 'system'

export interface Notification {
  id: string
  userId: string
  type: NotificationType
  title: string
  body: string
  actorId?: string
  link?: string
  read: boolean
  createdAt: string
}

export interface SavedItem {
  id: string
  userId: string
  targetType: 'post' | 'idea'
  targetId: string
  createdAt: string
}

export interface Report {
  id: string
  reporterId: string
  targetType: TargetType
  targetId: string
  reason: string
  details: string
  status: ReportStatus
  createdAt: string
}

export interface SponsoredCampaign {
  id: string
  title: string
  sponsorName: string
  targetType: 'post' | 'idea'
  targetId: string
  budgetNaira: number
  status: 'active' | 'paused' | 'ended'
  startDate: string
  endDate: string
  impressions: number
  clicks: number
  createdAt: string
}

export interface Project {
  id: string
  ownerId: string
  title: string
  description: string
  ideaId?: string
  collaboratorIds: string[]
  status: 'planning' | 'active' | 'completed'
  createdAt: string
}

export interface Paginated<T> {
  items: T[]
  page: number
  pageSize: number
  total: number
  hasMore: boolean
}

export interface AuthSession {
  token: string
  user: User
}

export interface LoginPayload {
  email: string
  password: string
}

export interface SignupPayload {
  fullName: string
  email: string
  password: string
  headline: string
  city: string
  state: string
}

export interface PostInput {
  content: string
  topics?: string[]
  visibility?: Visibility
  media?: MediaAttachment[]
}

export interface IdeaInput {
  title: string
  description: string
  problem: string
  solution: string
  category: string
  industry: string
  targetAudience: string
  stage: DevelopmentStage
  requiredSkills: string[]
  collaborationTypes: CollaborationType[]
  location: Location | null
  remoteFriendly: boolean
  attachments?: MediaAttachment[]
  visibility: Visibility
  fundingNeeded: { amount: number; currency: 'NGN' } | null
}

export interface IdeaFilters {
  q?: string
  category?: string
  industry?: string
  location?: string
  stage?: DevelopmentStage
  collaborationType?: CollaborationType
  sort?: 'recommended' | 'recent' | 'most_saved' | 'most_viewed'
  page?: number
  pageSize?: number
}

export interface PostFilters {
  q?: string
  authorId?: string
  tab?: 'posts' | 'ideas'
  page?: number
  pageSize?: number
}

export interface MessageInput {
  conversationId?: string
  recipientId?: string
  ideaId?: string
  body: string
  attachments?: MediaAttachment[]
}

export interface ApiError {
  code: string
  message: string
  fieldErrors?: Record<string, string>
}
