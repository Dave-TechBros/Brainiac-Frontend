import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { PostCard } from '@/components/posts/PostCard'
import { usePost } from '@/hooks/queries'
import { Card, Skeleton, EmptyState, Button } from '@/components/ui'

export default function PostDetailsPage() {
  const { id = '' } = useParams()
  const { data: post, isLoading } = usePost(id)

  if (isLoading) return <Card className="editorial-frame p-6 space-y-3"><Skeleton className="h-10 w-10 rounded-full" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-4/5" /></Card>
  if (!post) return <EmptyState title="Post not found" description="This post may have been removed." action={<Link to="/home"><Button variant="outline">Go home</Button></Link>} />

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 section-rule pb-3">
        <Link to="/home" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink"><ArrowLeft className="h-4 w-4" /> Back to feed</Link>
        <span className="eyebrow">Post / discussion</span>
      </div>
      <PostCard post={post} showComments />
    </div>
  )
}
