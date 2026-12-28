import { NavLink, useLocation } from 'react-router-dom'
import { Home, Compass, PlusCircle, MessageSquare, Users, User } from 'lucide-react'
import { cn } from '@/lib/utils'

function Tab({ to, icon: Icon, label, prominent = false }: { to: string; icon: typeof Home; label: string; prominent?: boolean }) {
  const location = useLocation()
  const active = location.pathname === to || (to !== '/home' && location.pathname.startsWith(to))
  return (
    <NavLink
      to={to}
      className={cn(
        'flex min-w-0 flex-1 flex-col items-center justify-center gap-1 px-0.5 py-1.5 text-[10px] font-medium leading-none sm:px-1 sm:text-[11px]',
        prominent ? 'text-brand-ink' : active ? 'text-brand-ink' : 'text-muted',
      )}
      aria-label={label}
    >
      <span className={cn(
        'inline-flex h-7 w-7 items-center justify-center rounded-control transition-colors',
        prominent && 'bg-brand text-white shadow-mark ring-1 ring-brand/20',
        !prominent && active && 'bg-brand-soft',
      )}>
        <Icon className={cn('h-5 w-5', active && !prominent && 'stroke-[2.2]', prominent && 'h-[18px] w-[18px]')} />
      </span>
      <span className={cn('max-w-full truncate', (active || prominent) && 'font-semibold')}>{label}</span>
    </NavLink>
  )
}

export function MobileBottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-dashed border-line-strong bg-surface/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-18px_rgba(15,23,42,0.25)] backdrop-blur lg:hidden" aria-label="Mobile navigation">
      <div className="mx-auto grid h-16 w-full max-w-lg grid-cols-6 items-center px-1 sm:px-2">
        <Tab to="/home" icon={Home} label="Home" />
        <Tab to="/explore" icon={Compass} label="Explore" />
        <Tab to="/create" icon={PlusCircle} label="Create" prominent />
        <Tab to="/messages" icon={MessageSquare} label="Messages" />
        <Tab to="/network" icon={Users} label="Network" />
        <Tab to="/profile/me" icon={User} label="Profile" />
      </div>
    </nav>
  )
}
