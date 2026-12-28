import { useState, useMemo } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { Card, Input, Select, Button, EmptyState, Skeleton, Tabs } from '@/components/ui'
import { PageHeader } from '@/components/ui/page'
import { PostCard } from '@/components/posts/PostCard'
import { IdeaCard } from '@/components/ideas/IdeaCard'
import { UserCard } from '@/components/users/UserCard'
import { useGlobalSearch, useIdeas, usePosts, useSuggestedUsers } from '@/hooks/queries'
import { IDEA_CATEGORIES, NIGERIAN_STATES, DEVELOPMENT_STAGES, COLLABORATION_TYPES } from '@/data/nigeria'
import type { CollaborationType, DevelopmentStage } from '@/types'

export default function ExplorePage() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const [query, setQuery] = useState(q)
  const [tab, setTab] = useState<'all' | 'people' | 'ideas' | 'posts'>('all')
  const [category, setCategory] = useState('')
  const [state, setState] = useState('')
  const [stage, setStage] = useState<DevelopmentStage | ''>('')
  const [collab, setCollab] = useState<CollaborationType | ''>('')

  const activeQuery = q.trim()
  const search = useGlobalSearch(activeQuery)
  const suggested = useSuggestedUsers(6)
  const ideas = useIdeas({ q: activeQuery || undefined, category: category || undefined, location: state || undefined, stage: stage || undefined, collaborationType: collab || undefined, sort: 'recommended', page: 1, pageSize: 12 })
  const posts = usePosts({ q: activeQuery || undefined, page: 1, pageSize: 10 })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const next = new URLSearchParams(params)
    if (query.trim()) next.set('q', query.trim())
    else next.delete('q')
    setParams(next)
  }

  const hasFilters = Boolean(category || state || stage || collab)
  const result = useMemo(() => search.data ?? { users: [], posts: [], ideas: [], topics: [] }, [search.data])

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="01 / Discover"
        title="Explore"
        description="Search people, ideas, skills and opportunities across Brainiac."
      />

      <div className="soft-panel editorial-frame p-4 sm:p-5">
        <p className="eyebrow"><span className="inline-block h-1.5 w-1.5 rounded-full bg-signal" /> Search the network</p>
        <form onSubmit={submit} className="mt-3 flex gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search ideas, people, skills and opportunities" className="pl-9" aria-label="Search Brainiac" />
          </div>
          <Button type="submit">Search</Button>
        </form>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category">
            <option value="">All categories</option>
            {IDEA_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </Select>
          <Select value={state} onChange={(e) => setState(e.target.value)} aria-label="Filter by state">
            <option value="">All locations</option>
            {NIGERIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
          </Select>
          <Select value={stage} onChange={(e) => setStage(e.target.value as DevelopmentStage | '')} aria-label="Filter by stage">
            <option value="">All stages</option>
            {DEVELOPMENT_STAGES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </Select>
          <Select value={collab} onChange={(e) => setCollab(e.target.value as CollaborationType | '')} aria-label="Filter by collaboration type">
            <option value="">Any collaboration</option>
            {COLLABORATION_TYPES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
          </Select>
        </div>
        {hasFilters && (
          <button type="button" onClick={() => { setCategory(''); setState(''); setStage(''); setCollab('') }} className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-ink">
            <X className="h-3.5 w-3.5" /> Clear filters
          </button>
        )}
      </div>

      {activeQuery ? (
        <>
          <Card className="p-2">
            <Tabs
              active={tab}
              onChange={setTab}
              tabs={[
                { value: 'all', label: 'All' },
                { value: 'people', label: 'People', count: result.users.length },
                { value: 'ideas', label: 'Ideas', count: result.ideas.length },
                { value: 'posts', label: 'Posts', count: result.posts.length },
              ]}
            />
          </Card>

          {(tab === 'all' || tab === 'people') && (
            <Card className="editorial-frame p-5">
              <p className="eyebrow">02 / People</p>
              <h2 className="section-title mt-1.5">People</h2>
              <div className="mt-4 section-rule space-y-4 pt-4">
                {result.users.length ? result.users.map((user) => <UserCard key={user.id} user={user} action="connect" />) : <p className="text-sm text-muted">No people matched “{activeQuery}”.</p>}
              </div>
            </Card>
          )}

          {(tab === 'all' || tab === 'ideas') && (
            <div className="space-y-3">
              <p className="eyebrow">03 / Ideas</p>
              <h2 className="section-title">Ideas</h2>
              {result.ideas.length ? result.ideas.map((idea) => <IdeaCard key={idea.id} idea={idea} />) : <Card className="p-5 text-sm text-muted">No ideas matched “{activeQuery}”.</Card>}
            </div>
          )}

          {(tab === 'all' || tab === 'posts') && (
            <div className="space-y-3">
              <p className="eyebrow">04 / Posts</p>
              <h2 className="section-title">Posts</h2>
              {result.posts.length ? result.posts.map((post) => <PostCard key={post.id} post={post} />) : <Card className="p-5 text-sm text-muted">No posts matched “{activeQuery}”.</Card>}
            </div>
          )}

          {result.topics.length > 0 && tab === 'all' && (
            <Card className="editorial-frame p-5">
              <p className="eyebrow">05 / Topics</p>
              <h2 className="section-title mt-1.5">Topics</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {result.topics.map((topic) => (
                  <Link key={topic} to={`/explore?q=${encodeURIComponent(topic)}`} className="rounded-full border border-line bg-elevated px-3 py-1.5 text-sm font-medium text-brand-ink hover:border-brand/25 hover:bg-brand-soft">#{topic.replace(/\s+/g, '')}</Link>
                ))}
              </div>
            </Card>
          )}
        </>
      ) : (
        <>
          <div className="space-y-3">
            <div className="flex items-end justify-between gap-2">
              <div>
                <p className="eyebrow">02 / Ideas to explore</p>
                <h2 className="section-title mt-1.5">Ideas to explore</h2>
              </div>
              <Link to="/ideas" className="text-sm font-semibold text-brand-ink hover:underline">Open marketplace</Link>
            </div>
            {ideas.isLoading ? Array.from({ length: 2 }).map((_, i) => <Card key={i} className="editorial-frame p-5"><Skeleton className="h-5 w-2/3" /><Skeleton className="mt-3 h-4 w-full" /></Card>) : ideas.data?.items.map((idea) => <IdeaCard key={idea.id} idea={idea} />)}
            {!ideas.isLoading && !ideas.data?.items.length && <EmptyState icon={<SlidersHorizontal className="h-5 w-5" />} title="No ideas match these filters" description="Try broadening your category, location or collaboration filters." />}
          </div>

          <Card className="editorial-frame p-5">
            <p className="eyebrow">03 / People to connect with</p>
            <h2 className="section-title mt-1.5">People to connect with</h2>
            <div className="mt-4 section-rule grid gap-4 pt-4 sm:grid-cols-2">
              {suggested.data?.map((user) => <UserCard key={user.id} user={user} action="connect" />)}
            </div>
          </Card>

          <div className="space-y-3">
            <p className="eyebrow">04 / Recent posts</p>
            <h2 className="section-title">Recent posts</h2>
            {posts.data?.items.slice(0, 3).map((post) => <PostCard key={post.id} post={post} />)}
          </div>
        </>
      )}
    </div>
  )
}
