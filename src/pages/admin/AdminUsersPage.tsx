import { Card, Badge, Input, Avatar } from '@/components/ui'
import { PageHeader } from '@/components/ui/page'
import { useUsers } from '@/hooks/queries'
import { useState } from 'react'
import { formatDate } from '@/lib/utils'

export default function AdminUsersPage() {
  const { data: users, isLoading } = useUsers()
  const [q, setQ] = useState('')
  const filtered = (users ?? []).filter((u) => [u.fullName, u.email, u.location.state].join(' ').toLowerCase().includes(q.toLowerCase()))

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="02 / Directory" title="User management" description="Directory of registered Brainiac accounts." />
      <Card className="editorial-frame p-4">
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email or state" aria-label="Search users" />
        <div className="mt-4 divide-y divide-line">
          {isLoading ? <p className="py-4 text-sm text-muted">Loading…</p> : filtered.map((user) => (
            <div key={user.id} className="flex flex-wrap items-center gap-3 py-3">
              <Avatar name={user.fullName} src={user.avatarUrl} size="sm" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-sm font-semibold text-ink">{user.fullName}</p>
                  <Badge tone={user.role === 'admin' ? 'idea' : 'neutral'}>{user.role}</Badge>
                  {user.verified && <Badge tone="brand">Verified</Badge>}
                </div>
                <p className="truncate text-xs text-muted">{user.email} · {user.location.city}, {user.location.state}</p>
              </div>
              <span className="font-mono text-2xs text-muted">Joined {formatDate(user.createdAt)}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
