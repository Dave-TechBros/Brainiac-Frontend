import { delay, getDb, nextId, saveDb } from './db'
import { currentUserId, optionalCurrentUserId } from '../session'
import { TRENDING_TOPICS } from '@/data/nigeria'
import type {
  AuthSession, Comment, Connection, Conversation, Idea, IdeaFilters, IdeaInput,
  LoginPayload, Message, MessageInput, Notification, NotificationType, Paginated,
  Post, PostFilters, PostInput, Project, Report, ReportStatus, SavedItem,
  SignupPayload, SponsoredCampaign, TargetType, User, UserSettings,
} from '@/types'
import type {
  AuthService, CommentService, ConnectionService, IdeaService, MessageService,
  NotificationService, PostService, ProjectService, ReportService, SavedService,
  SearchResult, SearchService, SponsoredService, UserService,
} from '../interfaces'

function paginate<T>(items: T[], page = 1, pageSize = 10): Paginated<T> {
  const safePage = Math.max(1, page)
  const safeSize = Math.max(1, Math.min(50, pageSize))
  const start = (safePage - 1) * safeSize
  const slice = items.slice(start, start + safeSize)
  return { items: slice, page: safePage, pageSize: safeSize, total: items.length, hasMore: start + slice.length < items.length }
}

function pushNotification(userId: string, type: NotificationType, title: string, body: string, actorId?: string, link?: string) {
  const db = getDb()
  db.notifications.unshift({
    id: nextId('n'), userId, type, title, body, actorId, link,
    read: false, createdAt: new Date().toISOString(),
  })
}

function getIdeaCreatorMatch(idea: Idea, user: User | null): number {
  if (!user) return idea.saves
  const overlap = idea.requiredSkills.filter((s) => user.skills.includes(s)).length
  const industryMatch = user.industries.includes(idea.industry) ? 5 : 0
  return idea.saves + idea.views / 40 + overlap * 8 + industryMatch
}

export const mockAuthService: AuthService = {
  async login(payload: LoginPayload): Promise<AuthSession> {
    await delay()
    const email = payload.email.trim().toLowerCase()
    if (!email || payload.password.length < 6) throw new Error('Enter a valid email and a password of at least 6 characters.')
    const db = getDb()
    const user = db.users.find((u) => u.email.toLowerCase() === email)
    if (!user) throw new Error('No account found for that email address.')
    return { token: `mock-token:${user.id}`, user: structuredClone(user) }
  },
  async signup(payload: SignupPayload): Promise<AuthSession> {
    await delay()
    const db = getDb()
    const email = payload.email.trim().toLowerCase()
    if (db.users.some((u) => u.email.toLowerCase() === email)) throw new Error('An account with this email already exists.')
    const user: User = {
      id: nextId('u'),
      email,
      fullName: payload.fullName.trim(),
      headline: payload.headline.trim() || 'New member on Brainiac',
      bio: '',
      location: { city: payload.city.trim() || 'Lagos', state: payload.state || 'Lagos', country: 'Nigeria' },
      avatarUrl: null,
      coverUrl: null,
      profession: '',
      skills: [],
      industries: [],
      profileCompletion: 35,
      verified: false,
      role: 'member',
      openToCollaboration: true,
      connectionsCount: 0,
      followersCount: 0,
      followingCount: 0,
      experience: [],
      education: [],
      createdAt: new Date().toISOString(),
      settings: {
        emailNotifications: true, messageNotifications: true, connectionNotifications: true,
        ideaDigest: true, profileVisibility: 'public', showEmail: false, showConnections: true,
        allowMessagesFrom: 'everyone', reducedMotion: false, highContrast: false,
        compactDensity: false, fontSize: 'normal', theme: 'system',
      },
    }
    db.users.unshift(user)
    saveDb()
    pushNotification(user.id, 'system', 'Welcome to Brainiac', 'Complete your profile, share an insight or publish your first idea.', undefined, '/profile/edit')
    saveDb()
    return { token: `mock-token:${user.id}`, user: structuredClone(user) }
  },
  async logout(): Promise<void> { await delay() },
  async me(): Promise<User> {
    await delay()
    const db = getDb()
    const user = db.users.find((u) => u.id === currentUserId())
    if (!user) throw new Error('Session expired. Please sign in again.')
    return structuredClone(user)
  },
  async requestPasswordReset(email: string): Promise<{ message: string }> {
    await delay()
    return { message: `If an account exists for ${email}, a recovery link has been sent. (Demo mode: no email is dispatched.)` }
  },
}

