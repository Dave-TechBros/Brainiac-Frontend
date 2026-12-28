import { Link } from 'react-router-dom'
import { PenSquare } from 'lucide-react'
import { Button, Card, EmptyState, Skeleton } from '@/components/ui'
import { PageHeader } from '@/components/ui/page'
import { PostCard } from '@/components/posts/PostCard'
import { usePosts } from '@/hooks/queries'

export default function PostsPage() {
  const posts = usePosts({ page: 1, pageSize: 30 })
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="02 / Community"
        title="Posts"
        description="Professional insights and updates from the Brainiac community."
        actions={<Link to="/create?type=post"><Button><PenSquare className="h-4 w-4" /> Create post</Button></Link>}
      />
      <section className="space-y-4" aria-label="All posts">
        <p className="eyebrow">Latest updates · {posts.data?.total ?? '—'} total</p>
        {posts.isLoading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <Card key={i} className="space-y-3 p-5">
              <div className="flex items-center gap-3"><Skeleton className="h-11 w-11 rounded-full" /><div className="flex-1 space-y-2"><Skeleton className="h-3 w-40" /><Skeleton className="h-3 w-56" /></div></div>
              <Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-5/6" />
            </Card>
          ))
        ) : posts.data?.items.length ? (
          posts.data.items.map((post) => <PostCard key={post.id} post={post} />)
        ) : (
          <EmptyState icon={<PenSquare className="h-5 w-5" />} title="No posts yet" description="Share the first insight with the community." action={<Link to="/create?type=post"><Button size="sm">Create a post</Button></Link>} />
        )}
      </section>
    </div>
  )
}
