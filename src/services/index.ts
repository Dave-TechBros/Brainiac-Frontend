import { USE_MOCK_DATA } from './config'
import { http, toQuery } from './http'
import {
  mockAuthService, mockCommentService, mockConnectionService, mockIdeaService,
  mockMessageService, mockNotificationService, mockPostService, mockProjectService,
  mockReportService, mockSavedService, mockSearchService, mockSponsoredService,
  mockUserService,
} from './mock/services'
import type {
  AuthService, CommentService, ConnectionService, IdeaService, MessageService,
  NotificationService, PostService, ProjectService, ReportService, SavedService,
  SearchService, SponsoredService, UserService,
} from './interfaces'
import type {
  AuthSession, Comment, Connection, Conversation, Idea, IdeaFilters, IdeaInput,
  LoginPayload, Message, MessageInput, Notification, Paginated, Post, PostFilters,
  PostInput, Project, Report, ReportStatus, SavedItem, SignupPayload,
  SponsoredCampaign, TargetType, User, UserSettings,
} from '@/types'

const apiAuthService: AuthService = {
  login: (payload: LoginPayload) => http<AuthSession>('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  signup: (payload: SignupPayload) => http<AuthSession>('/auth/signup', { method: 'POST', body: JSON.stringify(payload) }),
  logout: () => http<void>('/auth/logout', { method: 'POST' }),
  me: () => http<User>('/auth/me'),
  requestPasswordReset: (email: string) => http<{ message: string }>('/auth/password-reset', { method: 'POST', body: JSON.stringify({ email }) }),
}

const apiUserService: UserService = {
  getById: (id) => http<User>(`/users/${id}`),
  list: () => http<User[]>('/users'),
  search: (q) => http<User[]>(`/users${toQuery({ q })}`),
  suggested: (limit = 4) => http<User[]>(`/users/suggested${toQuery({ limit })}`),
  updateProfile: (id, patch) => http<User>(`/users/${id}`, { method: 'PATCH', body: JSON.stringify(patch) }),
  updateSettings: (id, patch) => http<UserSettings>(`/users/${id}/settings`, { method: 'PATCH', body: JSON.stringify(patch) }),
}

const apiPostService: PostService = {
  list: (filters?: PostFilters) => http<Paginated<Post>>(`/posts${toQuery(filters ?? {})}`),
  getById: (id) => http<Post>(`/posts/${id}`),
  create: (input: PostInput) => http<Post>('/posts', { method: 'POST', body: JSON.stringify(input) }),
  update: (id, patch: Partial<PostInput>) => http<Post>(`/posts/${id}`, { method: 'PATCH', body: JSON.stringify(patch) }),
  delete: (id) => http<void>(`/posts/${id}`, { method: 'DELETE' }),
  react: (id, reaction) => http<Post>(`/posts/${id}/reactions`, { method: 'PUT', body: JSON.stringify({ reaction }) }),
  share: (id) => http<Post>(`/posts/${id}/share`, { method: 'POST' }),
}

const apiIdeaService: IdeaService = {
  list: (filters?: IdeaFilters) => http<Paginated<Idea>>(`/ideas${toQuery(filters ?? {})}`),
  getById: (id) => http<Idea>(`/ideas/${id}`),
  recommended: (limit = 3) => http<Idea[]>(`/ideas/recommended${toQuery({ limit })}`),
  create: (input: IdeaInput) => http<Idea>('/ideas', { method: 'POST', body: JSON.stringify(input) }),
  update: (id, patch: Partial<IdeaInput>) => http<Idea>(`/ideas/${id}`, { method: 'PATCH', body: JSON.stringify(patch) }),
  delete: (id) => http<void>(`/ideas/${id}`, { method: 'DELETE' }),
  incrementView: (id) => http<void>(`/ideas/${id}/view`, { method: 'POST' }),
  setStatus: (id, status) => http<Idea>(`/ideas/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
}

const apiCommentService: CommentService = {
  list: (targetType, targetId) => http<Comment[]>(`/${targetType}s/${targetId}/comments`),
  create: (targetType, targetId, content, parentId) => http<Comment>(`/${targetType}s/${targetId}/comments`, { method: 'POST', body: JSON.stringify({ content, parentId: parentId ?? null }) }),
  delete: (id) => http<void>(`/comments/${id}`, { method: 'DELETE' }),
  like: (id) => http<Comment>(`/comments/${id}/like`, { method: 'POST' }),
}

const apiConnectionService: ConnectionService = {
  list: (status) => http<Connection[]>(`/connections${toQuery({ status })}`),
  send: (recipientId, message) => http<Connection>('/connections', { method: 'POST', body: JSON.stringify({ recipientId, message }) }),
  accept: (id) => http<Connection>(`/connections/${id}/accept`, { method: 'POST' }),
  reject: (id) => http<Connection>(`/connections/${id}/reject`, { method: 'POST' }),
  remove: (id) => http<void>(`/connections/${id}`, { method: 'DELETE' }),
  block: (userId) => http<void>(`/users/${userId}/block`, { method: 'POST' }),
  unblock: (userId) => http<void>(`/users/${userId}/unblock`, { method: 'POST' }),
  statusWith: (userId) => http<Connection['status'] | null>(`/connections/status/${userId}`),
}

const apiMessageService: MessageService = {
  listConversations: () => http<Conversation[]>('/conversations'),
  getConversation: (id) => http<{ conversation: Conversation; messages: Message[] }>(`/conversations/${id}`),
  startConversation: (recipientId, ideaId, body) => http<Conversation>('/conversations', { method: 'POST', body: JSON.stringify({ recipientId, ideaId, body }) }),
  send: (input: MessageInput) => input.conversationId
    ? http<Message>(`/conversations/${input.conversationId}/messages`, { method: 'POST', body: JSON.stringify(input) })
    : http<Message>('/messages', { method: 'POST', body: JSON.stringify(input) }),
  markRead: (conversationId) => http<void>(`/conversations/${conversationId}/read`, { method: 'POST' }),
}

const apiNotificationService: NotificationService = {
  list: () => http<Notification[]>('/notifications'),
  markRead: (id) => http<void>(`/notifications/${id}/read`, { method: 'POST' }),
  markAllRead: () => http<void>('/notifications/read-all', { method: 'POST' }),
}

const apiSavedService: SavedService = {
  list: () => http<SavedItem[]>('/saved'),
  save: (targetType, targetId) => http<SavedItem>('/saved', { method: 'POST', body: JSON.stringify({ targetType, targetId }) }),
  unsave: (targetType, targetId) => http<void>(`/saved/${targetType}/${targetId}`, { method: 'DELETE' }),
  isSaved: (targetType, targetId) => http<boolean>(`/saved/check${toQuery({ targetType, targetId })}`),
}

const apiReportService: ReportService = {
  create: (targetType: TargetType, targetId: string, reason: string, details: string) => http<Report>('/reports', { method: 'POST', body: JSON.stringify({ targetType, targetId, reason, details }) }),
  list: () => http<Report[]>('/admin/reports'),
  updateStatus: (id: string, status: ReportStatus) => http<Report>(`/admin/reports/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }),
}

