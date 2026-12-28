import { useNavigate, useParams, Link } from 'react-router-dom'
import { IdeaForm } from '@/components/ideas/IdeaForm'
import { useIdea } from '@/hooks/queries'
import { Card, Skeleton, Button, EmptyState } from '@/components/ui'
import { PageHeader } from '@/components/ui/page'
import { useAuth } from '@/context/AuthContext'

export default function EditIdeaPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { data: idea, isLoading } = useIdea(id)

  if (isLoading) return <Card className="editorial-frame p-6"><Skeleton className="h-6 w-48" /><Skeleton className="mt-4 h-24 w-full" /></Card>
  if (!idea) return <EmptyState title="Idea not found" description="This idea may have been removed." action={<Link to="/ideas"><Button variant="outline">Back</Button></Link>} />
  if (idea.creatorId !== user?.id) return <EmptyState title="You can’t edit this idea" description="Only the creator can edit an idea." action={<Link to={`/ideas/${idea.id}`}><Button variant="outline">View idea</Button></Link>} />

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="02 / Edit"
        title="Edit idea"
        description="Update your listing so collaborators see the latest details."
      />
      <IdeaForm idea={idea} onDone={(ideaId) => navigate(`/ideas/${ideaId}`)} onCancel={() => navigate(`/ideas/${idea.id}`)} />
    </div>
  )
}
