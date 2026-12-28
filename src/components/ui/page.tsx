import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  children,
  className,
}: {
  eyebrow?: ReactNode
  title: ReactNode
  description?: ReactNode
  actions?: ReactNode
  children?: ReactNode
  className?: string
}) {
  return (
    <header className={cn('border-b border-dashed border-line-strong pb-6', className)}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          {eyebrow && <div className="eyebrow">{eyebrow}</div>}
          <h1 className="mt-2 text-2xl font-bold leading-tight tracking-[-0.03em] text-ink sm:text-[2rem]">{title}</h1>
          {description && <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{description}</p>}
        </div>
        {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
      </div>
      {children && <div className="mt-5">{children}</div>}
    </header>
  )
}

export function PageSection({
  title,
  description,
  actions,
  children,
  className,
}: {
  title?: ReactNode
  description?: ReactNode
  actions?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section className={cn('space-y-4', className)}>
      {(title || actions) && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            {title && <h2 className="section-title">{title}</h2>}
            {description && <p className="mt-1 text-sm text-muted">{description}</p>}
          </div>
          {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
        </div>
      )}
      {children}
    </section>
  )
}

export function MetricTile({
  label,
  value,
  hint,
  icon,
  tone = 'brand',
  className,
}: {
  label: string
  value: ReactNode
  hint?: ReactNode
  icon?: ReactNode
  tone?: 'brand' | 'idea' | 'neutral'
  className?: string
}) {
  const tones = {
    brand: 'bg-brand-soft text-brand-ink',
    idea: 'bg-idea-soft text-idea-ink',
    neutral: 'bg-elevated text-muted',
  }
  return (
    <div className={cn('card editorial-frame p-5', className)}>
      <div className="flex items-start justify-between gap-3">
        <span className="eyebrow">{label}</span>
        {icon && <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-control', tones[tone])}>{icon}</span>}
      </div>
      <p className="mt-4 text-3xl font-bold leading-none tracking-[-0.04em] text-ink">{value}</p>
      {hint && <p className="mt-2 text-xs leading-5 text-muted">{hint}</p>}
    </div>
  )
}

export function FilterBar({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('flex flex-col gap-3 rounded-card border border-line bg-surface p-4 shadow-xs sm:flex-row sm:items-center', className)}>{children}</div>
}
