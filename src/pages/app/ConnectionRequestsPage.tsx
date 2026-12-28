import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Card, EmptyState, Skeleton } from '@/components/ui'
import { PageHeader } from '@/components/ui/page'
import { ConnectionRow } from '@/components/users/UserCard'
import { useConnections, useRespondConnection, useUsers } from '@/hooks/queries'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'
import { useMemo } from 'react'

export default function ConnectionRequestsPage() {
  const { user: me } = useAuth()
  const { notify } = useToast()
  const { data: connections, isLoading } = useConnections()
  const { data: users } = useUsers()
  const respond = useRespondConnection()

  const pending = useMemo(() => {
    const map = new Map((users ?? []).map((u) => [u.id, u]))
    return (connections ?? [])
      .filter((c) => c.status === 'pending' && c.recipientId === me?.id)
      .map((c) => ({ connection: c, user: map.get(c.requesterId) }))
      .filter((x): x is { connection: typeof x.connection; user: NonNullable<typeof x.user> } => Boolean(x.user))
  }, [connections, users, me?.id])

  const handle = async (id: string, action: 'accept' | 'reject') => {
    try {
      await respond.mutateAsync({ id, action })
      notify(action === 'accept' ? 'Connection accepted' : 'Request ignored')
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Unable to update request', 'error')
    }
  }

  return (
    <div className="space-y-6">
      <div className="section-rule pb-3">
        <Link to="/network" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink"><ArrowLeft className="h-4 w-4" /> Back to network</Link>
      </div>
      <PageHeader eyebrow="02 / Network" title="Connection requests" description="Review people who want to connect with you." />

      {isLoading ? (
        <Card className="editorial-frame p-5 space-y-4">{Array.from({ length: 2 }).map((_, i) => <Skeleton key={i} className="h-20 w-full" />)}</Card>
      ) : pending.length ? (
        <div className="space-y-3">
          {pending.map(({ connection, user }) => (
            <ConnectionRow key={connection.id} connection={connection} otherUser={user} onRespond={(action) => handle(connection.id, action)} />
          ))}
        </div>
      ) : (
        <EmptyState title="No pending requests" description="When someone asks to connect, you’ll see it here." action={<Link to="/network"><span className="text-sm font-semibold text-brand-ink hover:underline">Find people to connect with</span></Link>} />
      )}
    </div>
  )
}
