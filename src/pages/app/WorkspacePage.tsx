import { Link } from 'react-router-dom'
import { FileText, Lightbulb, FolderKanban, Users, Bookmark, Settings, ArrowRight } from 'lucide-react'
import { Card } from '@/components/ui'
import { MetricTile, PageHeader, PageSection } from '@/components/ui/page'
import { useAuth } from '@/context/AuthContext'
import { useIdeas, usePosts, useProjects, useSaved } from '@/hooks/queries'

const tiles = [
  { to: '/create?type=post', icon: FileText, label: 'Create Post', hint: 'Share an insight' },
  { to: '/ideas/new', icon: Lightbulb, label: 'Publish Idea', hint: 'List an opportunity' },
  { to: '/projects', icon: FolderKanban, label: 'My Projects', hint: 'Track your work' },
  { to: '/network', icon: Users, label: 'My Network', hint: 'Manage connections' },
  { to: '/saved', icon: Bookmark, label: 'Saved', hint: 'Revisit content' },
  { to: '/settings', icon: Settings, label: 'Settings', hint: 'Account & preferences' },
]

export default function WorkspacePage() {
  const { user } = useAuth()
  const posts = usePosts({ authorId: user?.id, page: 1, pageSize: 100 })
  const ideas = useIdeas({ page: 1, pageSize: 100 })
  const projects = useProjects()
  const saved = useSaved()

  const myIdeas = (ideas.data?.items ?? []).filter((i) => i.creatorId === user?.id)
  const stats = [
    { label: 'My posts', value: posts.data?.items.length ?? 0, to: '/profile/me', icon: <FileText className="h-4 w-4" /> },
    { label: 'My ideas', value: myIdeas.length, to: '/ideas', icon: <Lightbulb className="h-4 w-4" /> },
    { label: 'Projects', value: projects.data?.length ?? 0, to: '/projects', icon: <FolderKanban className="h-4 w-4" /> },
    { label: 'Saved items', value: saved.data?.length ?? 0, to: '/saved', icon: <Bookmark className="h-4 w-4" /> },
  ]

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="03 / Personal hub"
        title="My Workspace"
        description="Your hub for everything you create and follow on Brainiac."
      />

      <PageSection title="At a glance" description="A live snapshot of your activity on the network.">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((s) => (
            <Link key={s.label} to={s.to} className="block rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
              <MetricTile label={s.label} value={s.value} icon={s.icon} className="h-full transition-[border-color,box-shadow] hover:border-line-strong hover:shadow-elevated" />
            </Link>
          ))}
        </div>
      </PageSection>

      <PageSection title="Quick actions" description="Jump straight into the tools you use most.">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tiles.map((tile) => (
            <Link key={tile.label} to={tile.to}>
              <Card className="card-interactive editorial-frame flex items-center gap-3 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-control bg-brand-soft text-brand-ink"><tile.icon className="h-5 w-5" /></div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-ink">{tile.label}</p>
                  <p className="text-xs text-muted">{tile.hint}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted" />
              </Card>
            </Link>
          ))}
        </div>
      </PageSection>

      <div className="soft-panel p-5">
        <p className="eyebrow"><span className="inline-block h-1.5 w-1.5 rounded-full bg-signal" /> Community principles</p>
        <p className="mt-3 text-sm leading-7 text-muted">Brainiac is free to access with no commissions or transaction fees. Sponsored content is clearly labeled. Users discuss, negotiate and complete agreements independently.</p>
      </div>
    </div>
  )
}
