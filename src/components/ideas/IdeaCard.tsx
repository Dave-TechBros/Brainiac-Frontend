import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Bookmark, MapPin, MessageSquare, Users, Briefcase, TrendingUp, MoreHorizontal, Pencil, Trash2, Flag, Share2, Eye, Banknote } from 'lucide-react'
import { Avatar, Badge, Button, Card, Menu } from '@/components/ui'
import { ReportDialog } from '@/components/common/ReportDialog'
import { ShareDialog } from '@/components/common/ShareDialog'
import { useAuthor } from '@/hooks/useAuthor'
import { useDeleteIdea, useSavedLookup, useToggleSaved } from '@/hooks/queries'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'
import { cn, formatNaira, formatRelativeTime, pluralize } from '@/lib/utils'
import { COLLABORATION_TYPES, DEVELOPMENT_STAGES } from '@/data/nigeria'
import type { Idea } from '@/types'

const stageMap = Object.fromEntries(DEVELOPMENT_STAGES.map((s) => [s.value, s.label]))
const collabMap = Object.fromEntries(COLLABORATION_TYPES.map((c) => [c.value, c.label]))

export function IdeaCard({ idea }: { idea: Idea }) {
  const { user: me } = useAuth()
  const { notify } = useToast()
  const navigate = useNavigate()
  const { data: creator } = useAuthor(idea.creatorId)
  const { isSaved } = useSavedLookup()
  const toggleSaved = useToggleSaved()
  const deleteIdea = useDeleteIdea()
  const saved = isSaved('idea', idea.id)
  const [reportOpen, setReportOpen] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)
  const isOwner = me?.id === idea.creatorId

  const handleDelete = async () => {
    if (!window.confirm('Delete this idea? This cannot be undone.')) return
    try {
      await deleteIdea.mutateAsync(idea.id)
      notify('Idea deleted')
      if (window.location.pathname.includes(`/ideas/${idea.id}`)) navigate('/ideas')
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Could not delete idea', 'error')
    }
  }

  return (
    <Card className="editorial-frame overflow-hidden border-l-2 border-l-brand/30 transition-[border-color,box-shadow] duration-200 hover:border-line-strong hover:shadow-elevated">
      {idea.sponsored && (
        <div className="flex items-center gap-1.5 border-b border-dashed border-line-strong bg-idea-soft/40 px-5 py-1.5 text-[11px] font-medium text-muted">
          <span className="rounded bg-idea-soft px-1.5 py-0.5 font-semibold text-idea-ink">{idea.sponsored.label}</span>
          <span>by {idea.sponsored.sponsorName}</span>
        </div>
      )}
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Badge tone="idea">{idea.category}</Badge>
              <Badge tone="neutral">{stageMap[idea.stage]}</Badge>
              {idea.status === 'in_discussion' && <Badge tone="success">In discussion</Badge>}
              {idea.status === 'closed' && <Badge tone="neutral">Closed</Badge>}
            </div>
            <Link to={`/ideas/${idea.id}`} className="block text-[17px] font-semibold leading-snug tracking-tight text-ink hover:text-brand-ink">
              {idea.title}
            </Link>
            <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{idea.description}</p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              aria-label={saved ? 'Remove from saved ideas' : 'Save idea'}
              aria-pressed={saved}
              onClick={() => toggleSaved.mutateAsync({ targetType: 'idea', targetId: idea.id, saved }).then(() => notify(saved ? 'Removed from saved' : 'Idea saved')).catch((e) => notify(e.message, 'error'))}
              className={cn('rounded-control p-2', saved ? 'text-brand-ink bg-brand-soft' : 'text-muted hover:bg-elevated hover:text-ink')}
            >
              <Bookmark className={cn('h-4.5 w-4.5', saved && 'fill-current')} />
            </button>
            <Menu
              trigger={<MoreHorizontal className="h-5 w-5" />}
              items={[
                ...(isOwner ? [
                  { label: 'Edit idea', icon: <Pencil className="h-4 w-4" />, onClick: () => navigate(`/ideas/${idea.id}/edit`) },
                  { label: 'Delete idea', icon: <Trash2 className="h-4 w-4" />, danger: true, onClick: handleDelete },
                ] : []),
                { label: 'Share', icon: <Share2 className="h-4 w-4" />, onClick: () => setShareOpen(true) },
                ...(!isOwner ? [{ label: 'Report idea', icon: <Flag className="h-4 w-4" />, danger: true, onClick: () => setReportOpen(true) }] : []),
              ]}
            />
          </div>
        </div>

        <div className="mt-4 section-rule flex items-center gap-3 pt-3">
          <Link to={`/profile/${idea.creatorId}`} className="flex min-w-0 items-center gap-2.5">
            <Avatar name={creator?.fullName ?? 'Creator'} src={creator?.avatarUrl} size="xs" />
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-ink">{creator?.fullName ?? 'Creator'}</p>
              <p className="truncate text-[11px] text-muted">{creator?.headline ?? 'Brainiac member'}</p>
            </div>
          </Link>
          <span className="ml-auto shrink-0 font-mono text-2xs text-muted">{formatRelativeTime(idea.createdAt)}</span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 rounded-panel border border-line bg-paper p-3 text-xs text-muted sm:grid-cols-4">
          <div className="flex items-center gap-1.5"><Briefcase className="h-3.5 w-3.5" /><span className="truncate">{idea.industry}</span></div>
          <div className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /><span className="truncate">{idea.location ? `${idea.location.city}, ${idea.location.state}` : 'Remote / Nigeria'}</span></div>
          <div className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5" /><span className="truncate">{idea.collaborationTypes.map((c) => collabMap[c]).slice(0, 2).join(', ')}</span></div>
          <div className="flex items-center gap-1.5">{idea.fundingNeeded ? <><Banknote className="h-3.5 w-3.5" /><span>{formatNaira(idea.fundingNeeded.amount, true)} needed</span></> : <><Eye className="h-3.5 w-3.5" /><span>{pluralize(idea.views, 'view')}</span></>}</div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {idea.requiredSkills.slice(0, 4).map((skill) => (
            <span key={skill} className="rounded-control border border-line bg-elevated px-2 py-1 text-[11px] font-medium text-muted">{skill}</span>
          ))}
          {idea.requiredSkills.length > 4 && <span className="px-1 py-1 text-[11px] text-muted">+{idea.requiredSkills.length - 4}</span>}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 section-rule pt-4">
          <Link to={`/ideas/${idea.id}`}>
            <Button size="sm" variant="outline"><TrendingUp className="h-3.5 w-3.5" /> View details</Button>
          </Link>
          {!isOwner && creator && (
            <Button size="sm" onClick={() => navigate(`/ideas/${idea.id}?contact=1`)}><MessageSquare className="h-3.5 w-3.5" /> Contact / Collaborate</Button>
          )}
          {isOwner && (
            <Link to={`/ideas/${idea.id}/edit`}><Button size="sm" variant="secondary"><Pencil className="h-3.5 w-3.5" /> Edit</Button></Link>
          )}
          <span className="ml-auto text-[11px] text-muted">{pluralize(idea.saves, 'save')}</span>
        </div>
      </div>
      <ShareDialog open={shareOpen} onClose={() => setShareOpen(false)} title={idea.title} path={`/ideas/${idea.id}`} />
      <ReportDialog open={reportOpen} onClose={() => setReportOpen(false)} targetType="idea" targetId={idea.id} />
    </Card>
  )
}
