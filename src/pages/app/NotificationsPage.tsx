import { Link } from 'react-router-dom'
import { Bell, CheckCheck, MessageSquare, UserPlus, MessageCircle, Heart, Bookmark, Info } from 'lucide-react'
import { Card, EmptyState, Button, Skeleton } from '@/components/ui'
import { PageHeader } from '@/components/ui/page'
import { useMarkAllNotificationsRead, useMarkNotificationRead, useNotifications } from '@/hooks/queries'
import { formatRelativeTime, cn } from '@/lib/utils'
import type { NotificationType } from '@/types'

const icons: Record<NotificationType, typeof Bell> = {
  connection_request: UserPlus,
  connection_accepted: UserPlus,
  comment: MessageCircle,
  reaction: Heart,
  message: MessageSquare,
  idea_saved: Bookmark,
  mention: MessageCircle,
  system: Info,
}

export default function NotificationsPage() {
  const { data: notifications, isLoading } = useNotifications()
  const markRead = useMarkNotificationRead()
  const markAll = useMarkAllNotificationsRead()
  const unread = (notifications ?? []).some((n) => !n.read)

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="01 / Activity"
        title="Notifications"
        description="Stay on top of connections, messages and activity."
        actions={unread ? <Button variant="outline" size="sm" onClick={() => markAll.mutateAsync()} loading={markAll.isPending}><CheckCheck className="h-4 w-4" /> Mark all read</Button> : undefined}
      />

      <Card className="editorial-frame divide-y divide-line overflow-hidden">
        {isLoading ? (
          <div className="space-y-4 p-5">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="flex gap-3"><Skeleton className="h-10 w-10 rounded-full" /><div className="flex-1 space-y-2"><Skeleton className="h-4 w-2/3" /><Skeleton className="h-3 w-full" /></div></div>)}</div>
        ) : notifications?.length ? (
          notifications.map((n) => {
            const Icon = icons[n.type] ?? Bell
            const content = (
              <div className={cn('flex gap-3 px-4 py-4 transition-colors hover:bg-elevated/60 sm:px-5', !n.read && 'bg-brand-soft/20')}>
                <div className={cn('mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-control border', !n.read ? 'border-brand/15 bg-brand-soft text-brand-ink' : 'border-line bg-elevated text-muted')}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <p className={cn('text-sm', !n.read ? 'font-semibold text-ink' : 'font-medium text-ink')}>{n.title}</p>
                    <span className="shrink-0 font-mono text-2xs text-muted">{formatRelativeTime(n.createdAt)}</span>
                  </div>
                  <p className="mt-1 text-sm leading-6 text-muted">{n.body}</p>
                </div>
                {!n.read && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-signal" aria-label="Unread" />}
              </div>
            )
            return n.link ? (
              <Link key={n.id} to={n.link} onClick={() => { if (!n.read) markRead.mutate(n.id) }} className="block">
                {content}
              </Link>
            ) : (
              <button key={n.id} type="button" onClick={() => { if (!n.read) markRead.mutate(n.id) }} className="block w-full text-left">
                {content}
              </button>
            )
          })
        ) : (
          <div className="p-5"><EmptyState icon={<Bell className="h-5 w-5" />} title="No notifications" description="When there’s activity on your account, you’ll see it here." /></div>
        )}
      </Card>
    </div>
  )
}