export const mockUserService: UserService = {
  async getById(id: string): Promise<User> {
    await delay()
    const user = getDb().users.find((u) => u.id === id)
    if (!user) throw new Error('Profile not found')
    return structuredClone(user)
  },
  async list(): Promise<User[]> {
    await delay()
    return structuredClone(getDb().users)
  },
  async search(q: string): Promise<User[]> {
    await delay()
    const needle = q.trim().toLowerCase()
    if (!needle) return []
    return structuredClone(getDb().users.filter((u) => [u.fullName, u.headline, u.location.city, u.location.state, ...u.skills].join(' ').toLowerCase().includes(needle)))
  },
  async suggested(limit = 4): Promise<User[]> {
    await delay()
    const meId = optionalCurrentUserId()
    const db = getDb()
    const connected = new Set(db.connections.filter((c) => c.status === 'accepted' && (c.requesterId === meId || c.recipientId === meId)).flatMap((c) => [c.requesterId, c.recipientId]))
    return structuredClone(db.users.filter((u) => u.id !== meId && !connected.has(u.id) && u.role !== 'admin').slice(0, limit))
  },
  async updateProfile(id: string, patch): Promise<User> {
    await delay()
    const db = getDb()
    const index = db.users.findIndex((u) => u.id === id)
    if (index < 0) throw new Error('Profile not found')
    const updated = { ...db.users[index], ...patch }
    const fields = [updated.headline, updated.bio, updated.location.city, updated.location.state, updated.profession, ...updated.skills, ...updated.industries, updated.experience.length, updated.education.length]
    updated.profileCompletion = Math.min(100, 30 + fields.filter((f) => Boolean(f) && (typeof f !== 'number' || f > 0)).length * 7)
    db.users[index] = updated
    saveDb()
    return structuredClone(updated)
  },
  async updateSettings(id: string, patch: Partial<UserSettings>): Promise<UserSettings> {
    await delay()
    const db = getDb()
    const user = db.users.find((u) => u.id === id)
    if (!user) throw new Error('Profile not found')
    user.settings = { ...user.settings, ...patch }
    saveDb()
    return structuredClone(user.settings)
  },
}

