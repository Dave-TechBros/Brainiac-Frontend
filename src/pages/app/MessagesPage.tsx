import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Send, MessageSquare } from 'lucide-react'
import { Avatar, Button, Card, EmptyState, Input, Skeleton } from '@/components/ui'
import { PageHeader } from '@/components/ui/page'
import { useAuth } from '@/context/AuthContext'
import { useConversation, useConversations, useMarkConversationRead, useSendMessage, useUsers } from '@/hooks/queries'
import { cn, formatRelativeTime, formatShortTime } from '@/lib/utils'

export default function MessagesPage() {
  const { conversationId } = useParams()
  const navigate = useNavigate()
  const { user: me } = useAuth()
  const { data: conversations, isLoading } = useConversations()
  const { data: thread } = useConversation(conversationId)
  const { data: users } = useUsers()
  const send = useSendMessage()
  const markRead = useMarkConversationRead()
  const [draft, setDraft] = useState('')
  const [filter, setFilter] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)

  const userMap = useMemo(() => new Map((users ?? []).map((u) => [u.id, u])), [users])

  useEffect(() => {
    if (conversationId) markRead.mutate(conversationId)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [conversationId, thread?.messages.length])

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [thread?.messages.length, conversationId])

  const list = (conversations ?? []).filter((c) => {
    if (!filter.trim()) return true
    const other = c.participantIds.find((id) => id !== me?.id)
    const person = other ? userMap.get(other) : null
    return person?.fullName.toLowerCase().includes(filter.toLowerCase())
  })

  const activeOtherId = thread?.conversation.participantIds.find((id) => id !== me?.id)
  const activeOther = activeOtherId ? userMap.get(activeOtherId) : null

  const onSend = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft.trim() || !conversationId) return
    try {
      await send.mutateAsync({ conversationId, body: draft.trim() })
      setDraft('')
    } catch {
      // handled by mutation state/toast in other flows; keep minimal here
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="01 / Inbox"
        title="Messages"
        description="Connect and follow up on opportunities."
      />

      <Card className="editorial-frame overflow-hidden shadow-card">
        <div className="grid min-h-[520px] lg:min-h-[620px] lg:grid-cols-[320px_minmax(0,1fr)]">
          <div className={cn('border-r border-line bg-paper/40', conversationId ? 'hidden lg:block' : 'block')}>
            <div className="border-b border-dashed border-line-strong p-3">
              <Input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Search conversations" aria-label="Search conversations" />
            </div>
            <div className="max-h-[52vh] overflow-y-auto lg:max-h-[560px]">
              {isLoading ? (
                <div className="space-y-3 p-4">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="flex gap-3"><Skeleton className="h-10 w-10 rounded-full" /><div className="flex-1 space-y-2"><Skeleton className="h-3 w-2/3" /><Skeleton className="h-3 w-full" /></div></div>)}</div>
              ) : list.length ? (
                list.map((c) => {
                  const otherId = c.participantIds.find((id) => id !== me?.id)
                  const other = otherId ? userMap.get(otherId) : null
                  const active = c.id === conversationId
                  const unread = c.lastMessage && c.lastMessage.senderId !== me?.id && !c.lastMessage.readAt
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => navigate(`/messages/${c.id}`)}
                      className={cn('flex w-full items-start gap-3 border-b border-line px-4 py-3.5 text-left transition-colors hover:bg-elevated', active && 'bg-brand-soft/50 shadow-[inset_3px_0_0_rgb(var(--brand))]')}
                    >
                      <Avatar name={other?.fullName ?? 'Member'} src={other?.avatarUrl} size="sm" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className={cn('truncate text-sm', unread ? 'font-semibold text-ink' : 'font-medium text-ink')}>{other?.fullName ?? 'Member'}</p>
                          <span className="shrink-0 font-mono text-2xs text-muted">{formatRelativeTime(c.updatedAt)}</span>
                        </div>
                        <p className={cn('mt-0.5 truncate text-xs', unread ? 'font-medium text-ink' : 'text-muted')}>{c.lastMessage?.body ?? 'No messages yet'}</p>
                      </div>
                      {unread && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-signal" aria-label="Unread" />}
                    </button>
                  )
                })
              ) : (
                <div className="p-6 text-sm text-muted">No conversations found.</div>
              )}
            </div>
          </div>

          <div className={cn('flex min-w-0 flex-col bg-surface', conversationId ? 'flex' : 'hidden lg:flex')}>
            {conversationId && thread ? (
              <>
                <div className="flex items-center gap-3 border-b border-dashed border-line-strong px-4 py-3">
                  <button type="button" className="rounded-control p-1.5 text-muted hover:bg-elevated lg:hidden" onClick={() => navigate('/messages')} aria-label="Back to conversations">
                    <ArrowLeft className="h-5 w-5" />
                  </button>
                  {activeOther && <Link to={`/profile/${activeOther.id}`} className="flex min-w-0 items-center gap-3">
                    <Avatar name={activeOther.fullName} src={activeOther.avatarUrl} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink">{activeOther.fullName}</p>
                      <p className="truncate text-xs text-muted">{activeOther.headline}</p>
                    </div>
                  </Link>}
                </div>

                <div className="min-h-[280px] flex-1 space-y-3 overflow-y-auto bg-canvas/40 px-4 py-4">
                  {thread.messages.map((msg) => {
                    const mine = msg.senderId === me?.id
                    return (
                      <div key={msg.id} className={cn('flex', mine ? 'justify-end' : 'justify-start')}>
                        <div className={cn('max-w-[85%] rounded-panel px-3.5 py-2.5 shadow-sm sm:max-w-[72%]', mine ? 'rounded-br-sm bg-brand text-white' : 'rounded-bl-sm border border-line bg-surface text-ink')}>
                          <p className="whitespace-pre-wrap text-sm leading-6">{msg.body}</p>
                          <p className={cn('mt-1 font-mono text-[10px]', mine ? 'text-white/75' : 'text-muted')}>
                            {formatShortTime(msg.createdAt)} {mine && (msg.readAt ? '· Read' : '· Sent')}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                  <div ref={bottomRef} />
                </div>

                <form onSubmit={onSend} className="border-t border-dashed border-line-strong p-3">
                  <div className="flex items-end gap-2">
                    <textarea
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void onSend(e) } }}
                      placeholder="Write a message..."
                      rows={1}
                      className="field-input min-h-[44px] resize-none py-2.5"
                      aria-label="Message"
                    />
                    <Button type="submit" loading={send.isPending} disabled={!draft.trim()} aria-label="Send message">
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="mt-2 text-[11px] text-muted">Press Enter to send, Shift+Enter for a new line.</p>
                </form>
              </>
            ) : (
              <div className="flex flex-1 items-center justify-center p-8">
                <EmptyState icon={<MessageSquare className="h-5 w-5" />} title="Select a conversation" description="Choose a conversation from the list or start one from a profile or idea." />
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  )
}
