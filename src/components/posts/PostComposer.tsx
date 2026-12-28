import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ImagePlus, Link2, X } from 'lucide-react'
import { Button, Card, Field, Select, Textarea } from '@/components/ui'
import { TRENDING_TOPICS } from '@/data/nigeria'
import { postSchema } from '@/lib/schemas'
import { useCreatePost, useUpdatePost } from '@/hooks/queries'
import { useToast } from '@/context/ToastContext'
import type { MediaAttachment, Post } from '@/types'

type FormValues = { content: string; topicsText: string; visibility: 'public' | 'connections' }

export function PostComposer({ post, onDone, onCancel }: {
  post?: Post
  onDone?: () => void
  onCancel?: () => void
}) {

  const { notify } = useToast()
  const create = useCreatePost()
  const update = useUpdatePost()
  const [media, setMedia] = useState<MediaAttachment[]>(post?.media ?? [])
  const [mediaUrl, setMediaUrl] = useState('')

  const form = useForm<FormValues>({
    resolver: zodResolver(postSchema.omit({ topics: true }).extend({ topicsText: z.string() })),
    defaultValues: {
      content: post?.content ?? '',
      topicsText: post?.topics.join(', ') ?? '',
      visibility: post?.visibility ?? 'public',
    },
  })

  const addMedia = () => {
    const url = mediaUrl.trim()
    if (!/^https?:\/\//i.test(url)) {
      notify('Enter a valid image or file URL starting with https://', 'error')
      return
    }
    setMedia((prev) => [...prev, { id: `att-${Date.now()}`, url, name: url.split('/').pop() || 'Attachment', type: /image|jpg|png|webp|gif/i.test(url) ? 'image' : 'file' }])
    setMediaUrl('')
  }

  const onSubmit = form.handleSubmit(async (values) => {
    const topics = values.topicsText.split(',').map((t) => t.trim().replace(/^#/, '')).filter(Boolean).slice(0, 5)
    const payload = { content: values.content, topics, visibility: values.visibility, media }
    try {
      if (post) {
        await update.mutateAsync({ id: post.id, patch: payload })
        notify('Post updated')
      } else {
        await create.mutateAsync(payload)
        notify('Post published')
      }
      form.reset()
      setMedia([])
      onDone?.()
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Could not publish post', 'error')
    }
  })

  return (
    <Card className="editorial-frame p-4 sm:p-5">
      <form onSubmit={onSubmit}>
      <div className="mb-3 flex items-end justify-between gap-3">
        <div>
          <p className="eyebrow">{post ? 'Update entry' : 'New entry'}</p>
          <h2 className="section-title mt-1.5">{post ? 'Edit post' : 'Create a post'}</h2>
        </div>
        <span className="font-mono text-2xs text-muted">{form.watch('content').length} / 3000</span>
      </div>
      <Textarea
        placeholder="Share a thought, professional insight or lesson learned..."
        className="min-h-[140px]"
        aria-label="Post content"
        {...form.register('content')}
      />
      {form.formState.errors.content && <p className="field-error" role="alert">{form.formState.errors.content.message}</p>}

      {media.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {media.map((item) => (
            <div key={item.id} className="flex items-center gap-2 rounded-lg border border-line bg-elevated px-2.5 py-1.5 text-xs">
              {item.type === 'image' ? <ImagePlus className="h-3.5 w-3.5 text-brand" /> : <Link2 className="h-3.5 w-3.5 text-brand" />}
              <span className="max-w-[180px] truncate">{item.name}</span>
              <button type="button" onClick={() => setMedia((prev) => prev.filter((m) => m.id !== item.id))} aria-label="Remove attachment"><X className="h-3.5 w-3.5 text-muted" /></button>
            </div>
          ))}
        </div>
      )}

      <div className="mt-3 flex gap-2">
        <input value={mediaUrl} onChange={(e) => setMediaUrl(e.target.value)} placeholder="Attach an image or file URL (optional)" className="field-input flex-1" aria-label="Attachment URL" />
        <Button type="button" variant="outline" size="md" onClick={addMedia}>Attach</Button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Field label="Topics" htmlFor="post-topics" hint="Comma separated, up to 5" error={form.formState.errors.topicsText?.message}>
          <input id="post-topics" list="brainiac-topics" className="field-input" placeholder="Fintech, Small Business" {...form.register('topicsText')} />
          <datalist id="brainiac-topics">{TRENDING_TOPICS.map((t) => <option key={t} value={t} />)}</datalist>
        </Field>
        <Field label="Visibility">
          <Select {...form.register('visibility')}>
            <option value="public">Public — everyone on Brainiac</option>
            <option value="connections">Connections only</option>
          </Select>
        </Field>
      </div>

      <div className="mt-4 flex items-center justify-end gap-2 section-rule pt-4">
        {onCancel && <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>}
        <Button type="submit" loading={create.isPending || update.isPending}>{post ? 'Save changes' : 'Publish post'}</Button>
      </div>
      </form>
    </Card>
  )
}
