import type {
  AuthSession, Comment, Connection, Conversation, Idea, IdeaFilters, IdeaInput,
  LoginPayload, Message, MessageInput, Notification, Paginated, Post, PostFilters,
  PostInput, Project, Report, ReportStatus, SavedItem, SignupPayload, SponsoredCampaign,
  TargetType, User, UserSettings, Visibility,
} from '@/types'

export interface AuthService {
  login(payload: LoginPayload): Promise<AuthSession>
  signup(payload: SignupPayload): Promise<AuthSession>
  logout(): Promise<void>
  me(): Promise<User>
  requestPasswordReset(email: string): Promise<{ message: string }>
}

export interface UserService {
  getById(id: string): Promise<User>
  list(): Promise<User[]>
  search(q: string): Promise<User[]>
  suggested(limit?: number): Promise<User[]>
  updateProfile(id: string, patch: Partial<Pick<User, 'fullName' | 'headline' | 'bio' | 'location' | 'profession' | 'skills' | 'industries' | 'openToCollaboration' | 'experience' | 'education' | 'avatarUrl' | 'coverUrl'>>): Promise<User>
  updateSettings(id: string, patch: Partial<UserSettings>): Promise<UserSettings>
}

export interface PostService {
  list(filters?: PostFilters): Promise<Paginated<Post>>
  getById(id: string): Promise<Post>
  create(input: PostInput): Promise<Post>
  update(id: string, patch: Partial<PostInput>): Promise<Post>
  delete(id: string): Promise<void>
  react(id: string, reaction: 'like' | 'insightful' | 'celebrate' | null): Promise<Post>
  share(id: string): Promise<Post>
}

export interface IdeaService {
  list(filters?: IdeaFilters): Promise<Paginated<Idea>>
  getById(id: string): Promise<Idea>
  recommended(limit?: number): Promise<Idea[]>
  create(input: IdeaInput): Promise<Idea>
  update(id: string, patch: Partial<IdeaInput>): Promise<Idea>
  delete(id: string): Promise<void>
  incrementView(id: string): Promise<void>
  setStatus(id: string, status: Idea['status']): Promise<Idea>
}

export interface CommentService {
  list(targetType: 'post' | 'idea', targetId: string): Promise<Comment[]>
  create(targetType: 'post' | 'idea', targetId: string, content: string, parentId?: string | null): Promise<Comment>
  delete(id: string): Promise<void>
  like(id: string): Promise<Comment>
}

export interface ConnectionService {
  list(status?: Connection['status']): Promise<Connection[]>
  send(recipientId: string, message?: string): Promise<Connection>
  accept(id: string): Promise<Connection>
  reject(id: string): Promise<Connection>
  remove(id: string): Promise<void>
  block(userId: string): Promise<void>
  unblock(userId: string): Promise<void>
  statusWith(userId: string): Promise<Connection['status'] | null>
}

export interface MessageService {
  listConversations(): Promise<Conversation[]>
  getConversation(id: string): Promise<{ conversation: Conversation; messages: Message[] }>
  startConversation(recipientId: string, ideaId?: string, body?: string): Promise<Conversation>
  send(input: MessageInput): Promise<Message>
  markRead(conversationId: string): Promise<void>
}

export interface NotificationService {
  list(): Promise<Notification[]>
  markRead(id: string): Promise<void>
  markAllRead(): Promise<void>
}

export interface SavedService {
  list(): Promise<SavedItem[]>
  save(targetType: 'post' | 'idea', targetId: string): Promise<SavedItem>
  unsave(targetType: 'post' | 'idea', targetId: string): Promise<void>
  isSaved(targetType: 'post' | 'idea', targetId: string): Promise<boolean>
}

export interface ReportService {
  create(targetType: TargetType, targetId: string, reason: string, details: string): Promise<Report>
  list(): Promise<Report[]>
  updateStatus(id: string, status: ReportStatus): Promise<Report>
}

export interface SponsoredService {
  list(): Promise<SponsoredCampaign[]>
  create(input: Omit<SponsoredCampaign, 'id' | 'createdAt' | 'impressions' | 'clicks'>): Promise<SponsoredCampaign>
  updateStatus(id: string, status: SponsoredCampaign['status']): Promise<SponsoredCampaign>
}

export interface ProjectService {
  list(): Promise<Project[]>
  create(input: Pick<Project, 'title' | 'description' | 'ideaId' | 'collaboratorIds' | 'status'>): Promise<Project>
  update(id: string, patch: Partial<Pick<Project, 'title' | 'description' | 'collaboratorIds' | 'status'>>): Promise<Project>
  delete(id: string): Promise<void>
}

export interface SearchResult {
  users: User[]
  posts: Post[]
  ideas: Idea[]
  topics: string[]
}

export interface SearchService {
  global(q: string): Promise<SearchResult>
}

export type { Visibility }
