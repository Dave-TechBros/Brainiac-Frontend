import { useNavigate, useSearchParams } from 'react-router-dom'
import { PenSquare, Lightbulb } from 'lucide-react'
import { PageHeader } from '@/components/ui/page'
import { PostComposer } from '@/components/posts/PostComposer'
import { cn } from '@/lib/utils'

export default function CreatePostPage() {
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const type = params.get('type') === 'idea' ? 'idea' : 'post'

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="01 / Create"
        title="Create"
        description="Share an insight or publish a structured business idea."
      />

      <div className="soft-panel editorial-frame p-2">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setParams({ type: 'post' })}
            className={cn(
              'flex items-center justify-center gap-2 rounded-control border px-4 py-3 text-sm font-semibold transition-colors',
              type === 'post' ? 'border-brand/20 bg-brand-soft text-brand-ink' : 'border-transparent text-muted hover:bg-elevated',
            )}
          >
            <PenSquare className="h-4 w-4" /> Create Post
          </button>
          <button
            type="button"
            onClick={() => navigate('/ideas/new')}
            className={cn(
              'flex items-center justify-center gap-2 rounded-control border px-4 py-3 text-sm font-semibold transition-colors',
              type === 'idea' ? 'border-idea/20 bg-idea-soft text-idea-ink' : 'border-transparent text-muted hover:bg-elevated',
            )}
          >
            <Lightbulb className="h-4 w-4" /> Publish Idea
          </button>
        </div>
      </div>

      <PostComposer onDone={() => navigate('/home')} onCancel={() => navigate(-1)} />
    </div>
  )
}
