import { useState, useRef, useEffect } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Bell, MessageSquare, Search, LogOut, User, Settings, ShieldCheck, ChevronDown, X } from 'lucide-react'
import { BrainiacLogo } from '@/components/common/Brand'
import { Avatar } from '@/components/ui'
import { useAuth } from '@/context/AuthContext'
import { useNotifications, useConversations } from '@/hooks/queries'
import { cn } from '@/lib/utils'

function IconNav({ to, icon: Icon, label, badge }: { to: string; icon: typeof Bell; label: string; badge?: number }) {
  return (
    <NavLink
      to={to}
      aria-label={label}
      className={({ isActive }) =>
        cn('relative inline-flex h-10 w-10 items-center justify-center rounded-control border border-transparent transition-colors', isActive ? 'border-brand/15 bg-brand-soft text-brand-ink' : 'text-muted hover:bg-elevated hover:text-ink')
      }
    >
      <Icon className="h-5 w-5" />
      {typeof badge === 'number' && badge > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-[10px] font-bold text-white">
          {badge > 9 ? '9+' : badge}
        </span>
      )}
    </NavLink>
  )
}

export function TopBar() {
  const { user, isAdmin, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [query, setQuery] = useState(() => new URLSearchParams(location.search).get('q') ?? '')
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const notifications = useNotifications()
  const conversations = useConversations()
  const unreadNotifications = (notifications.data ?? []).filter((n) => !n.read).length
  const unreadMessages = (conversations.data ?? []).filter((c) => c.lastMessage && c.lastMessage.senderId !== user?.id && !c.lastMessage.readAt).length

  useEffect(() => {
    setQuery(new URLSearchParams(location.search).get('q') ?? '')
  }, [location.pathname, location.search])

  useEffect(() => {
    if (!menuOpen) return
    const handler = (e: MouseEvent) => { if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false) }
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false) }
    document.addEventListener('mousedown', handler)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('mousedown', handler)
      document.removeEventListener('keydown', key)
    }
  }, [menuOpen])

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const q = query.trim()
    if (q) navigate(`/explore?q=${encodeURIComponent(q)}`)
    else navigate('/explore')
  }

  return (
    <header className="glass-header">
      <div className="flex h-[60px] w-full items-center gap-3 px-4 sm:px-5 lg:px-6">
        <Link to="/home" className="shrink-0" aria-label="Brainiac home">
          <BrainiacLogo />
        </Link>

        <form onSubmit={submitSearch} className="mx-auto hidden w-full max-w-[420px] md:block">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ideas, people, skills and opportunities"
              className="field-input h-10 rounded-panel pl-9 pr-9"
              aria-label="Search"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted hover:text-ink" aria-label="Clear search">
                <X className="h-4 w-4" />
              </button>
            )}
          </label>
        </form>

        <div className="ml-auto flex items-center gap-1">
          <div className="flex items-center gap-1">
            <IconNav to="/messages" icon={MessageSquare} label="Messages" badge={unreadMessages} />
            <IconNav to="/notifications" icon={Bell} label="Notifications" badge={unreadNotifications} />
          </div>

          {user && (
            <div className="relative z-50 ml-1" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                className="flex items-center gap-1.5 rounded-control px-1.5 py-1.5 transition-colors hover:bg-elevated focus-visible:ring-2 focus-visible:ring-brand"
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                aria-label="Account menu"
              >
                <Avatar name={user.fullName} src={user.avatarUrl} size="sm" />
                <ChevronDown className="hidden h-4 w-4 text-muted lg:block" />
              </button>
              {menuOpen && (
                <div role="menu" className="ds-menu absolute right-0 top-full z-50 mt-2 w-64">
                  <div className="border-b border-line px-3 py-2.5">
                    <p className="truncate text-sm font-semibold text-ink">{user.fullName}</p>
                    <p className="truncate text-xs text-muted">{user.headline}</p>
                  </div>
                  <div className="py-1">
                    <Link to="/profile/me" role="menuitem" onClick={() => setMenuOpen(false)} className="ds-menu-item"><User className="h-4 w-4 text-muted" /> View profile</Link>
                    <Link to="/settings" role="menuitem" onClick={() => setMenuOpen(false)} className="ds-menu-item"><Settings className="h-4 w-4 text-muted" /> Settings</Link>
                    {isAdmin && (
                      <Link to="/admin" role="menuitem" onClick={() => setMenuOpen(false)} className="ds-menu-item"><ShieldCheck className="h-4 w-4 text-muted" /> Admin</Link>
                    )}
                  </div>
                  <div className="border-t border-line pt-1">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={async () => { setMenuOpen(false); await logout(); navigate('/'); }}
                      className="ds-menu-item ds-menu-item--danger"
                    >
                      <LogOut className="h-4 w-4" /> Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-dashed border-line px-4 py-2 md:hidden">
        <form onSubmit={submitSearch}>
          <label className="relative block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ideas, people, skills..."
              className="field-input h-10 rounded-panel pl-9 pr-3"
              aria-label="Search"
            />
          </label>
        </form>
      </div>
    </header>
  )
}
