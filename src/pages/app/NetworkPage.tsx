import { Link } from 'react-router-dom'
import { Users, UserPlus } from 'lucide-react'
import { Card, EmptyState, Button, Skeleton, Tabs } from '@/components/ui'
import { PageHeader, MetricTile } from '@/components/ui/page'
import { UserCard } from '@/components/users/UserCard'
import { useConnections, useSuggestedUsers, useUsers } from '@/hooks/queries'
import { useAuth } from '@/context/AuthContext'
import { useState, useMemo } from 'react'

export default function NetworkPage() {
  const { user: me } = useAuth()
  const { data: connections, isLoading } = useConnections()
  const { data: users } = useUsers()
  const suggested = useSuggestedUsers(8)
  const [tab, setTab] = useState<'connections' | 'suggestions'>('connections')

  const accepted = (connections ?? []).filter((c) => c.status === 'accepted')
  const pendingIncoming = (connections ?? []).filter((c) => c.status === 'pending' && c.recipientId === me?.id)

  const people = useMemo(() => {
    const map = new Map((users ?? []).map((u) => [u.id, u]))
    return accepted.map((c) => {
      const otherId = c.requesterId === me?.id ? c.recipientId : c.requesterId
      return { connection: c, user: map.get(otherId) }
    }).filter((x): x is { connection: typeof accepted[number]; user: NonNullable<typeof x.user> } => Boolean(x.user))
  }, [accepted, users, me?.id])

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="01 / Network"
        title="My Network"
        description="Manage your professional connections across Brainiac."
        actions={<Link to="/network/requests"><Button variant="outline"><UserPlus className="h-4 w-4" /> Requests {pendingIncoming.length > 0 && <span className="ml-1 rounded-full bg-brand px-1.5 py-0.5 text-[10px] text-white">{pendingIncoming.length}</span>}</Button></Link>}
      />

      <div className="grid gap-3 sm:grid-cols-3">
        <MetricTile label="Connections" value={accepted.length} icon={<Users className="h-4 w-4" />} />
        <MetricTile label="Pending requests" value={pendingIncoming.length} icon={<UserPlus className="h-4 w-4" />} tone="neutral" />
        <MetricTile label="Suggestions" value={suggested.data?.length ?? 0} icon={<Users className="h-4 w-4" />} tone="idea" />
      </div>

      <Card className="p-2">
        <Tabs active={tab} onChange={setTab} tabs={[{ value: 'connections', label: 'Connections', count: people.length }, { value: 'suggestions', label: 'Suggestions' }]} />
      </Card>

      {tab === 'connections' && (
        <Card className="editorial-frame p-5">
          {isLoading ? (
            <div className="space-y-4">{Array.from({ length: 3 }).map((_, i) => <div key={i} className="flex gap-3"><Skeleton className="h-10 w-10 rounded-full" /><div className="flex-1 space-y-2"><Skeleton className="h-4 w-1/3" /><Skeleton className="h-3 w-2/3" /></div></div>)}</div>
          ) : people.length ? (
            <div className="grid gap-5 sm:grid-cols-2">
              {people.map(({ user }) => <UserCard key={user.id} user={user} action="connect" />)}
            </div>
          ) : (
            <EmptyState icon={<Users className="h-5 w-5" />} title="No connections yet" description="Start connecting with professionals and builders on Brainiac." action={<Button size="sm" onClick={() => setTab('suggestions')}>See suggestions</Button>} />
          )}
        </Card>
      )}

      {tab === 'suggestions' && (
        <Card className="editorial-frame p-5">
          <div className="grid gap-5 sm:grid-cols-2">
            {(suggested.data ?? []).map((user) => <UserCard key={user.id} user={user} action="connect" />)}
          </div>
          {!suggested.data?.length && <EmptyState title="No suggestions right now" description="Check back as more people join Brainiac." />}
        </Card>
      )}
    </div>
  )
}
