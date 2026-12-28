import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  commentService, connectionService, ideaService, messageService, notificationService,
  postService, projectService, reportService, savedService, searchService,
  sponsoredService, userService,
} from '@/services'
import type {
  Connection, IdeaFilters, IdeaInput, MessageInput, PostFilters, PostInput,
  Project, ReportStatus, SponsoredCampaign, TargetType, UserSettings,
} from '@/types'

export const queryKeys = {
  posts: (filters?: PostFilters) => ['posts', filters] as const,
  post: (id: string) => ['post', id] as const,
  ideas: (filters?: IdeaFilters) => ['ideas', filters] as const,
  idea: (id: string) => ['idea', id] as const,
  recommendedIdeas: () => ['ideas', 'recommended'] as const,
  comments: (type: 'post' | 'idea', id: string) => ['comments', type, id] as const,
  users: () => ['users'] as const,
  user: (id: string) => ['user', id] as const,
  suggestedUsers: () => ['users', 'suggested'] as const,
  connections: (status?: Connection['status']) => ['connections', status] as const,
  connectionStatus: (id: string) => ['connection-status', id] as const,
  conversations: () => ['conversations'] as const,
  conversation: (id: string) => ['conversation', id] as const,
  notifications: () => ['notifications'] as const,
  saved: () => ['saved'] as const,
  search: (q: string) => ['search', q] as const,
  reports: () => ['reports'] as const,
  campaigns: () => ['campaigns'] as const,
  projects: () => ['projects'] as const,
}

export function usePosts(filters?: PostFilters) {
  return useQuery({ queryKey: queryKeys.posts(filters), queryFn: () => postService.list(filters) })
}
export function usePost(id: string) {
  return useQuery({ queryKey: queryKeys.post(id), queryFn: () => postService.getById(id), enabled: Boolean(id) })
}
export function useCreatePost() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (input: PostInput) => postService.create(input),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['posts'] }),
  })
}
export function useUpdatePost() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: Partial<PostInput> }) => postService.update(id, patch),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: ['posts'] })
      qc.invalidateQueries({ queryKey: queryKeys.post(id) })
    },
  })
}
export function useDeletePost() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => postService.delete(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['posts'] }); qc.invalidateQueries({ queryKey: ['saved'] }) },
  })
}
export function useReactPost() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, reaction }: { id: string; reaction: 'like' | 'insightful' | 'celebrate' | null }) => postService.react(id, reaction),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: ['posts'] })
      qc.invalidateQueries({ queryKey: queryKeys.post(id) })
    },
  })
}
export function useSharePost() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => postService.share(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['posts'] }),
  })
}

export function useIdeas(filters?: IdeaFilters) {
  return useQuery({ queryKey: queryKeys.ideas(filters), queryFn: () => ideaService.list(filters) })
}
export function useIdea(id: string) {
  return useQuery({ queryKey: queryKeys.idea(id), queryFn: () => ideaService.getById(id), enabled: Boolean(id) })
}
export function useRecommendedIdeas(limit = 3) {
  return useQuery({ queryKey: queryKeys.recommendedIdeas(), queryFn: () => ideaService.recommended(limit) })
}
export function useCreateIdea() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (input: IdeaInput) => ideaService.create(input),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['ideas'] }),
  })
}
export function useUpdateIdea() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: Partial<IdeaInput> }) => ideaService.update(id, patch),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: ['ideas'] })
      qc.invalidateQueries({ queryKey: queryKeys.idea(id) })
    },
  })
}
export function useDeleteIdea() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => ideaService.delete(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['ideas'] }); qc.invalidateQueries({ queryKey: ['saved'] }) },
  })
}
export function useSetIdeaStatus() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: 'open' | 'in_discussion' | 'closed' }) => ideaService.setStatus(id, status),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: ['ideas'] })
      qc.invalidateQueries({ queryKey: queryKeys.idea(id) })
    },
  })
}

export function useComments(targetType: 'post' | 'idea', targetId: string) {
  return useQuery({ queryKey: queryKeys.comments(targetType, targetId), queryFn: () => commentService.list(targetType, targetId), enabled: Boolean(targetId) })
}
export function useCreateComment(targetType: 'post' | 'idea', targetId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ content, parentId }: { content: string; parentId?: string | null }) => commentService.create(targetType, targetId, content, parentId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.comments(targetType, targetId) })
      qc.invalidateQueries({ queryKey: ['posts'] })
      qc.invalidateQueries({ queryKey: ['notifications'] })
    },
  })
}
export function useDeleteComment(targetType: 'post' | 'idea', targetId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => commentService.delete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.comments(targetType, targetId) })
      qc.invalidateQueries({ queryKey: ['posts'] })
    },
  })
}

export function useUsers() {
  return useQuery({ queryKey: queryKeys.users(), queryFn: () => userService.list() })
}
export function useUser(id?: string) {
  return useQuery({ queryKey: queryKeys.user(id ?? 'me'), queryFn: () => userService.getById(id ?? ''), enabled: Boolean(id) })
}
export function useSuggestedUsers(limit = 4) {
  return useQuery({ queryKey: queryKeys.suggestedUsers(), queryFn: () => userService.suggested(limit) })
}
export function useUpdateProfile() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: Parameters<typeof userService.updateProfile>[1] }) => userService.updateProfile(id, patch),
    onSuccess: (user) => {
      qc.invalidateQueries({ queryKey: queryKeys.user(user.id) })
      qc.invalidateQueries({ queryKey: queryKeys.users() })
    },
  })
}
export function useUpdateSettings() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: Partial<UserSettings> }) => userService.updateSettings(id, patch),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.users() }),
  })
}