export const mockPostService: PostService = {
  async list(filters: PostFilters = {}): Promise<Paginated<Post>> {
    await delay()
    const db = getDb()
    const needle = (filters.q || '').trim().toLowerCase()
    let items = [...db.posts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    if (needle) {
      items = items.filter((p) => {
        const author = db.users.find((u) => u.id === p.authorId)
        return [p.content, ...p.topics, author?.fullName ?? ''].join(' ').toLowerCase().includes(needle)
      })
    }
    if (filters.authorId) items = items.filter((p) => p.authorId === filters.authorId)
    return structuredClone(paginate(items, filters.page, filters.pageSize ?? 10))
  },
  async getById(id: string): Promise<Post> {
    await delay()
    const post = getDb().posts.find((p) => p.id === id)
    if (!post) throw new Error('Post not found')
    return structuredClone(post)
  },
  async create(input: PostInput): Promise<Post> {
    await delay()
    const db = getDb()
    const now = new Date().toISOString()
    const post: Post = {
      id: nextId('p'), authorId: currentUserId(), content: input.content.trim(),
      media: input.media ?? [], topics: input.topics ?? [], visibility: input.visibility ?? 'public',
      reactions: { like: 0, insightful: 0, celebrate: 0 }, myReaction: null,
      commentCount: 0, shareCount: 0, createdAt: now, updatedAt: now,
    }
    db.posts.unshift(post)
    saveDb()
    return structuredClone(post)
  },
  async update(id: string, patch: Partial<PostInput>): Promise<Post> {
    await delay()
    const db = getDb()
    const post = db.posts.find((p) => p.id === id)
    if (!post) throw new Error('Post not found')
    if (post.authorId !== currentUserId()) throw new Error('You can only edit your own posts.')
    Object.assign(post, patch, { updatedAt: new Date().toISOString() })
    saveDb()
    return structuredClone(post)
  },
  async delete(id: string): Promise<void> {
    await delay()
    const db = getDb()
    const index = db.posts.findIndex((p) => p.id === id)
    if (index < 0) return
    if (db.posts[index].authorId !== currentUserId()) throw new Error('You can only delete your own posts.')
    db.posts.splice(index, 1)
    db.comments = db.comments.filter((c) => !(c.targetType === 'post' && c.targetId === id))
    db.saved = db.saved.filter((s) => !(s.targetType === 'post' && s.targetId === id))
    saveDb()
  },
  async react(id: string, reaction: Post['myReaction']): Promise<Post> {
    await delay()
    const db = getDb()
    const post = db.posts.find((p) => p.id === id)
    if (!post) throw new Error('Post not found')
    if (post.myReaction) post.reactions[post.myReaction] = Math.max(0, post.reactions[post.myReaction] - 1)
    post.myReaction = reaction
    if (reaction) post.reactions[reaction] += 1
    if (reaction && post.authorId !== currentUserId()) {
      const actor = db.users.find((u) => u.id === currentUserId())
      pushNotification(post.authorId, 'reaction', `${actor?.fullName ?? 'Someone'} reacted to your post`, post.content.slice(0, 90), currentUserId(), `/posts/${post.id}`)
    }
    saveDb()
    return structuredClone(post)
  },
  async share(id: string): Promise<Post> {
    await delay()
    const db = getDb()
    const post = db.posts.find((p) => p.id === id)
    if (!post) throw new Error('Post not found')
    post.shareCount += 1
    saveDb()
    return structuredClone(post)
  },
}

export const mockIdeaService: IdeaService = {
  async list(filters: IdeaFilters = {}): Promise<Paginated<Idea>> {
    await delay()
    const db = getDb()
    const needle = (filters.q || '').trim().toLowerCase()
    let items = [...db.ideas]
    if (needle) {
      items = items.filter((idea) => {
        const creator = db.users.find((u) => u.id === idea.creatorId)
        return [idea.title, idea.description, idea.problem, idea.solution, idea.category, idea.industry, idea.targetAudience, ...idea.requiredSkills, creator?.fullName ?? ''].join(' ').toLowerCase().includes(needle)
      })
    }
    if (filters.category) items = items.filter((i) => i.category === filters.category)
    if (filters.industry) items = items.filter((i) => i.industry === filters.industry)
    if (filters.stage) items = items.filter((i) => i.stage === filters.stage)
    if (filters.collaborationType) items = items.filter((i) => i.collaborationTypes.includes(filters.collaborationType!))
    if (filters.location) {
      const loc = filters.location.toLowerCase()
      items = items.filter((i) => i.remoteFriendly || (i.location && [i.location.city, i.location.state].some((v) => v.toLowerCase().includes(loc))))
    }
    const currentUser = db.users.find((u) => u.id === optionalCurrentUserId()) ?? null
    switch (filters.sort) {
      case 'recent': items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); break
      case 'most_saved': items.sort((a, b) => b.saves - a.saves); break
      case 'most_viewed': items.sort((a, b) => b.views - a.views); break
      default: items.sort((a, b) => getIdeaCreatorMatch(b, currentUser) - getIdeaCreatorMatch(a, currentUser))
    }
    return structuredClone(paginate(items, filters.page, filters.pageSize ?? 12))
  },
  async getById(id: string): Promise<Idea> {
    await delay()
    const idea = getDb().ideas.find((i) => i.id === id)
    if (!idea) throw new Error('Idea not found')
    return structuredClone(idea)
  },
  async recommended(limit = 3): Promise<Idea[]> {
    const db = getDb()
    const user = db.users.find((u) => u.id === optionalCurrentUserId()) ?? null
    return structuredClone([...db.ideas].sort((a, b) => getIdeaCreatorMatch(b, user) - getIdeaCreatorMatch(a, user)).slice(0, limit))
  },
  async create(input: IdeaInput): Promise<Idea> {
    await delay()
    const db = getDb()
    const now = new Date().toISOString()
    const idea: Idea = {
      id: nextId('i'), creatorId: currentUserId(), ...input,
      attachments: input.attachments ?? [], status: 'open', views: 0, saves: 0,
      createdAt: now, updatedAt: now,
    }
    db.ideas.unshift(idea)
    saveDb()
    return structuredClone(idea)
  },
  async update(id: string, patch: Partial<IdeaInput>): Promise<Idea> {
    await delay()
    const db = getDb()
    const idea = db.ideas.find((i) => i.id === id)
    if (!idea) throw new Error('Idea not found')
    if (idea.creatorId !== currentUserId()) throw new Error('You can only edit your own ideas.')
    Object.assign(idea, patch, { updatedAt: new Date().toISOString() })
    saveDb()
    return structuredClone(idea)
  },
  async delete(id: string): Promise<void> {
    await delay()
    const db = getDb()
    const index = db.ideas.findIndex((i) => i.id === id)
    if (index < 0) return
    if (db.ideas[index].creatorId !== currentUserId()) throw new Error('You can only delete your own ideas.')
    db.ideas.splice(index, 1)
    db.comments = db.comments.filter((c) => !(c.targetType === 'idea' && c.targetId === id))
    db.saved = db.saved.filter((s) => !(s.targetType === 'idea' && s.targetId === id))
    saveDb()
  },
  async incrementView(id: string): Promise<void> {
    const db = getDb()
    const idea = db.ideas.find((i) => i.id === id)
    if (idea) { idea.views += 1; saveDb() }
  },
  async setStatus(id: string, status: Idea['status']): Promise<Idea> {
    await delay()
    const db = getDb()
    const idea = db.ideas.find((i) => i.id === id)
    if (!idea) throw new Error('Idea not found')
    if (idea.creatorId !== currentUserId()) throw new Error('Only the creator can change idea status.')
    idea.status = status
    idea.updatedAt = new Date().toISOString()
    saveDb()
    return structuredClone(idea)
  },
}

