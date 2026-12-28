import { NavLink, Link } from 'react-router-dom'
import { Home, Compass, Lightbulb, Users, MessageSquare, Bell, Bookmark, FolderKanban, Handshake, BriefcaseBusiness, Settings } from 'lucide-react'
import { Avatar } from '@/components/ui'
import { useAuth } from '@/context/AuthContext'
import { cn } from '@/lib/utils'

function NavItem({ to, icon: Icon, label, badge }: { to: string; icon: typeof Home; label: string; badge?: number }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          'flex items-center gap-3 rounded-control px-3 py-2.5 text-sm font-medium transition-colors',
          isActive
            ? 'border border-brand/15 bg-brand-soft text-brand-ink shadow-[inset_3px_0_0_rgb(var(--brand))]'
            : 'border border-transparent text-muted hover:bg-elevated hover:text-ink',
        )
      }
    >
      <Icon className="h-[18px] w-[18px] shrink-0" />
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {typeof badge === 'number' && badge > 0 && (
        <span className="rounded-full bg-brand px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">{badge > 99 ? '99+' : badge}</span>
      )}
    </NavLink>
  )
}

export function LeftSidebar({ messageCount = 0, notificationCount = 0, className }: { messageCount?: number; notificationCount?: number; className?: string }) {
  const { user } = useAuth()
  if (!user) return null

  return (
    <aside className={cn('space-y-4', className)}>
      <div className="card editorial-frame overflow-hidden">
        <div className="relative h-20 overflow-hidden border-b border-line">
          <img src="/images/meeting-bright.jpg" alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand/85 via-brand/40 to-transparent" />
        </div>
        <div className="px-4 pb-4">
          <Link to="/profile/me" className="-mt-7 inline-block rounded-full">
            <Avatar name={user.fullName} src={user.avatarUrl} size="lg" className="ring-4 ring-surface" />
          </Link>
          <Link to="/profile/me" className="mt-2 block">
            <p className="truncate text-[15px] font-semibold text-ink hover:text-brand-ink">{user.fullName}</p>
          </Link>
          <p className="mt-0.5 line-clamp-2 text-xs leading-5 text-muted">{user.headline}</p>
          <p className="mt-1 text-xs text-muted">{user.location.city}, {user.location.state}</p>

          <div className="mt-4 section-rule pt-3">
            <div className="mb-1.5 flex items-center justify-between text-2xs">
              <span className="font-mono uppercase tracking-[0.12em] text-muted">Profile completion</span>
              <span className="font-semibold text-brand-ink">{user.profileCompletion}%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-elevated">
              <div className="h-full rounded-full bg-brand" style={{ width: `${user.profileCompletion}%` }} />
            </div>
          </div>
          <Link to="/profile/me" className="mt-3 inline-flex text-xs font-semibold text-brand-ink hover:underline">View profile</Link>
        </div>
      </div>

      <nav className="card p-2.5" aria-label="Main navigation">
        <p className="eyebrow px-3 pb-2 pt-1">01 / Discover</p>
        <div className="space-y-0.5">
          <NavItem to="/home" icon={Home} label="Home" />
          <NavItem to="/explore" icon={Compass} label="Explore" />
          <NavItem to="/ideas" icon={Lightbulb} label="Ideas Marketplace" />
          <NavItem to="/network" icon={Users} label="My Network" />
          <NavItem to="/messages" icon={MessageSquare} label="Messages" badge={messageCount} />
          <NavItem to="/notifications" icon={Bell} label="Notifications" badge={notificationCount} />
          <NavItem to="/saved" icon={Bookmark} label="Saved" />
        </div>
      </nav>

      <nav className="card p-2.5" aria-label="Workspace navigation">
        <p className="eyebrow px-3 pb-2 pt-1">02 / Workspace</p>
        <div className="space-y-0.5">
          <NavItem to="/projects" icon={FolderKanban} label="My Projects" />
          <NavItem to="/collaboration" icon={Handshake} label="Collaboration" />
          <NavItem to="/workspace" icon={BriefcaseBusiness} label="My Workspace" />
          <NavItem to="/settings" icon={Settings} label="Settings" />
        </div>
      </nav>

      <div className="section-rule px-2 pt-3 text-2xs leading-5 text-muted">
        <div className="flex flex-wrap gap-x-3 gap-y-1">
          <Link to="/about" className="hover:text-brand-ink hover:underline">About</Link>
          <Link to="/how-it-works" className="hover:text-brand-ink hover:underline">How it works</Link>
          <Link to="/privacy" className="hover:text-brand-ink hover:underline">Privacy</Link>
          <Link to="/terms" className="hover:text-brand-ink hover:underline">Terms</Link>
        </div>
        <p className="mt-2 font-mono uppercase tracking-[0.12em]">© {new Date().getFullYear()} Brainiac · Nigeria-first</p>
      </div>
    </aside>
  )
}
