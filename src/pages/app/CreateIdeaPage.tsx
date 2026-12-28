import { useNavigate } from 'react-router-dom'
import { PageHeader } from '@/components/ui/page'
import { IdeaForm } from '@/components/ideas/IdeaForm'

export default function CreateIdeaPage() {
  const navigate = useNavigate()
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="01 / Publish"
        title="Publish an idea"
        description="Add a structured opportunity to the Brainiac marketplace."
      />
      <IdeaForm onDone={(id) => navigate(`/ideas/${id}`)} onCancel={() => navigate('/ideas')} />
    </div>
  )
}
