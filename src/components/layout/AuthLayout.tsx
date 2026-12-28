import type { ReactNode } from 'react'
import { Sparkles, MapPin } from 'lucide-react'
import { BrainiacMark } from '@/components/common/Brand'
import { Card } from '@/components/ui'

export function AuthLayout({ title, subtitle, children, image = '/images/hero-team.jpg', imageAlt = 'Nigerian professionals collaborating in a modern Lagos office' }: {
  title: string
  subtitle: string
  children: ReactNode
  image?: string
  imageAlt?: string
}) {
  return (
    <div className="min-h-screen bg-canvas">
      <div className="mx-auto grid max-w-shell gap-8 px-4 py-10 sm:px-5 sm:py-14 lg:min-h-screen lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:items-center lg:gap-14 lg:py-12">
        <div className="animate-fade-up mx-auto w-full max-w-xl">
          <div className="mb-8 flex items-center justify-between border-b border-dashed border-line-strong pb-5">
            <BrainiacMark size="md" />
            <span className="eyebrow">Brainiac · Membership</span>
          </div>
          <h1 className="section-heading text-[1.75rem] sm:text-[2.25rem]">{title}</h1>
          <p className="mt-2 text-sm leading-7 text-muted sm:text-base">{subtitle}</p>
          <Card className="editorial-frame mt-7 p-6 shadow-elevated sm:p-8">{children}</Card>
          <p className="mt-6 text-center font-mono text-[11px] uppercase tracking-[0.1em] text-muted">Free to use · No commissions</p>
        </div>
        <div className="relative hidden lg:block">
          <div className="editorial-frame relative overflow-hidden rounded-modal border border-line bg-surface shadow-elevated">
            <img src={image} alt={imageAlt} className="aspect-[4/5] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-backdrop/85 via-backdrop/15 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-white">
              <BrainiacMark size="md" />
              <p className="mt-4 text-xl font-semibold leading-8 tracking-[-0.02em]">Ideas move faster when the right people are in the room.</p>
              <p className="mt-2 text-sm leading-6 text-white/80">Share insights, publish opportunities and collaborate on your own terms across Nigeria.</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {['Lagos', 'Abuja', 'Kano', 'Ibadan', 'Port Harcourt'].map((city) => (
                  <span key={city} className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-white backdrop-blur">
                    <MapPin className="h-3 w-3" /> {city}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="animate-float-soft absolute -left-6 top-8 flex items-center gap-2 rounded-control border border-line bg-surface/95 px-4 py-3 shadow-popover backdrop-blur">
            <Sparkles className="h-4 w-4 text-brand" />
            <span className="text-xs font-semibold text-ink">Free to use · No commissions</span>
          </div>
        </div>
      </div>
    </div>
  )
}
