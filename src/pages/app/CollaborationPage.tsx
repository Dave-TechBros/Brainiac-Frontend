import { Link } from 'react-router-dom'
import { Handshake, ArrowRight } from 'lucide-react'
import { Button, EmptyState } from '@/components/ui'
import { PageHeader } from '@/components/ui/page'
import { useIdeas } from '@/hooks/queries'
import { useAuth } from '@/context/AuthContext'
import { IdeaCard } from '@/components/ideas/IdeaCard'

export default function CollaborationPage() {
  const { user } = useAuth()
  const ideas = useIdeas({ page: 1, pageSize: 50, sort: 'recommended' })
  const matches = (ideas.data?.items ?? []).filter((idea) => idea.creatorId !== user?.id && idea.requiredSkills.some((s) => user?.skills.includes(s))).slice(0, 6)
  const all = matches.length ? matches : (ideas.data?.items ?? []).filter((i) => i.creatorId !== user?.id).slice(0, 4)

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="02 / Workspace"
        title="Collaboration"
        description="Opportunities matched to your skills and the roles people are looking for."
      />

      <div className="soft-panel editorial-frame flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="eyebrow"><span className="inline-block h-1.5 w-1.5 rounded-full bg-signal" /> Build with others</p>
          <p className="mt-2 text-sm font-semibold text-ink">Have an idea that needs a team?</p>
          <p className="mt-1 text-sm text-muted">Publish it with the skills and collaboration types you need.</p>
        </div>
        <Link to="/ideas/new"><Button variant="idea">Publish an idea <ArrowRight className="h-4 w-4" /></Button></Link>
      </div>

      {all.length ? (
        <div className="space-y-4">
          <p className="eyebrow">Matched opportunities</p>
          {all.map((idea) => <IdeaCard key={idea.id} idea={idea} />)}
        </div>
      ) : (
        <EmptyState icon={<Handshake className="h-5 w-5" />} title="No collaborations yet" description="Add skills to your profile to improve recommendations." action={<Link to="/profile/edit"><Button size="sm" variant="outline">Update skills</Button></Link>} />
      )}
    </div>
  )
}
