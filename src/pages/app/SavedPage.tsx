import { useState, useMemo } from 'react'
import { Bookmark } from 'lucide-react'
import { Card, EmptyState, Skeleton, Tabs } from '@/components/ui'
import { PageHeader } from '@/components/ui/page'
import { PostCard } from '@/components/posts/PostCard'
import { IdeaCard } from '@/components/ideas/IdeaCard'
import { useIdeas, usePosts, useSaved } from '@/hooks/queries'

export default function SavedPage() {
  const { data: saved, isLoading } = useSaved()
  const posts = usePosts({ page: 1, pageSize: 100 })
  const ideas = useIdeas({ page: 1, pageSize: 100, sort: 'recent' })
  const [tab, setTab] = useState<'all' | 'posts' | 'ideas'>('all')

  const savedPosts = useMemo(() => {
    const ids = new Set((saved ?? []).filter((s) => s.targetType === 'post').map((s) => s.targetId))
    return (posts.data?.items ?? []).filter((p) => ids.has(p.id))
  }, [saved, posts.data])

  const savedIdeas = useMemo(() => {
    const ids = new Set((saved ?? []).filter((s) => s.targetType === 'idea').map((s) => s.targetId))
    return (ideas.data?.items ?? []).filter((i) => ids.has(i.id))
  }, [saved, ideas.data])

  const showPosts = tab !== 'ideas'
  const showIdeas = tab !== 'posts'

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="01 / Library"
        title="Saved"
        description="Posts and ideas you’ve saved for later."
      />

      <Card className="p-2">
        <Tabs active={tab} onChange={setTab} tabs={[{ value: 'all', label: 'All' }, { value: 'posts', label: 'Posts', count: savedPosts.length }, { value: 'ideas', label: 'Ideas', count: savedIdeas.length }]} />
      </Card>

      {isLoading ? (
        <Card className="editorial-frame p-5 space-y-3"><Skeleton className="h-5 w-2/3" /><Skeleton className="h-4 w-full" /></Card>
      ) : (
        <div className="space-y-4">
          {showIdeas && savedIdeas.map((idea) => <IdeaCard key={idea.id} idea={idea} />)}
          {showPosts && savedPosts.map((post) => <PostCard key={post.id} post={post} />)}
          {((tab === 'all' && savedIdeas.length === 0 && savedPosts.length === 0) || (tab === 'ideas' && savedIdeas.length === 0) || (tab === 'posts' && savedPosts.length === 0)) && (
            <EmptyState icon={<Bookmark className="h-5 w-5" />} title="Nothing here yet" description="Save posts and ideas to come back to them later." />
          )}
        </div>
      )}
    </div>
  )
}
