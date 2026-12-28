import { Link, useNavigate } from 'react-router-dom'
import { MapPin, UserPlus, Check, Clock, MessageSquare, MoreHorizontal, UserX } from 'lucide-react'
import { Avatar, Badge, Button, Menu } from '@/components/ui'
import { useBlockUser, useConnectionStatus, useSendConnection, useStartConversation, useUnblockUser } from '@/hooks/queries'
import { useToast } from '@/context/ToastContext'
import { useAuth } from '@/context/AuthContext'
import { cn } from '@/lib/utils'
import type { Connection, User } from '@/types'

export function ConnectionAction({ user, compact = false }: { user: User; compact?: boolean }) {
  const { user: me } = useAuth()
  const { notify } = useToast()
  const navigate = useNavigate()
  const statusQuery = useConnectionStatus(user.id)
  const send = useSendConnection()
  const unblock = useUnblockUser()
  const start = useStartConversation()
  const status = statusQuery.data

  if (user.id === me?.id) return null

  if (status === 'accepted') {
    return (
      <Button
        size={compact ? 'sm' : 'md'}
        variant="outline"
        onClick={async () => {
          try {
            const conversation = await start.mutateAsync({ recipientId: user.id })
            navigate(`/messages/${conversation.id}`)
          } catch (error) {
            notify(error instanceof Error ? error.message : 'Unable to open conversation', 'error')
          }
        }}
        loading={start.isPending}
      >
        <MessageSquare className="h-3.5 w-3.5" /> Message
      </Button>
    )
  }
  if (status === 'pending') {
    return <Button size={compact ? 'sm' : 'md'} variant="secondary" disabled><Clock className="h-3.5 w-3.5" /> Pending</Button>
  }
  if (status === 'blocked') {
    return (
      <Button size={compact ? 'sm' : 'md'} variant="outline" onClick={() => unblock.mutateAsync(user.id).then(() => notify('User unblocked'))}>
        Unblock
      </Button>
    )
  }
  return (
    <Button
      size={compact ? 'sm' : 'md'}
      variant={compact ? 'outline' : 'primary'}
      loading={send.isPending}
      onClick={async () => {
        try {
          await send.mutateAsync({ recipientId: user.id })
          notify(`Connection request sent to ${user.fullName}`)
        } catch (error) {
          notify(error instanceof Error ? error.message : 'Unable to send request', 'error')
        }
      }}
    >
      <UserPlus className="h-3.5 w-3.5" /> Connect
    </Button>
  )
}

export function UserCard({ user, action, className }: {
  user: User
  action?: 'connect' | 'remove' | 'none' | 'custom'
  className?: string
}) {
  const { notify } = useToast()
  const block = useBlockUser()
  const unblock = useUnblockUser()
  const status = useConnectionStatus(user.id).data
  const isBlocked = status === 'blocked'

  return (
    <div className={cn('flex items-start gap-3', className)}>
      <Link to={`/profile/${user.id}`} className="shrink-0">
        <Avatar name={user.fullName} src={user.avatarUrl} size="sm" />
      </Link>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/profile/${user.id}`} className="truncate text-sm font-semibold text-ink hover:text-brand-ink hover:underline">
            {user.fullName}
          </Link>
          {action === 'connect' && <ConnectionAction user={user} compact />}
          {action === 'custom' && <Menu trigger={<MoreHorizontal className="h-4 w-4" />} items={[
            ...(isBlocked
              ? [{ label: 'Unblock user', icon: <UserX className="h-4 w-4" />, onClick: () => unblock.mutateAsync(user.id).then(() => notify('User unblocked')) }]
              : [{ label: 'Block user', icon: <UserX className="h-4 w-4" />, danger: true, onClick: () => block.mutateAsync(user.id).then(() => notify('User blocked')) }]),
          ]} />}
        </div>
        <p className="line-clamp-2 text-xs leading-5 text-muted">{user.headline}</p>
        <div className="mt-1 flex items-center gap-1.5 text-[11px] text-muted">
          <MapPin className="h-3 w-3" />
          <span>{user.location.city}, {user.location.state}</span>
          {user.verified && <Badge tone="brand" className="ml-1 px-1.5 py-0 text-[10px]"><Check className="h-2.5 w-2.5" /> Verified</Badge>}
        </div>
      </div>
    </div>
  )
}

export function ConnectionRow({ connection, otherUser, onRespond }: {
  connection: Connection
  otherUser: User
  onRespond?: (action: 'accept' | 'reject') => void
}) {
  return (
    <div className="flex flex-col gap-3 rounded-card border border-line bg-surface p-4 shadow-card sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <Link to={`/profile/${otherUser.id}`}>
          <Avatar name={otherUser.fullName} src={otherUser.avatarUrl} size="md" />
        </Link>
        <div className="min-w-0">
          <Link to={`/profile/${otherUser.id}`} className="font-semibold text-ink hover:text-brand-ink hover:underline">{otherUser.fullName}</Link>
          <p className="text-sm text-muted">{otherUser.headline}</p>
          <p className="mt-0.5 text-xs text-muted">{otherUser.location.city}, {otherUser.location.state}</p>
          {connection.message && <p className="mt-2 rounded-lg bg-elevated px-3 py-2 text-sm italic text-ink">“{connection.message}”</p>}
        </div>
      </div>
      {onRespond && (
        <div className="flex shrink-0 gap-2 sm:flex-col lg:flex-row">
          <Button size="sm" onClick={() => onRespond('accept')}><Check className="h-3.5 w-3.5" /> Accept</Button>
          <Button size="sm" variant="outline" onClick={() => onRespond('reject')}>Ignore</Button>
        </div>
      )}
    </div>
  )
}