export function useConnections(status?: Connection['status']) {
  return useQuery({ queryKey: queryKeys.connections(status), queryFn: () => connectionService.list(status) })
}
export function useConnectionStatus(userId: string) {
  return useQuery({ queryKey: queryKeys.connectionStatus(userId), queryFn: () => connectionService.statusWith(userId), enabled: Boolean(userId) })
}
function useConnectionInvalidation() {
  const qc = useQueryClient()
  return () => {
    qc.invalidateQueries({ queryKey: ['connections'] })
    qc.invalidateQueries({ queryKey: ['connection-status'] })
    qc.invalidateQueries({ queryKey: ['users'] })
    qc.invalidateQueries({ queryKey: ['notifications'] })
  }
}
export function useSendConnection() {
  const invalidate = useConnectionInvalidation()
  return useMutation({ mutationFn: ({ recipientId, message }: { recipientId: string; message?: string }) => connectionService.send(recipientId, message), onSuccess: invalidate })
}
export function useRespondConnection() {
  const invalidate = useConnectionInvalidation()
  return useMutation({
    mutationFn: ({ id, action }: { id: string; action: 'accept' | 'reject' }) => action === 'accept' ? connectionService.accept(id) : connectionService.reject(id),
    onSuccess: invalidate,
  })
}
export function useRemoveConnection() {
  const invalidate = useConnectionInvalidation()
  return useMutation({ mutationFn: (id: string) => connectionService.remove(id), onSuccess: invalidate })
}
export function useBlockUser() {
  const invalidate = useConnectionInvalidation()
  return useMutation({ mutationFn: (userId: string) => connectionService.block(userId), onSuccess: invalidate })
}
export function useUnblockUser() {
  const invalidate = useConnectionInvalidation()
  return useMutation({ mutationFn: (userId: string) => connectionService.unblock(userId), onSuccess: invalidate })
}

export function useConversations() {
  return useQuery({ queryKey: queryKeys.conversations(), queryFn: () => messageService.listConversations() })
}
export function useConversation(id?: string) {
  return useQuery({ queryKey: queryKeys.conversation(id ?? ''), queryFn: () => messageService.getConversation(id ?? ''), enabled: Boolean(id) })
}
export function useStartConversation() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ recipientId, ideaId, body }: { recipientId: string; ideaId?: string; body?: string }) => messageService.startConversation(recipientId, ideaId, body),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['conversations'] }); qc.invalidateQueries({ queryKey: ['notifications'] }) },
  })
}
export function useSendMessage() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (input: MessageInput) => messageService.send(input),
    onSuccess: (message) => {
      qc.invalidateQueries({ queryKey: ['conversations'] })
      qc.invalidateQueries({ queryKey: queryKeys.conversation(message.conversationId) })
      qc.invalidateQueries({ queryKey: ['notifications'] })
    },
  })
}
export function useMarkConversationRead() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (conversationId: string) => messageService.markRead(conversationId),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['conversations'] }),
  })
}

export function useNotifications() {
  return useQuery({ queryKey: queryKeys.notifications(), queryFn: () => notificationService.list() })
}
export function useMarkNotificationRead() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => notificationService.markRead(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['notifications'] }),
  })
}
export function useMarkAllNotificationsRead() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: () => notificationService.markAllRead(),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['notifications'] }),
  })
}

export function useSaved() {
  return useQuery({ queryKey: queryKeys.saved(), queryFn: () => savedService.list() })
}
export function useToggleSaved() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ targetType, targetId, saved }: { targetType: 'post' | 'idea'; targetId: string; saved: boolean }) => {
      if (saved) await savedService.unsave(targetType, targetId)
      else await savedService.save(targetType, targetId)
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['saved'] }); qc.invalidateQueries({ queryKey: ['ideas'] }) },
  })
}

export function useGlobalSearch(q: string) {
  return useQuery({ queryKey: queryKeys.search(q), queryFn: () => searchService.global(q), enabled: q.trim().length > 0 })
}

export function useReports() {
  return useQuery({ queryKey: queryKeys.reports(), queryFn: () => reportService.list() })
}
export function useCreateReport() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ targetType, targetId, reason, details }: { targetType: TargetType; targetId: string; reason: string; details: string }) =>
      reportService.create(targetType, targetId, reason, details),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['reports'] }),
  })
}
export function useUpdateReportStatus() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: ReportStatus }) => reportService.updateStatus(id, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['reports'] }),
  })
}

export function useCampaigns() {
  return useQuery({ queryKey: queryKeys.campaigns(), queryFn: () => sponsoredService.list() })
}
export function useCreateCampaign() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (input: Omit<SponsoredCampaign, 'id' | 'createdAt' | 'impressions' | 'clicks'>) => sponsoredService.create(input),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['campaigns'] }),
  })
}
export function useUpdateCampaignStatus() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: SponsoredCampaign['status'] }) => sponsoredService.updateStatus(id, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['campaigns'] }),
  })
}

export function useProjects() {
  return useQuery({ queryKey: queryKeys.projects(), queryFn: () => projectService.list() })
}
export function useCreateProject() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (input: Pick<Project, 'title' | 'description' | 'ideaId' | 'collaboratorIds' | 'status'>) => projectService.create(input),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['projects'] }),
  })
}
export function useUpdateProject() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: Partial<Pick<Project, 'title' | 'description' | 'collaboratorIds' | 'status'>> }) => projectService.update(id, patch),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['projects'] }),
  })
}
export function useDeleteProject() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => projectService.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['projects'] }),
  })
}

export function useSavedLookup() {
  const { data } = useSaved()
  const keys = new Set((data ?? []).map((item) => `${item.targetType}:${item.targetId}`))
  return {
    isSaved: (targetType: 'post' | 'idea', targetId: string) => keys.has(`${targetType}:${targetId}`),
    saved: data ?? [],
  }
}
