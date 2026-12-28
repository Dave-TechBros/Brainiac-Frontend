import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PenSquare, Lightbulb, ArrowRight, MapPin, Sparkles } from 'lucide-react'
import { Avatar, Button, Card, Skeleton, EmptyState, Tabs } from '@/components/ui'
import { PostCard } from '@/components/posts/PostCard'
import { IdeaCard } from '@/components/ideas/IdeaCard'
import { useAuth } from '@/context/AuthContext'
import { usePosts, useIdeas } from '@/hooks/queries'

export default function HomePage() {
  const { user } = useAuth()
  const [tab, setTab] = useState<'posts' | 'ideas'>('posts')
  const posts = usePosts({ page: 1, pageSize: 20 })
  const ideas = useIdeas({ page: 1, pageSize: 12, sort: 'recommended' })
  const firstName = user?.fullName.split(' ')[0] ?? 'there'

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-[24px] border border-line bg-surface shadow-card">
        <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="p-5 sm:p-7 lg:p-8">
            <p className="eyebrow"><span className="inline-block h-1.5 w-1.5 rounded-full bg-signal" /> 01 / Community workspace</p>
            <h1 className="mt-4 max-w-2xl text-3xl font-bold leading-[1.02] tracking-[-0.045em] text-ink sm:text-4xl">
              Good to see you, <span className="text-brand">{firstName}</span>.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
              Share what you’re building, discover structured opportunities, and connect with people who can move ideas forward across Nigeria.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link to="/create?type=post"><Button><PenSquare className="h-4 w-4" /> Share an insight</Button></Link>
              <Link to="/ideas/new"><Button variant="outline"><Lightbulb className="h-4 w-4" /> Publish an idea</Button></Link>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-dashed border-line-strong pt-5">
              <div>
                <p className="text-xl font-bold tracking-[-0.03em] text-ink">{posts.data?.total ?? '—'}</p>
                <p className="mt-1 font-mono text-2xs uppercase tracking-[0.12em] text-muted">Posts in feed</p>
              </div>
              <div>
                <p className="text-xl font-bold tracking-[-0.03em] text-ink">{ideas.data?.total ?? '—'}</p>
                <p className="mt-1 font-mono text-2xs uppercase tracking-[0.12em] text-muted">Open ideas</p>
              </div>
              <div>
                <p className="text-xl font-bold tracking-[-0.03em] text-ink">{user?.location.state ?? 'NG'}</p>
                <p className="mt-1 font-mono text-2xs uppercase tracking-[0.12em] text-muted">Your base</p>
              </div>
            </div>
          </div>
          <div className="relative min-h-[240px] border-t border-line lg:border-l lg:border-t-0">
            <img src="/images/boardroom.jpg" alt="Nigerian professionals discussing opportunities in a modern office" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#14161a]/55 via-transparent to-transparent lg:bg-gradient-to-r lg:from-surface/10 lg:via-transparent lg:to-[#14161a]/10" />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-ink shadow-sm backdrop-blur">
                <MapPin className="h-3.5 w-3.5 text-brand" /> {user?.location.city ?? 'Nigeria'}, {user?.location.state ?? 'NG'}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#14161a]/70 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-signal" /> Build with purpose
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="soft-panel editorial-frame p-4 sm:p-5">
        <p className="eyebrow"><span className="inline-block h-1.5 w-1.5 rounded-full bg-signal" /> Start a conversation</p>
        <div className="mt-3 flex items-center gap-3">
          {user && <Avatar name={user.fullName} src={user.avatarUrl} size="md" />}
          <Link to="/create?type=post" className="flex-1" aria-label="Start a post">
            <div className="field-input flex h-11 items-center rounded-panel px-4 text-sm text-muted">
              What would you like to share?
            </div>
          </Link>
        </div>
        <div className="mt-3 flex items-center gap-2 section-rule pt-3">
          <Link to="/create?type=post" className="flex-1">
            <Button variant="ghost" fullWidth className="justify-center text-muted hover:bg-brand-soft hover:text-brand-ink">
              <PenSquare className="h-4 w-4 text-brand" /> Create Post
            </Button>
          </Link>
          <div className="h-6 w-px bg-line-strong" aria-hidden="true" />
          <Link to="/ideas/new" className="flex-1">
            <Button variant="ghost" fullWidth className="justify-center text-muted hover:bg-idea-soft hover:text-idea-ink">
              <Lightbulb className="h-4 w-4 text-brand" /> Publish Idea
            </Button>
          </Link>
        </div>
      </div>

      <Card className="p-2">
        <Tabs
          tabs={[
            { value: 'posts', label: 'Posts', count: posts.data?.total },
            { value: 'ideas', label: 'Ideas', count: ideas.data?.total },
          ]}
          active={tab}
          onChange={setTab}
        />
      </Card>

      {tab === 'posts' && (
        <section className="space-y-4" aria-label="Posts feed">
          <div className="flex items-center justify-between">
            <p className="eyebrow">02 / Latest posts</p>
            <Link to="/posts" className="inline-flex items-center gap-1 text-xs font-semibold text-brand-ink hover:underline">All posts <ArrowRight className="h-3.5 w-3.5" /></Link>
          </div>
          {posts.isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <Card key={i} className="space-y-3 p-5">
                <div className="flex items-center gap-3"><Skeleton className="h-11 w-11 rounded-full" /><div className="flex-1 space-y-2"><Skeleton className="h-3 w-40" /><Skeleton className="h-3 w-56" /></div></div>
                <Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-5/6" /><Skeleton className="h-4 w-2/3" />
              </Card>
            ))
          ) : posts.data?.items.length ? (
            posts.data.items.map((post) => <PostCard key={post.id} post={post} />)
          ) : (
            <EmptyState
              icon={<PenSquare className="h-5 w-5" />}
              title="No posts yet"
              description="Be the first to share a professional insight with the Brainiac community."
              action={<Link to="/create?type=post"><Button size="sm">Create a post</Button></Link>}
            />
          )}
        </section>
      )}

      {tab === 'ideas' && (
        <section className="space-y-4" aria-label="Ideas feed">
          <div className="flex items-center justify-between">
            <p className="eyebrow">02 / Recommended ideas</p>
            <Link to="/ideas" className="inline-flex items-center gap-1 text-xs font-semibold text-brand-ink hover:underline">Ideas Marketplace <ArrowRight className="h-3.5 w-3.5" /></Link>
          </div>
          {ideas.isLoading ? (
            Array.from({ length: 2 }).map((_, i) => (
              <Card key={i} className="space-y-3 p-5">
                <Skeleton className="h-5 w-24" /><Skeleton className="h-5 w-3/4" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-5/6" />
              </Card>
            ))
          ) : ideas.data?.items.length ? (
            ideas.data.items.map((idea) => <IdeaCard key={idea.id} idea={idea} />)
          ) : (
            <EmptyState
              icon={<Lightbulb className="h-5 w-5" />}
              title="No ideas yet"
              description="Publish a structured idea so the right collaborators can find it."
              action={<Link to="/ideas/new"><Button size="sm" variant="idea">Publish an idea</Button></Link>}
            />
          )}
        </section>
      )}
    </div>
  )
}
