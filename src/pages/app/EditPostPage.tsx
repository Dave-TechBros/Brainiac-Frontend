import { Link, useNavigate, useParams } from 'react-router-dom'
import { PostComposer } from '@/components/posts/PostComposer'
import { usePost } from '@/hooks/queries'
import { Card, Skeleton, EmptyState, Button } from '@/components/ui'
import { PageHeader } from '@/components/ui/page'
import { useAuth } from '@/context/AuthContext'

export default function EditPostPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { data: post, isLoading } = usePost(id)

  if (isLoading) return <Card className="editorial-frame p-6"><Skeleton className="h-6 w-48" /><Skeleton className="mt-4 h-24 w-full" /></Card>
  if (!post) return <EmptyState title="Post not found" description="This post may have been removed." action={<Link to="/home"><Button variant="outline">Back</Button></Link>} />
  if (post.authorId !== user?.id) return <EmptyState title="You can’t edit this post" description="Only the author can edit a post." action={<Link to={`/posts/${post.id}`}><Button variant="outline">View post</Button></Link>} />

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="02 / Edit"
        title="Edit post"
        description="Make changes to your post."
      />
      <PostComposer post={post} onDone={() => navigate(`/posts/${post.id}`)} onCancel={() => navigate(`/posts/${post.id}`)} />
    </div>
  )
}
