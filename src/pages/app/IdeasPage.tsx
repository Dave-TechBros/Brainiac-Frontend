import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, SlidersHorizontal } from 'lucide-react'
import { Button, Card, EmptyState, Input, Select, Skeleton, Tabs } from '@/components/ui'
import { PageHeader } from '@/components/ui/page'
import { IdeaCard } from '@/components/ideas/IdeaCard'
import { useIdeas } from '@/hooks/queries'
import { IDEA_CATEGORIES, NIGERIAN_STATES, DEVELOPMENT_STAGES, COLLABORATION_TYPES } from '@/data/nigeria'
import type { CollaborationType, DevelopmentStage } from '@/types'

export default function IdeasPage() {
  const [tab, setTab] = useState<'recommended' | 'recent' | 'most_saved'>('recommended')
  const [q, setQ] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [industry, setIndustry] = useState('')
  const [state, setState] = useState('')
  const [stage, setStage] = useState<DevelopmentStage | ''>('')
  const [collab, setCollab] = useState<CollaborationType | ''>('')

  const ideas = useIdeas({ q: search || undefined, category: category || undefined, industry: industry || undefined, location: state || undefined, stage: stage || undefined, collaborationType: collab || undefined, sort: tab, page: 1, pageSize: 24 })

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="01 / Opportunity marketplace"
        title="Ideas Marketplace"
        description="Discover business ideas, opportunities and collaborations across Nigeria."
        actions={<Link to="/ideas/new" className="shrink-0"><Button variant="idea"><Plus className="h-4 w-4" /> Publish idea</Button></Link>}
      />

      <div className="soft-panel editorial-frame p-4 sm:p-5">
        <p className="eyebrow"><span className="inline-block h-1.5 w-1.5 rounded-full bg-signal" /> 02 / Filter opportunities</p>
        <form onSubmit={(e) => { e.preventDefault(); setSearch(q.trim()) }} className="mt-3 flex gap-2">
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search ideas by title, problem, skill or industry..." aria-label="Search ideas" />
          <Button type="submit">Search</Button>
        </form>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          <Select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category filter"><option value="">All categories</option>{IDEA_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}</Select>
          <Input value={industry} onChange={(e) => setIndustry(e.target.value)} placeholder="Industry" aria-label="Industry filter" />
          <Select value={state} onChange={(e) => setState(e.target.value)} aria-label="Location filter"><option value="">All locations</option>{NIGERIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}</Select>
          <Select value={stage} onChange={(e) => setStage(e.target.value as DevelopmentStage | '')} aria-label="Stage filter"><option value="">All stages</option>{DEVELOPMENT_STAGES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}</Select>
          <Select value={collab} onChange={(e) => setCollab(e.target.value as CollaborationType | '')} aria-label="Collaboration filter"><option value="">Any collaboration</option>{COLLABORATION_TYPES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}</Select>
        </div>
      </div>

      <Card className="p-2">
        <Tabs
          active={tab}
          onChange={setTab}
          tabs={[
            { value: 'recommended', label: 'Recommended' },
            { value: 'recent', label: 'Recently published' },
            { value: 'most_saved', label: 'Most saved' },
          ]}
        />
      </Card>

      <section className="space-y-4" aria-label="Ideas results">
        <p className="eyebrow">03 / Results · {ideas.data?.total ?? '—'} opportunities</p>
        {ideas.isLoading ? (
          Array.from({ length: 3 }).map((_, i) => <Card key={i} className="editorial-frame p-5 space-y-3"><Skeleton className="h-5 w-24" /><Skeleton className="h-6 w-3/4" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-2/3" /></Card>)
        ) : ideas.data?.items.length ? (
          ideas.data.items.map((idea) => <IdeaCard key={idea.id} idea={idea} />)
        ) : (
          <EmptyState icon={<SlidersHorizontal className="h-5 w-5" />} title="No ideas found" description="Try a different search or broaden your filters." action={<Button variant="outline" onClick={() => { setQ(''); setSearch(''); setCategory(''); setIndustry(''); setState(''); setStage(''); setCollab('') }}>Clear filters</Button>} />
        )}
      </section>
    </div>
  )
}
