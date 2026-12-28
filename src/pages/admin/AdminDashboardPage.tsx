import { Link } from 'react-router-dom'
import { Users, Lightbulb, FileText, Flag, Megaphone } from 'lucide-react'
import { PageHeader, MetricTile } from '@/components/ui/page'
import { useUsers, usePosts, useIdeas, useReports, useCampaigns } from '@/hooks/queries'
import { formatNaira } from '@/lib/utils'

export default function AdminDashboardPage() {
  const users = useUsers()
  const posts = usePosts({ page: 1, pageSize: 1 })
  const ideas = useIdeas({ page: 1, pageSize: 1 })
  const reports = useReports()
  const campaigns = useCampaigns()

  const cards = [
    { label: 'Total users', value: users.data?.length ?? 0, icon: <Users className="h-4 w-4" />, to: '/admin/users' },
    { label: 'Posts', value: posts.data?.total ?? 0, icon: <FileText className="h-4 w-4" />, to: '/admin/moderation' },
    { label: 'Ideas', value: ideas.data?.total ?? 0, icon: <Lightbulb className="h-4 w-4" />, to: '/admin/moderation', tone: 'idea' as const },
    { label: 'Open reports', value: (reports.data ?? []).filter((r) => r.status === 'open').length, icon: <Flag className="h-4 w-4" />, to: '/admin/reports', tone: 'neutral' as const },
    { label: 'Active sponsors', value: (campaigns.data ?? []).filter((c) => c.status === 'active').length, icon: <Megaphone className="h-4 w-4" />, to: '/admin/sponsored' },
    { label: 'Sponsored budget', value: formatNaira((campaigns.data ?? []).reduce((sum, c) => sum + c.budgetNaira, 0), true), icon: <Megaphone className="h-4 w-4" />, to: '/admin/sponsored', tone: 'idea' as const },
  ]

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="01 / Overview" title="Admin dashboard" description="Platform health and moderation overview. Restricted to administrators." />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <Link key={card.label} to={card.to} className="block rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
            <MetricTile label={card.label} value={card.value} icon={card.icon} tone={card.tone ?? 'brand'} className="h-full transition-[border-color,box-shadow] hover:border-line-strong hover:shadow-elevated" />
          </Link>
        ))}
      </div>
      <div className="soft-panel p-5">
        <p className="eyebrow">Operating model</p>
        <h2 className="section-title mt-1.5">Operating model</h2>
        <p className="mt-2 text-sm leading-7 text-muted">Brainiac is free to access with no commissions or transaction fees. Sponsored content must be clearly labeled. Administrators handle reports and moderation but do not broker private deals between users.</p>
      </div>
    </div>
  )
}
