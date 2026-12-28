import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, MessageCircle, Send, Trash2 } from 'lucide-react'
import { Avatar, Button, EmptyState, Spinner, Textarea } from '@/components/ui'
import { useComments, useCreateComment, useDeleteComment } from '@/hooks/queries'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'
import { commentSchema } from '@/lib/schemas'
import { formatRelativeTime } from '@/lib/utils'
import { userService } from '@/services'
import { useEffect } from 'react'
import type { User } from '@/types'

export function CommentsSection({ targetType, targetId }: { targetType: 'post' | 'idea'; targetId: string }) {
  const { user: me } = useAuth()
  const { notify } = useToast()
  const { data: comments, isLoading } = useComments(targetType, targetId)
  const create = useCreateComment(targetType, targetId)
  const remove = useDeleteComment(targetType, targetId)
  const [content, setContent] = useState('')
  const [error, setError] = useState('')
  const [authors, setAuthors] = useState<Record<string, User>>({})

  useEffect(() => {
    let active = true
    const ids = Array.from(new Set((comments ?? []).map((c) => c.authorId)))
    Promise.all(ids.map((id) => userService.getById(id).catch(() => null))).then((users) => {
      if (!active) return
      const map: Record<string, User> = {}
      for (const u of users) if (u) map[u.id] = u
      setAuthors(map)
    })
    return () => { active = false }
  }, [comments])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const parsed = commentSchema.safeParse({ content })
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Write a comment')
      return
    }
    try {
      await create.mutateAsync({ content: parsed.data.content })
      setContent('')
      setError('')
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Could not post comment', 'error')
    }
  }

  return (
    <div className="space-y-4">
      <form onSubmit={submit} className="flex items-start gap-2.5">
        {me && <Avatar name={me.fullName} src={me.avatarUrl} size="sm" />}
        <div className="flex-1">
          <Textarea
            value={content}
            onChange={(e) => { setContent(e.target.value); if (error) setError('') }}
            placeholder="Add a thoughtful comment..."
            className="min-h-[72px]"
            aria-label="Write a comment"
          />
          {error && <p className="field-error" role="alert">{error}</p>}
          <div className="mt-2 flex justify-end">
            <Button type="submit" size="sm" loading={create.isPending}><Send className="h-3.5 w-3.5" /> Comment</Button>
          </div>
        </div>
      </form>

      {isLoading ? (
        <div className="flex justify-center py-4"><Spinner /></div>
      ) : !comments?.length ? (
        <EmptyState icon={<MessageCircle className="h-5 w-5" />} title="No comments yet" description="Start the conversation with a question or perspective." />
      ) : (
        <ul className="space-y-3">
          {comments.map((comment) => {
            const author = authors[comment.authorId]
            return (
              <li key={comment.id} className="flex items-start gap-2.5">
                <Link to={`/profile/${comment.authorId}`}><Avatar name={author?.fullName ?? 'Member'} src={author?.avatarUrl} size="xs" /></Link>
                <div className="min-w-0 flex-1 rounded-panel border border-line bg-paper px-3 py-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <Link to={`/profile/${comment.authorId}`} className="truncate text-xs font-semibold text-ink hover:underline">{author?.fullName ?? 'Member'}</Link>
                      <span className="text-[11px] text-muted">{formatRelativeTime(comment.createdAt)}</span>
                    </div>
                    {comment.authorId === me?.id && (
                      <button type="button" onClick={() => remove.mutateAsync(comment.id).catch(() => notify('Could not delete comment', 'error'))} className="text-muted hover:text-danger" aria-label="Delete comment">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-ink">{comment.content}</p>
                  <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-muted"><Heart className="h-3 w-3" /> {comment.likes}</span>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
