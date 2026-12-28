import { Link } from 'react-router-dom'
import { TrendingUp, ArrowRight, Sparkles } from 'lucide-react'
import { Badge, Button, Card, Skeleton } from '@/components/ui'
import { UserCard } from '@/components/users/UserCard'
import { useSuggestedUsers, useRecommendedIdeas } from '@/hooks/queries'
import { TRENDING_TOPICS } from '@/data/nigeria'
import { truncate } from '@/lib/utils'

export function RightSidebar() {
  const suggested = useSuggestedUsers(4)
  const trendingIdeas = useRecommendedIdeas(3)

  return (
    <aside className="space-y-4">
      <Card className="editorial-frame p-4">
        <div className="mb-3 flex items-end justify-between gap-2">
          <div>
            <p className="eyebrow">01 / Grow your network</p>
            <h2 className="section-title mt-1.5">Suggested connections</h2>
          </div>
          <Link to="/network" className="shrink-0 text-xs font-semibold text-brand-ink hover:underline">See all</Link>
        </div>
        <div className="section-rule pt-3 space-y-4">
          {suggested.isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3"><Skeleton className="h-9 w-9 rounded-full" /><div className="flex-1 space-y-2"><Skeleton className="h-3 w-2/3" /><Skeleton className="h-3 w-full" /></div></div>
            ))
          ) : suggested.data?.length ? (
            suggested.data.map((user) => <UserCard key={user.id} user={user} action="connect" />)
          ) : (
            <p className="text-sm text-muted">No new suggestions right now.</p>
          )}
        </div>
      </Card>

      <Card className="editorial-frame p-4">
        <div className="mb-3 flex items-end justify-between gap-2">
          <div>
            <p className="eyebrow inline-flex items-center gap-1.5"><TrendingUp className="h-3.5 w-3.5 text-brand" /> 02 / Opportunity signals</p>
            <h2 className="section-title mt-1.5">Trending ideas</h2>
          </div>
          <Link to="/ideas" className="shrink-0 text-xs font-semibold text-brand-ink hover:underline">Explore</Link>
        </div>
        <div className="section-rule pt-2 space-y-1">
          {trendingIdeas.isLoading ? (
            Array.from({ length: 3 }).map((_, i) => <div key={i} className="space-y-2 py-1.5"><Skeleton className="h-3 w-20" /><Skeleton className="h-4 w-full" /><Skeleton className="h-3 w-4/5" /></div>)
          ) : trendingIdeas.data?.map((idea) => (
            <Link key={idea.id} to={`/ideas/${idea.id}`} className="block rounded-control border border-transparent p-2.5 -mx-2 transition-colors hover:border-line hover:bg-elevated">
              <Badge tone="idea" className="mb-1.5">{idea.category}</Badge>
              <p className="line-clamp-2 text-sm font-semibold leading-5 text-ink">{idea.title}</p>
              <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted">{truncate(idea.description, 90)}</p>
            </Link>
          ))}
        </div>
      </Card>

      <Card className="p-4">
        <p className="eyebrow inline-flex items-center gap-1.5"><Sparkles className="h-3.5 w-3.5 text-signal" /> 03 / Topics</p>
        <h2 className="section-title mt-1.5">Trending topics</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {TRENDING_TOPICS.map((topic) => (
            <Link key={topic} to={`/explore?q=${encodeURIComponent(topic)}`} className="rounded-full border border-line bg-elevated px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-brand/25 hover:bg-brand-soft hover:text-brand-ink">
              #{topic.replace(/\s+/g, '')}
            </Link>
          ))}
        </div>
      </Card>

      <div className="soft-panel editorial-frame p-5">
        <p className="eyebrow inline-flex items-center gap-1.5"><span className="inline-block h-1.5 w-1.5 rounded-full bg-signal" /> Build on Brainiac</p>
        <p className="mt-3 text-sm font-semibold text-ink">Build something useful on Brainiac</p>
        <p className="mt-1 text-xs leading-5 text-muted">Publish a clear idea, find collaborators and keep the conversation in one place. No fees, no commissions.</p>
        <Link to="/ideas/new" className="mt-4 inline-flex">
          <Button size="sm" variant="secondary">Publish an idea <ArrowRight className="h-3.5 w-3.5" /></Button>
        </Link>
      </div>
    </aside>
  )
}