export const mockCommentService: CommentService = {
  async list(targetType, targetId): Promise<Comment[]> {
    await delay()
    return structuredClone(getDb().comments.filter((c) => c.targetType === targetType && c.targetId === targetId).sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()))
  },
  async create(targetType, targetId, content, parentId = null): Promise<Comment> {
    await delay()
    const db = getDb()
    const comment: Comment = {
      id: nextId('c'), targetType, targetId, authorId: currentUserId(),
      content: content.trim(), parentId, likes: 0, createdAt: new Date().toISOString(),
    }
    db.comments.push(comment)
    if (targetType === 'post') {
      const post = db.posts.find((p) => p.id === targetId)
      if (post) {
        post.commentCount += 1
        if (post.authorId !== currentUserId()) {
          const actor = db.users.find((u) => u.id === currentUserId())
          pushNotification(post.authorId, 'comment', `${actor?.fullName ?? 'Someone'} commented on your post`, comment.content.slice(0, 90), currentUserId(), `/posts/${post.id}`)
        }
      }
    }
    saveDb()
    return structuredClone(comment)
  },
  async delete(id: string): Promise<void> {
    await delay()
    const db = getDb()
    const comment = db.comments.find((c) => c.id === id)
    if (!comment) return
    if (comment.authorId !== currentUserId()) throw new Error('You can only delete your own comments.')
    db.comments = db.comments.filter((c) => c.id !== id)
    const post = db.posts.find((p) => p.id === comment.targetId && comment.targetType === 'post')
    if (post) post.commentCount = Math.max(0, post.commentCount - 1)
    saveDb()
  },
  async like(id: string): Promise<Comment> {
    await delay()
    const db = getDb()
    const comment = db.comments.find((c) => c.id === id)
    if (!comment) throw new Error('Comment not found')
    comment.likes += 1
    saveDb()
    return structuredClone(comment)
  },
}

