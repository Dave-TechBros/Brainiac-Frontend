import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Bookmark, MapPin, Share2, Flag, Pencil, Trash2, Users, Target, Lightbulb, Wrench, Calendar, Send } from 'lucide-react'
import { Avatar, Badge, Button, Card, EmptyState, Skeleton, Textarea } from '@/components/ui'
import { CommentsSection } from '@/components/posts/CommentsSection'
import { ReportDialog } from '@/components/common/ReportDialog'
import { ShareDialog } from '@/components/common/ShareDialog'
import { useAuthor } from '@/hooks/useAuthor'
import { useDeleteIdea, useIdea, useSavedLookup, useSetIdeaStatus, useStartConversation, useToggleSaved } from '@/hooks/queries'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'
import { ideaService } from '@/services'
import { cn, formatDate, formatNaira, pluralize } from '@/lib/utils'
import { COLLABORATION_TYPES, DEVELOPMENT_STAGES } from '@/data/nigeria'

const stageLabel = Object.fromEntries(DEVELOPMENT_STAGES.map((s) => [s.value, s.label]))
const collabLabel = Object.fromEntries(COLLABORATION_TYPES.map((c) => [c.value, c.label]))

export default function IdeaDetailsPage() {
  const { id = '' } = useParams()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { user: me } = useAuth()
  const { notify } = useToast()
  const { data: idea, isLoading } = useIdea(id)
  const { data: creator } = useAuthor(idea?.creatorId ?? '')
  const { isSaved } = useSavedLookup()
  const toggleSaved = useToggleSaved()
  const deleteIdea = useDeleteIdea()
  const setStatus = useSetIdeaStatus()
  const startConversation = useStartConversation()
  const [reportOpen, setReportOpen] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)
  const [contactOpen, setContactOpen] = useState(params.get('contact') === '1')
  const [message, setMessage] = useState('')

  useEffect(() => { if (id) ideaService.incrementView(id).catch(() => undefined) }, [id])

  if (isLoading) return <div className="space-y-5"><Skeleton className="h-8 w-48" /><Card className="editorial-frame p-6 space-y-3"><Skeleton className="h-6 w-3/4" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-5/6" /></Card></div>
  if (!idea) return <EmptyState title="Idea not found" description="This idea may have been removed." action={<Link to="/ideas"><Button variant="outline">Back to ideas</Button></Link>} />

  const saved = isSaved('idea', idea.id)
  const isOwner = me?.id === idea.creatorId

  const sendMessage = async () => {
    if (!message.trim()) { notify('Write a short message first', 'error'); return }
    try {
      const conversation = await startConversation.mutateAsync({ recipientId: idea.creatorId, ideaId: idea.id, body: message.trim() })
      notify('Message sent')
      navigate(`/messages/${conversation.id}`)
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Could not send message', 'error')
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 section-rule pb-3">
        <Link to="/ideas" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink"><ArrowLeft className="h-4 w-4" /> Back to Ideas Marketplace</Link>
        <span className="eyebrow">Opportunity / {idea.category}</span>
      </div>

      <Card className="editorial-frame overflow-hidden">
        {idea.sponsored && (
          <div className="flex items-center gap-1.5 border-b border-dashed border-line-strong bg-idea-soft/40 px-5 py-2 text-xs text-muted">
            <span className="rounded bg-idea-soft px-1.5 py-0.5 font-semibold text-idea-ink">Sponsored</span>
            <span>by {idea.sponsored.sponsorName}</span>
          </div>
        )}
        <div className="p-5 sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="min-w-0 flex-1">
              <p className="eyebrow"><span className="inline-block h-1.5 w-1.5 rounded-full bg-signal" /> Structured opportunity</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Badge tone="idea">{idea.category}</Badge>
                <Badge tone="neutral">{stageLabel[idea.stage]}</Badge>
                <Badge tone={idea.status === 'open' ? 'success' : 'neutral'}>{idea.status === 'in_discussion' ? 'In discussion' : idea.status === 'closed' ? 'Closed' : 'Open'}</Badge>
                {idea.remoteFriendly && <Badge tone="brand">Remote friendly</Badge>}
              </div>
              <h1 className="section-heading mt-4">{idea.title}</h1>
              <p className="mt-4 max-w-3xl text-base leading-7 text-muted">{idea.description}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <Button variant={saved ? 'secondary' : 'outline'} onClick={() => toggleSaved.mutateAsync({ targetType: 'idea', targetId: idea.id, saved }).then(() => notify(saved ? 'Removed from saved' : 'Idea saved'))}>
                <Bookmark className={cn('h-4 w-4', saved && 'fill-current')} /> {saved ? 'Saved' : 'Save'}
              </Button>
              <Button variant="outline" onClick={() => setShareOpen(true)}><Share2 className="h-4 w-4" /> Share</Button>
              {!isOwner && <Button variant="outline" onClick={() => setReportOpen(true)}><Flag className="h-4 w-4" /> Report</Button>}
              {isOwner && <Link to={`/ideas/${idea.id}/edit`}><Button variant="outline"><Pencil className="h-4 w-4" /> Edit</Button></Link>}
              {isOwner && <Button variant="danger" onClick={async () => { if (window.confirm('Delete this idea?')) { await deleteIdea.mutateAsync(idea.id); notify('Idea deleted'); navigate('/ideas') } }}><Trash2 className="h-4 w-4" /> Delete</Button>}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 section-rule pt-4 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" />{idea.location ? `${idea.location.city}, ${idea.location.state}, Nigeria` : 'Nigeria / Remote'}</span>
            <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4" />Published {formatDate(idea.createdAt)}</span>
            <span>{pluralize(idea.views, 'view')}</span>
            <span>{pluralize(idea.saves, 'save')}</span>
          </div>
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-4">
          <Card className="editorial-frame p-5">
            <p className="eyebrow">01 / Problem</p>
            <div className="mt-2 flex items-center gap-2 text-brand-ink"><Target className="h-4 w-4" /><h2 className="section-title">Problem being solved</h2></div>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-muted">{idea.problem}</p>
          </Card>
          <Card className="editorial-frame p-5">
            <p className="eyebrow">02 / Solution</p>
            <div className="mt-2 flex items-center gap-2 text-brand-ink"><Lightbulb className="h-4 w-4" /><h2 className="section-title">Proposed solution</h2></div>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-muted">{idea.solution}</p>
          </Card>
          <Card className="editorial-frame p-5">
            <p className="eyebrow">03 / Audience</p>
            <div className="mt-2 flex items-center gap-2 text-brand-ink"><Users className="h-4 w-4" /><h2 className="section-title">Target audience</h2></div>
            <p className="mt-3 text-sm leading-7 text-muted">{idea.targetAudience}</p>
          </Card>
          <Card className="editorial-frame p-5">
            <p className="eyebrow">04 / Collaboration</p>
            <div className="mt-2 flex items-center gap-2 text-brand-ink"><Wrench className="h-4 w-4" /><h2 className="section-title">Collaboration needed</h2></div>
            <div className="mt-3 flex flex-wrap gap-2">
              {idea.collaborationTypes.map((type) => <Badge key={type} tone="brand">{collabLabel[type]}</Badge>)}
            </div>
            <p className="mt-4 text-sm font-medium text-ink">Skills required</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {idea.requiredSkills.map((skill) => <span key={skill} className="rounded-control border border-line bg-paper px-2.5 py-1.5 text-xs font-medium text-muted">{skill}</span>)}
            </div>
          </Card>

          <Card className="editorial-frame p-5">
            <p className="eyebrow">05 / Discussion</p>
            <h2 className="section-title mt-2">Discussion</h2>
            <p className="mt-1 text-sm text-muted">Ask questions or share a perspective. Keep it constructive.</p>
            <div className="mt-4 section-rule pt-4">
              <CommentsSection targetType="idea" targetId={idea.id} />
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="editorial-frame p-5">
            <p className="eyebrow">Creator</p>
            {creator && (
              <div className="mt-3">
                <Link to={`/profile/${creator.id}`} className="flex items-center gap-3">
                  <Avatar name={creator.fullName} src={creator.avatarUrl} size="md" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">{creator.fullName}</p>
                    <p className="line-clamp-2 text-xs text-muted">{creator.headline}</p>
                  </div>
                </Link>
                <p className="mt-3 text-xs text-muted">{creator.location.city}, {creator.location.state}</p>
                <Link to={`/profile/${creator.id}`} className="mt-3 inline-flex text-sm font-semibold text-brand-ink hover:underline">View profile</Link>
              </div>
            )}
          </Card>

          <Card className="editorial-frame p-5">
            <p className="eyebrow">Opportunity details</p>
            <dl className="mt-4 space-y-0 text-sm">
              <div className="flex justify-between gap-4 border-b border-dashed border-line py-2.5"><dt className="text-muted">Industry</dt><dd className="text-right font-medium text-ink">{idea.industry}</dd></div>
              <div className="flex justify-between gap-4 border-b border-dashed border-line py-2.5"><dt className="text-muted">Stage</dt><dd className="text-right font-medium text-ink">{stageLabel[idea.stage]}</dd></div>
              <div className="flex justify-between gap-4 border-b border-dashed border-line py-2.5"><dt className="text-muted">Status</dt><dd className="text-right font-medium text-ink capitalize">{idea.status.replace('_', ' ')}</dd></div>
              <div className="flex justify-between gap-4 py-2.5"><dt className="text-muted">Funding need</dt><dd className="text-right font-medium text-ink">{idea.fundingNeeded ? formatNaira(idea.fundingNeeded.amount) : 'Not specified'}</dd></div>
            </dl>
            {isOwner && (
              <div className="mt-4 section-rule pt-4">
                <label className="field-label">Update status</label>
                <select className="field-input" value={idea.status} onChange={(e) => setStatus.mutateAsync({ id: idea.id, status: e.target.value as 'open' | 'in_discussion' | 'closed' }).then(() => notify('Status updated'))}>
                  <option value="open">Open</option>
                  <option value="in_discussion">In discussion</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
            )}
          </Card>

          {!isOwner && (
            <div className="soft-panel editorial-frame p-5">
              <p className="eyebrow"><span className="inline-block h-1.5 w-1.5 rounded-full bg-signal" /> Start a conversation</p>
              <p className="mt-3 text-sm font-semibold text-ink">Interested in this idea?</p>
              <p className="mt-1 text-xs leading-5 text-muted">Send a message to discuss collaboration, roles and next steps. Agreements happen directly between users.</p>
              {contactOpen ? (
                <div className="mt-4 space-y-3">
                  <Textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder={`Hi ${creator?.fullName?.split(' ')[0] ?? ''}, I'm interested in this idea because...`} aria-label="Message to creator" />
                  <div className="flex gap-2">
                    <Button size="sm" onClick={sendMessage} loading={startConversation.isPending}><Send className="h-3.5 w-3.5" /> Send message</Button>
                    <Button size="sm" variant="outline" onClick={() => setContactOpen(false)}>Cancel</Button>
                  </div>
                </div>
              ) : (
                <Button className="mt-4" fullWidth onClick={() => setContactOpen(true)}><Send className="h-4 w-4" /> Contact / Collaborate</Button>
              )}
            </div>
          )}

          <div className="rounded-card border border-warning/30 bg-warning-soft/50 px-4 py-3 text-xs leading-5 text-ink">
            <span className="font-semibold">Important:</span> Brainiac does not verify claims, protect intellectual property automatically, or guarantee funding. Do your own due diligence.
          </div>
        </div>
      </div>

      <ShareDialog open={shareOpen} onClose={() => setShareOpen(false)} title={idea.title} path={`/ideas/${idea.id}`} />
      <ReportDialog open={reportOpen} onClose={() => setReportOpen(false)} targetType="idea" targetId={idea.id} />
    </div>
  )
}
