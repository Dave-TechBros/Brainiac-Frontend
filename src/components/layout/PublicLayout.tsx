import { useState } from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import { ArrowRight, Menu, X } from 'lucide-react'
import { BrainiacLogo } from '@/components/common/Brand'
import { Button } from '@/components/ui'
import { useAuth } from '@/context/AuthContext'
import { cn } from '@/lib/utils'

export function PublicLayout() {
  const { isAuthenticated } = useAuth()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const nav = [
    { to: '/about', label: 'About' },
    { to: '/how-it-works', label: 'How it works' },
  ]
  return (
    <div className="min-h-screen bg-canvas">
      <header className="glass-header sticky top-0 z-40">
        <div className="mx-auto flex h-16 max-w-shell items-center justify-between gap-4 px-4 sm:px-5">
          <Link to={isAuthenticated ? '/home' : '/'} aria-label="Brainiac" onClick={() => setMenuOpen(false)}>
            <BrainiacLogo />
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  'rounded-xl px-3.5 py-2 text-sm font-medium transition-colors',
                  location.pathname === item.to ? 'bg-brand-soft text-brand-ink' : 'text-muted hover:bg-elevated hover:text-ink',
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-2 md:flex">
            {isAuthenticated ? (
              <Link to="/home"><Button size="sm">Go to app <ArrowRight className="h-3.5 w-3.5" /></Button></Link>
            ) : (
              <>
                <Link to="/login"><Button variant="ghost" size="sm">Sign in</Button></Link>
                <Link to="/signup"><Button size="sm">Join Brainiac</Button></Link>
              </>
            )}
          </div>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink transition-colors hover:bg-elevated md:hidden"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="public-mobile-nav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {menuOpen && (
          <nav id="public-mobile-nav" className="animate-modal-in border-t border-line bg-surface px-4 pb-4 pt-2 shadow-card md:hidden">
            <div className="flex flex-col gap-1">
              {nav.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={cn('rounded-xl px-3 py-2.5 text-sm font-medium', location.pathname === item.to ? 'bg-brand-soft text-brand-ink' : 'text-ink hover:bg-elevated')}
                >
                  {item.label}
                </Link>
              ))}
              {isAuthenticated ? (
                <Link to="/home" onClick={() => setMenuOpen(false)} className="mt-2"><Button className="w-full">Go to app</Button></Link>
              ) : (
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <Link to="/login" onClick={() => setMenuOpen(false)}><Button variant="outline" className="w-full">Sign in</Button></Link>
                  <Link to="/signup" onClick={() => setMenuOpen(false)}><Button className="w-full">Join Brainiac</Button></Link>
                </div>
              )}
            </div>
          </nav>
        )}
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="section-rule bg-surface">
        <div className="mx-auto grid max-w-shell gap-10 px-4 py-14 sm:px-5 md:grid-cols-4">
          <div className="md:col-span-2">
            <BrainiacLogo />
            <p className="mt-4 max-w-md text-sm leading-7 text-muted">A Nigeria-first professional network and ideas marketplace. Share insights, publish opportunities and collaborate on your own terms.</p>
            <p className="mt-5 inline-flex items-center rounded-full border border-dashed border-line-strong bg-paper px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-muted">Free to use · No commissions · No transaction fees</p>
          </div>
          <div>
            <p className="eyebrow">Platform</p>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li><Link to="/about" className="transition-colors hover:text-brand-ink">About</Link></li>
              <li><Link to="/how-it-works" className="transition-colors hover:text-brand-ink">How it works</Link></li>
              <li><Link to="/signup" className="transition-colors hover:text-brand-ink">Join Brainiac</Link></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow">Legal</p>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li><Link to="/privacy" className="transition-colors hover:text-brand-ink">Privacy policy</Link></li>
              <li><Link to="/terms" className="transition-colors hover:text-brand-ink">Terms of service</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-line px-4 py-4 text-center font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
          © {new Date().getFullYear()} Brainiac. Built for Nigerian professionals and builders.
        </div>
      </footer>
    </div>
  )
}