export const mockConnectionService: ConnectionService = {
  async list(status): Promise<Connection[]> {
    await delay()
    const meId = optionalCurrentUserId()
    let items = getDb().connections.filter((c) => c.requesterId === meId || c.recipientId === meId)
    if (status) items = items.filter((c) => c.status === status)
    return structuredClone(items.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()))
  },
  async send(recipientId, message): Promise<Connection> {
    await delay()
    const db = getDb()
    const meId = currentUserId()
    const existing = db.connections.find((c) => (c.requesterId === meId && c.recipientId === recipientId) || (c.requesterId === recipientId && c.recipientId === meId))
    if (existing) {
      if (existing.status === 'rejected') {
        existing.status = 'pending'
        existing.message = message
        existing.updatedAt = new Date().toISOString()
        saveDb()
        return structuredClone(existing)
      }
      throw new Error('A connection already exists with this person.')
    }
    const connection: Connection = {
      id: nextId('cn'), requesterId: meId, recipientId, status: 'pending', message,
      createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    }
    db.connections.unshift(connection)
    const sender = db.users.find((u) => u.id === meId)
    pushNotification(recipientId, 'connection_request', `${sender?.fullName ?? 'Someone'} sent you a connection request`, message || 'Would like to connect on Brainiac.', meId, '/network/requests')
    saveDb()
    return structuredClone(connection)
  },
  async accept(id): Promise<Connection> {
    await delay()
    const db = getDb()
    const connection = db.connections.find((c) => c.id === id)
    if (!connection) throw new Error('Connection request not found')
    if (connection.recipientId !== currentUserId()) throw new Error('Only the recipient can accept this request.')
    connection.status = 'accepted'
    connection.updatedAt = new Date().toISOString()
    const accepter = db.users.find((u) => u.id === currentUserId())
    pushNotification(connection.requesterId, 'connection_accepted', `${accepter?.fullName ?? 'Someone'} accepted your connection request`, 'You can now message each other.', currentUserId(), `/profile/${currentUserId()}`)
    saveDb()
    return structuredClone(connection)
  },
  async reject(id): Promise<Connection> {
    await delay()
    const db = getDb()
    const connection = db.connections.find((c) => c.id === id)
    if (!connection) throw new Error('Connection request not found')
    if (connection.recipientId !== currentUserId()) throw new Error('Only the recipient can reject this request.')
    connection.status = 'rejected'
    connection.updatedAt = new Date().toISOString()
    saveDb()
    return structuredClone(connection)
  },
  async remove(id): Promise<void> {
    await delay()
    const db = getDb()
    db.connections = db.connections.filter((c) => c.id !== id)
    saveDb()
  },
  async block(userId): Promise<void> {
    await delay()
    const db = getDb()
    const meId = currentUserId()
    const existing = db.connections.find((c) => (c.requesterId === meId && c.recipientId === userId) || (c.requesterId === userId && c.recipientId === meId))
    if (existing) {
      existing.status = 'blocked'
      existing.updatedAt = new Date().toISOString()
    } else {
      db.connections.push({ id: nextId('cn'), requesterId: meId, recipientId: userId, status: 'blocked', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() })
    }
    saveDb()
  },
  async unblock(userId): Promise<void> {
    await delay()
    const db = getDb()
    const meId = currentUserId()
    db.connections = db.connections.filter((c) => !(c.status === 'blocked' && ((c.requesterId === meId && c.recipientId === userId) || (c.requesterId === userId && c.recipientId === meId))))
    saveDb()
  },
  async statusWith(userId): Promise<Connection['status'] | null> {
    const meId = optionalCurrentUserId()
    const db = getDb()
    const c = db.connections.find((item) => (item.requesterId === meId && item.recipientId === userId) || (item.requesterId === userId && item.recipientId === meId))
    return c ? c.status : null
  },
}

