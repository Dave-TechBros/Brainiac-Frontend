import { NavLink, Outlet } from 'react-router-dom'
import { UserRound, Shield, Lock, Bell, Accessibility, Palette } from 'lucide-react'
import { PageHeader } from '@/components/ui/page'
import { cn } from '@/lib/utils'

const sections = [
  { to: '/settings', label: 'Account', icon: UserRound, end: true },
  { to: '/settings/privacy', label: 'Privacy', icon: Shield },
  { to: '/settings/security', label: 'Security', icon: Lock },
  { to: '/settings/notifications', label: 'Notifications', icon: Bell },
  { to: '/settings/accessibility', label: 'Accessibility', icon: Accessibility },
  { to: '/settings/appearance', label: 'Appearance', icon: Palette },
]

export default function SettingsLayout() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="01 / Preferences" title="Settings" description="Manage your account, privacy and preferences." />
      <div className="grid gap-5 lg:grid-cols-[240px_minmax(0,1fr)]">
        <nav className="card editorial-frame flex gap-1 overflow-x-auto p-2 lg:flex-col lg:overflow-visible" aria-label="Settings sections">
          <p className="eyebrow hidden px-3 pb-2 pt-2 lg:block">Sections</p>
          {sections.map((section) => (
            <NavLink
              key={section.to}
              to={section.to}
              end={section.end}
              className={({ isActive }) => cn('flex shrink-0 items-center gap-2.5 rounded-control border px-3 py-2.5 text-sm font-medium transition-colors', isActive ? 'border-brand/15 bg-brand-soft text-brand-ink' : 'border-transparent text-muted hover:bg-elevated hover:text-ink')}
            >
              <section.icon className="h-4 w-4" /> {section.label}
            </NavLink>
          ))}
        </nav>
        <div className="min-w-0">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
