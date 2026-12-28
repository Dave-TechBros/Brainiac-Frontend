import { Link } from 'react-router-dom'
import { Badge, Button, Card, EmptyState, Tabs } from '@/components/ui'
import { PageHeader } from '@/components/ui/page'
import { useIdeas, usePosts } from '@/hooks/queries'
import { useState } from 'react'
import { formatRelativeTime, truncate } from '@/lib/utils'
import { useAuthor } from '@/hooks/useAuthor'

function ContentRow({ id, authorId, text, createdAt, type }: { id: string; authorId: string; text: string; createdAt: string; type: 'post' | 'idea' }) {
  const { data: author } = useAuthor(authorId)
  return (
    <div className="flex items-start justify-between gap-4 border-b border-dashed border-line py-3 last:border-0">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <Badge tone={type === 'idea' ? 'idea' : 'neutral'}>{type}</Badge>
          <span className="text-xs font-medium text-ink">{author?.fullName ?? 'Member'}</span>
          <span className="font-mono text-2xs text-muted">{formatRelativeTime(createdAt)}</span>
        </div>
        <p className="mt-1 line-clamp-2 text-sm text-muted">{truncate(text, 180)}</p>
      </div>
      <Link to={type === 'idea' ? `/ideas/${id}` : `/posts/${id}`}><Button size="sm" variant="outline">View</Button></Link>
    </div>
  )
}

export default function AdminModerationPage() {
  const [tab, setTab] = useState<'posts' | 'ideas'>('posts')
  const posts = usePosts({ page: 1, pageSize: 50 })
  const ideas = useIdeas({ page: 1, pageSize: 50, sort: 'recent' })

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="03 / Moderation" title="Content moderation" description="Review published posts and ideas. Removal actions will be connected to the backend API." />
      <Card className="p-2"><Tabs active={tab} onChange={setTab} tabs={[{ value: 'posts', label: 'Posts', count: posts.data?.items.length }, { value: 'ideas', label: 'Ideas', count: ideas.data?.items.length }]} /></Card>
      <Card className="editorial-frame px-5">
        {tab === 'posts'
          ? (posts.data?.items.length ? posts.data.items.map((p) => <ContentRow key={p.id} id={p.id} authorId={p.authorId} text={p.content} createdAt={p.createdAt} type="post" />) : <EmptyState title="No posts" />)
          : (ideas.data?.items.length ? ideas.data.items.map((i) => <ContentRow key={i.id} id={i.id} authorId={i.creatorId} text={`${i.title} — ${i.description}`} createdAt={i.createdAt} type="idea" />) : <EmptyState title="No ideas" />)}
      </Card>
    </div>
  )
}