export const mockMessageService: MessageService = {
  async listConversations(): Promise<Conversation[]> {
    await delay()
    const meId = optionalCurrentUserId()
    const db = getDb()
    return structuredClone(
      db.conversations
        .filter((c) => c.participantIds.includes(meId ?? ''))
        .map((c) => ({ ...c, lastMessage: [...db.messages].reverse().find((m) => m.conversationId === c.id) }))
        .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()),
    )
  },
  async getConversation(id: string): Promise<{ conversation: Conversation; messages: Message[] }> {
    await delay()
    const db = getDb()
    const conversation = db.conversations.find((c) => c.id === id)
    if (!conversation) throw new Error('Conversation not found')
    const messages = db.messages.filter((m) => m.conversationId === id).sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
    return { conversation: structuredClone({ ...conversation, lastMessage: messages[messages.length - 1] }), messages: structuredClone(messages) }
  },
  async startConversation(recipientId: string, ideaId?: string, body?: string): Promise<Conversation> {
    await delay()
    const db = getDb()
    const meId = currentUserId()
    const existing = db.conversations.find((c) => c.participantIds.length === 2 && c.participantIds.includes(meId) && c.participantIds.includes(recipientId) && (!ideaId || c.ideaId === ideaId))
    if (existing && !body) return structuredClone(existing)
    const conversation: Conversation = {
      id: existing?.id ?? nextId('conv'),
      participantIds: [meId, recipientId],
      ideaId,
      updatedAt: new Date().toISOString(),
    }
    if (!existing) db.conversations.unshift(conversation)
    if (body) {
      const message: Message = { id: nextId('m'), conversationId: conversation.id, senderId: meId, body: body.trim(), createdAt: new Date().toISOString(), readAt: null }
      db.messages.push(message)
      conversation.lastMessage = message
      pushNotification(recipientId, 'message', `New message from ${db.users.find((u) => u.id === meId)?.fullName ?? 'a member'}`, message.body.slice(0, 100), meId, `/messages/${conversation.id}`)
    }
    conversation.updatedAt = new Date().toISOString()
    saveDb()
    return structuredClone(conversation)
  },
  async send(input: MessageInput): Promise<Message> {
    await delay()
    const db = getDb()
    const meId = currentUserId()
    let conversation = input.conversationId ? db.conversations.find((c) => c.id === input.conversationId) : undefined
    if (!conversation && input.recipientId) {
      const created = await mockMessageService.startConversation(input.recipientId, input.ideaId)
      conversation = db.conversations.find((c) => c.id === created.id)
    }
    if (!conversation) throw new Error('Conversation not found')
    const message: Message = {
      id: nextId('m'), conversationId: conversation.id, senderId: meId,
      body: input.body.trim(), attachments: input.attachments,
      createdAt: new Date().toISOString(), readAt: null,
    }
    db.messages.push(message)
    conversation.lastMessage = message
    conversation.updatedAt = message.createdAt
    const otherId = conversation.participantIds.find((id) => id !== meId)
    if (otherId) {
      const sender = db.users.find((u) => u.id === meId)
      pushNotification(otherId, 'message', `New message from ${sender?.fullName ?? 'a member'}`, message.body.slice(0, 100), meId, `/messages/${conversation.id}`)
    }
    saveDb()
    return structuredClone(message)
  },
  async markRead(conversationId: string): Promise<void> {
    const db = getDb()
    const now = new Date().toISOString()
    let changed = false
    for (const message of db.messages) {
      if (message.conversationId === conversationId && message.senderId !== optionalCurrentUserId() && !message.readAt) {
        message.readAt = now
        changed = true
      }
    }
    if (changed) saveDb()
  },
}

export const mockNotificationService: NotificationService = {
  async list(): Promise<Notification[]> {
    await delay()
    const meId = optionalCurrentUserId()
    return structuredClone(getDb().notifications.filter((n) => n.userId === meId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()))
  },
  async markRead(id: string): Promise<void> {
    const notification = getDb().notifications.find((n) => n.id === id)
    if (notification) { notification.read = true; saveDb() }
  },
  async markAllRead(): Promise<void> {
    const meId = optionalCurrentUserId()
    for (const n of getDb().notifications) if (n.userId === meId) n.read = true
    saveDb()
  },
}

export const mockSavedService: SavedService = {
  async list(): Promise<SavedItem[]> {
    await delay()
    const meId = optionalCurrentUserId()
    return structuredClone(getDb().saved.filter((s) => s.userId === meId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()))
  },
  async save(targetType: 'post' | 'idea', targetId: string): Promise<SavedItem> {
    await delay()
    const db = getDb()
    const meId = currentUserId()
    const existing = db.saved.find((s) => s.userId === meId && s.targetType === targetType && s.targetId === targetId)
    if (existing) return structuredClone(existing)
    const item: SavedItem = { id: nextId('s'), userId: meId, targetType, targetId, createdAt: new Date().toISOString() }
    db.saved.unshift(item)
    if (targetType === 'idea') {
      const idea = db.ideas.find((i) => i.id === targetId)
      if (idea) {
        idea.saves += 1
        if (idea.creatorId !== meId) {
          pushNotification(idea.creatorId, 'idea_saved', 'Someone saved your idea', idea.title, meId, `/ideas/${idea.id}`)
        }
      }
    }
    saveDb()
    return structuredClone(item)
  },
  async unsave(targetType: 'post' | 'idea', targetId: string): Promise<void> {
    await delay()
    const db = getDb()
    const meId = currentUserId()
    db.saved = db.saved.filter((s) => !(s.userId === meId && s.targetType === targetType && s.targetId === targetId))
    if (targetType === 'idea') {
      const idea = db.ideas.find((i) => i.id === targetId)
      if (idea) idea.saves = Math.max(0, idea.saves - 1)
    }
    saveDb()
  },
  async isSaved(targetType: 'post' | 'idea', targetId: string): Promise<boolean> {
    const meId = optionalCurrentUserId()
    return getDb().saved.some((s) => s.userId === meId && s.targetType === targetType && s.targetId === targetId)
  },
}