const apiSponsoredService: SponsoredService = {
  list: () => http<SponsoredCampaign[]>('/admin/sponsored'),
  create: (input) => http<SponsoredCampaign>('/admin/sponsored', { method: 'POST', body: JSON.stringify(input) }),
  updateStatus: (id, status) => http<SponsoredCampaign>(`/admin/sponsored/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }),
}

const apiProjectService: ProjectService = {
  list: () => http<Project[]>('/projects'),
  create: (input) => http<Project>('/projects', { method: 'POST', body: JSON.stringify(input) }),
  update: (id, patch) => http<Project>(`/projects/${id}`, { method: 'PATCH', body: JSON.stringify(patch) }),
  delete: (id) => http<void>(`/projects/${id}`, { method: 'DELETE' }),
}

const apiSearchService: SearchService = {
  global: (q) => http<{ users: User[]; posts: Post[]; ideas: Idea[]; topics: string[] }>(`/search${toQuery({ q })}`),
}

export const authService = USE_MOCK_DATA ? mockAuthService : apiAuthService
export const userService = USE_MOCK_DATA ? mockUserService : apiUserService
export const postService = USE_MOCK_DATA ? mockPostService : apiPostService
export const ideaService = USE_MOCK_DATA ? mockIdeaService : apiIdeaService
export const commentService = USE_MOCK_DATA ? mockCommentService : apiCommentService
export const connectionService = USE_MOCK_DATA ? mockConnectionService : apiConnectionService
export const messageService = USE_MOCK_DATA ? mockMessageService : apiMessageService
export const notificationService = USE_MOCK_DATA ? mockNotificationService : apiNotificationService
export const savedService = USE_MOCK_DATA ? mockSavedService : apiSavedService
export const reportService = USE_MOCK_DATA ? mockReportService : apiReportService
export const sponsoredService = USE_MOCK_DATA ? mockSponsoredService : apiSponsoredService
export const projectService = USE_MOCK_DATA ? mockProjectService : apiProjectService
export const searchService = USE_MOCK_DATA ? mockSearchService : apiSearchService
