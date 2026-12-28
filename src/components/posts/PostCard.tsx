import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Bookmark, Heart, Lightbulb, MessageCircle, MoreHorizontal, PartyPopper, Pencil, Share2, Trash2, Flag, ExternalLink, CheckCircle2 } from 'lucide-react'
import { Avatar, Card, Menu } from '@/components/ui'
import { CommentsSection } from './CommentsSection'
import { ReportDialog } from '@/components/common/ReportDialog'
import { ShareDialog } from '@/components/common/ShareDialog'
import {
  useDeletePost, useReactPost, useSavedLookup, useSharePost, useToggleSaved,
} from '@/hooks/queries'
import { useAuthor } from '@/hooks/useAuthor'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'
import { cn, formatRelativeTime, pluralize } from '@/lib/utils'
import type { Post, ReactionType } from '@/types'

const reactions: Array<{ type: ReactionType; label: string; icon: typeof Heart }> = [
  { type: 'like', label: 'Like', icon: Heart },
  { type: 'insightful', label: 'Insightful', icon: Lightbulb },
  { type: 'celebrate', label: 'Celebrate', icon: PartyPopper },
]

export function PostCard({ post, showComments = false, compact = false }: {
  post: Post
  showComments?: boolean
  compact?: boolean
}) {
  const { user: me } = useAuth()
  const { notify } = useToast()
  const navigate = useNavigate()
  const [current, setCurrent] = useState(post)
  const { data: author } = useAuthor(current.authorId)
  const react = useReactPost()
  const share = useSharePost()
  const remove = useDeletePost()
  const toggleSaved = useToggleSaved()
  const { isSaved } = useSavedLookup()
  const saved = isSaved('post', current.id)
  const [commentsOpen, setCommentsOpen] = useState(showComments)
  const [shareOpen, setShareOpen] = useState(false)
  const [reportOpen, setReportOpen] = useState(false)
  useEffect(() => setCurrent(post), [post])
  const isOwner = me?.id === current.authorId
  const totalReactions = Object.values(current.reactions).reduce((a, b) => a + b, 0)

  const handleDelete = async () => {
    if (!window.confirm('Delete this post? This cannot be undone.')) return
    try {
      await remove.mutateAsync(current.id)
      notify('Post deleted')
      if (window.location.pathname.includes(`/posts/${current.id}`)) navigate('/home')
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Could not delete post', 'error')
    }
  }

  return (
    <Card className={cn('editorial-frame overflow-hidden transition-[border-color,box-shadow] duration-200 hover:border-line-strong hover:shadow-elevated', compact && 'shadow-none hover:shadow-none')} aria-label={`Post by ${author?.fullName ?? 'member'}`}>
      {current.sponsored && (
        <div className="flex items-center gap-1.5 border-b border-dashed border-line-strong bg-paper px-5 py-1.5 text-[11px] font-medium text-muted">
          <span className="rounded bg-idea-soft px-1.5 py-0.5 font-semibold text-idea-ink">{current.sponsored.label}</span>
          <span>by {current.sponsored.sponsorName}</span>
        </div>
      )}
      <div className="p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <Link to={`/profile/${current.authorId}`} className="shrink-0">
            <Avatar name={author?.fullName ?? 'Member'} src={author?.avatarUrl} size="md" />
          </Link>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <Link to={`/profile/${current.authorId}`} className="truncate text-sm font-semibold text-ink hover:text-brand-ink hover:underline">
                    {author?.fullName ?? 'Member'}
                  </Link>
                  {author?.verified && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-brand" aria-label="Verified" />}
                </div>
                <p className="truncate text-xs text-muted">{author?.headline ?? 'Brainiac member'}</p>
                <p className="mt-0.5 font-mono text-2xs uppercase tracking-[0.08em] text-muted">
                  {formatRelativeTime(current.createdAt)} · {current.visibility === 'public' ? 'Public' : 'Connections only'}
                </p>
              </div>
              <Menu
                trigger={<MoreHorizontal className="h-5 w-5" />}
                items={[
                  ...(isOwner ? [
                    { label: 'Edit post', icon: <Pencil className="h-4 w-4" />, onClick: () => navigate(`/posts/${current.id}/edit`) },
                    { label: 'Delete post', icon: <Trash2 className="h-4 w-4" />, danger: true, onClick: handleDelete },
                  ] : []),
                  { label: 'Copy link', icon: <ExternalLink className="h-4 w-4" />, onClick: () => setShareOpen(true) },
                  ...(!isOwner ? [{ label: 'Report post', icon: <Flag className="h-4 w-4" />, danger: true, onClick: () => setReportOpen(true) }] : []),
                ]}
              />
            </div>
            <p className="mt-3 whitespace-pre-wrap text-[15px] leading-7 text-ink">{current.content}</p>
            {current.topics.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {current.topics.map((topic) => (
                  <Link key={topic} to={`/explore?q=${encodeURIComponent(topic)}`} className="rounded-full border border-line bg-elevated px-2.5 py-1 text-xs font-medium text-brand-ink hover:border-brand/25 hover:bg-brand-soft">#{topic.replace(/\s+/g, '')}</Link>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between section-rule pt-3 text-2xs font-mono uppercase tracking-[0.08em] text-muted">
          <span>{pluralize(totalReactions, 'reaction')}</span>
          <button type="button" onClick={() => setCommentsOpen((v) => !v)} className="hover:text-brand-ink hover:underline">
            {pluralize(current.commentCount, 'comment')}
          </button>
        </div>

        <div className="mt-2 flex items-center justify-between gap-1">
          <div className="flex flex-1 items-center gap-0.5">
            {reactions.map(({ type, label, icon: Icon }) => {
              const active = current.myReaction === type
              return (
                <button
                  key={type}
                  type="button"
                  aria-label={label}
                  aria-pressed={active}
                  title={label}
                  onClick={() => react.mutateAsync({ id: current.id, reaction: active ? null : type }).then(setCurrent).catch((e) => notify(e.message, 'error'))}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-control border px-2 py-2 text-xs font-medium transition-colors sm:px-2.5',
                    active ? 'border-brand/15 bg-brand-soft text-brand-ink' : 'border-transparent text-muted hover:bg-elevated hover:text-ink',
                  )}
                >
                  <Icon className={cn('h-4 w-4', active && type === 'like' && 'fill-current')} />
                  <span className="hidden sm:inline">{label}</span>
                  <span className="text-[11px]">{current.reactions[type]}</span>
                </button>
              )
            })}
          </div>
          <button
            type="button"
            onClick={() => setCommentsOpen((v) => !v)}
            aria-expanded={commentsOpen}
            aria-label="Comment"
            className="inline-flex items-center gap-1.5 rounded-control border border-transparent px-2 py-2 text-xs font-medium text-muted hover:bg-elevated hover:text-ink sm:px-2.5"
          >
            <MessageCircle className="h-4 w-4" /> <span className="hidden sm:inline">Comment</span>
          </button>
          <button
            type="button"
            onClick={() => setShareOpen(true)}
            aria-label="Share"
            className="inline-flex items-center gap-1.5 rounded-control border border-transparent px-2 py-2 text-xs font-medium text-muted hover:bg-elevated hover:text-ink sm:px-2.5"
          >
            <Share2 className="h-4 w-4" /> <span className="hidden sm:inline">Share</span>
          </button>
          <button
            type="button"
            aria-label={saved ? 'Remove from saved' : 'Save post'}
            aria-pressed={saved}
            onClick={() => toggleSaved.mutateAsync({ targetType: 'post', targetId: current.id, saved }).then(() => notify(saved ? 'Removed from saved' : 'Post saved')).catch((e) => notify(e.message, 'error'))}
            className={cn('inline-flex items-center gap-1.5 rounded-control border px-2 py-2 text-xs font-medium', saved ? 'border-brand/15 bg-brand-soft text-brand-ink' : 'border-transparent text-muted hover:bg-elevated hover:text-ink')}
          >
            <Bookmark className={cn('h-4 w-4', saved && 'fill-current')} />
          </button>
        </div>

        {commentsOpen && (
          <div className="mt-4 section-rule pt-4">
            <CommentsSection targetType="post" targetId={current.id} />
          </div>
        )}
      </div>
      <ShareDialog open={shareOpen} onClose={() => setShareOpen(false)} title="Share this post" path={`/posts/${current.id}`} onShared={() => share.mutate(current.id)} />
      <ReportDialog open={reportOpen} onClose={() => setReportOpen(false)} targetType="post" targetId={current.id} />
    </Card>
  )
}