export const mockReportService: ReportService = {
  async create(targetType: TargetType, targetId: string, reason: string, details: string): Promise<Report> {
    await delay()
    const db = getDb()
    const report: Report = { id: nextId('r'), reporterId: currentUserId(), targetType, targetId, reason, details, status: 'open', createdAt: new Date().toISOString() }
    db.reports.unshift(report)
    saveDb()
    return structuredClone(report)
  },
  async list(): Promise<Report[]> {
    await delay()
    return structuredClone(getDb().reports)
  },
  async updateStatus(id: string, status: ReportStatus): Promise<Report> {
    await delay()
    const report = getDb().reports.find((r) => r.id === id)
    if (!report) throw new Error('Report not found')
    report.status = status
    saveDb()
    return structuredClone(report)
  },
}

export const mockSponsoredService: SponsoredService = {
  async list(): Promise<SponsoredCampaign[]> {
    await delay()
    return structuredClone(getDb().campaigns)
  },
  async create(input): Promise<SponsoredCampaign> {
    await delay()
    const campaign: SponsoredCampaign = { ...input, id: nextId('sc'), createdAt: new Date().toISOString(), impressions: 0, clicks: 0 }
    getDb().campaigns.unshift(campaign)
    saveDb()
    return structuredClone(campaign)
  },
  async updateStatus(id, status): Promise<SponsoredCampaign> {
    await delay()
    const campaign = getDb().campaigns.find((c) => c.id === id)
    if (!campaign) throw new Error('Campaign not found')
    campaign.status = status
    saveDb()
    return structuredClone(campaign)
  },
}

export const mockProjectService: ProjectService = {
  async list(): Promise<Project[]> {
    await delay()
    const meId = optionalCurrentUserId()
    return structuredClone(getDb().projects.filter((p) => p.ownerId === meId || p.collaboratorIds.includes(meId ?? '')))
  },
  async create(input): Promise<Project> {
    await delay()
    const project: Project = { ...input, id: nextId('pr'), ownerId: currentUserId(), createdAt: new Date().toISOString() }
    getDb().projects.unshift(project)
    saveDb()
    return structuredClone(project)
  },
  async update(id, patch): Promise<Project> {
    await delay()
    const project = getDb().projects.find((p) => p.id === id)
    if (!project) throw new Error('Project not found')
    Object.assign(project, patch)
    saveDb()
    return structuredClone(project)
  },
  async delete(id): Promise<void> {
    await delay()
    const db = getDb()
    db.projects = db.projects.filter((p) => p.id !== id)
    saveDb()
  },
}

export const mockSearchService: SearchService = {
  async global(q: string): Promise<SearchResult> {
    await delay()
    const needle = q.trim().toLowerCase()
    if (!needle) return { users: [], posts: [], ideas: [], topics: [] }
    const db = getDb()
    return {
      users: structuredClone(db.users.filter((u) => [u.fullName, u.headline, u.location.city, u.location.state, ...u.skills].join(' ').toLowerCase().includes(needle)).slice(0, 5)),
      posts: structuredClone(db.posts.filter((p) => [p.content, ...p.topics].join(' ').toLowerCase().includes(needle)).slice(0, 5)),
      ideas: structuredClone(db.ideas.filter((i) => [i.title, i.description, i.category, i.industry].join(' ').toLowerCase().includes(needle)).slice(0, 5)),
      topics: TRENDING_TOPICS.filter((t) => t.toLowerCase().includes(needle)),
    }
  },
}
