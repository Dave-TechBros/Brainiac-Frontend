import { NavLink, Outlet, Link } from 'react-router-dom'
import { LayoutDashboard, Users, ShieldAlert, Flag, Megaphone, BarChart3, ArrowLeft } from 'lucide-react'
import { BrainiacLogo } from '@/components/common/Brand'
import { Badge } from '@/components/ui'
import { cn } from '@/lib/utils'

const items = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/users', label: 'User management', icon: Users },
  { to: '/admin/moderation', label: 'Content moderation', icon: ShieldAlert },
  { to: '/admin/reports', label: 'Reports', icon: Flag },
  { to: '/admin/sponsored', label: 'Sponsored content', icon: Megaphone },
  { to: '/admin/stats', label: 'Platform statistics', icon: BarChart3 },
]

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-canvas">
      <header className="sticky top-0 z-40 border-b border-dashed border-line-strong bg-surface/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-shell items-center justify-between gap-4 px-4 sm:px-5">
          <div className="flex items-center gap-3">
            <BrainiacLogo />
            <Badge tone="idea">Admin</Badge>
          </div>
          <Link to="/home" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink"><ArrowLeft className="h-4 w-4" /> Back to app</Link>
        </div>
      </header>
      <div className="mx-auto grid max-w-shell gap-5 px-4 py-6 sm:px-5 lg:grid-cols-[250px_minmax(0,1fr)]">
        <nav className="space-y-1 lg:sticky lg:top-20 lg:self-start" aria-label="Admin navigation">
          <div className="card editorial-frame p-2">
            <p className="eyebrow px-3 pb-2 pt-2">Administration</p>
            {items.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => cn('flex items-center gap-2.5 rounded-control border px-3 py-2.5 text-sm font-medium transition-colors', isActive ? 'border-brand/15 bg-brand-soft text-brand-ink' : 'border-transparent text-muted hover:bg-elevated hover:text-ink')}>
                <item.icon className="h-4 w-4" /> {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
        <main className="min-w-0"><Outlet /></main>
      </div>
    </div>
  )
}
