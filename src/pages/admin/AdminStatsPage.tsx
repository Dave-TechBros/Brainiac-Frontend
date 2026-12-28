import { Card } from '@/components/ui'
import { PageHeader, MetricTile } from '@/components/ui/page'
import { useUsers, usePosts, useIdeas, useConnections, useCampaigns } from '@/hooks/queries'
import { formatNaira } from '@/lib/utils'

export default function AdminStatsPage() {
  const users = useUsers()
  const posts = usePosts({ page: 1, pageSize: 100 })
  const ideas = useIdeas({ page: 1, pageSize: 100, sort: 'recent' })
  const campaigns = useCampaigns()
  const connections = useConnections()

  const byState = (users.data ?? []).reduce<Record<string, number>>((acc, u) => {
    acc[u.location.state] = (acc[u.location.state] ?? 0) + 1
    return acc
  }, {})
  const categories = (ideas.data?.items ?? []).reduce<Record<string, number>>((acc, i) => {
    acc[i.category] = (acc[i.category] ?? 0) + 1
    return acc
  }, {})

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="06 / Statistics" title="Platform statistics" description="Snapshot of activity across the Brainiac network." />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <MetricTile label="Users" value={users.data?.length ?? 0} />
        <MetricTile label="Posts" value={posts.data?.total ?? 0} />
        <MetricTile label="Ideas" value={ideas.data?.total ?? 0} tone="idea" />
        <MetricTile label="Total idea views" value={(ideas.data?.items ?? []).reduce((s, i) => s + i.views, 0).toLocaleString('en-NG')} tone="neutral" />
        <MetricTile label="Visible connections" value={connections.data?.length ?? 0} />
        <MetricTile label="Sponsored budget" value={formatNaira((campaigns.data ?? []).reduce((s, c) => s + c.budgetNaira, 0), true)} tone="idea" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="editorial-frame p-5">
          <p className="eyebrow">Distribution</p>
          <h2 className="section-title mt-1.5">Users by state</h2>
          <div className="mt-4 space-y-2.5">
            {Object.entries(byState).sort((a, b) => b[1] - a[1]).map(([state, count]) => (
              <div key={state}>
                <div className="flex justify-between text-xs"><span className="text-ink">{state}</span><span className="font-mono text-muted">{count}</span></div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-elevated"><div className="h-full rounded-full bg-brand" style={{ width: `${(count / Math.max(1, users.data?.length ?? 1)) * 100}%` }} /></div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="editorial-frame p-5">
          <p className="eyebrow">Distribution</p>
          <h2 className="section-title mt-1.5">Ideas by category</h2>
          <div className="mt-4 space-y-2.5">
            {Object.entries(categories).sort((a, b) => b[1] - a[1]).map(([category, count]) => (
              <div key={category}>
                <div className="flex justify-between text-xs"><span className="text-ink">{category}</span><span className="font-mono text-muted">{count}</span></div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-elevated"><div className="h-full rounded-full bg-idea" style={{ width: `${(count / Math.max(1, ideas.data?.items.length ?? 1)) * 100}%` }} /></div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
