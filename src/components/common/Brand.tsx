import { cn } from '@/lib/utils'

const hemispherePaths = [
  'M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z',
  'M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z',
]

const foldPaths = [
  'M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4',
  'M17.599 6.5a3 3 0 0 0 .399-1.375',
  'M6.003 5.125A3 3 0 0 0 6.401 6.5',
  'M3.477 10.896a4 4 0 0 1 .585-.396',
  'M19.938 10.5a4 4 0 0 1 .585.396',
  'M6 18a4 4 0 0 1-1.967-.516',
  'M19.967 17.484A4 4 0 0 1 18 18',
]

export function BrainiacBrain({ className, variant = 'solid' }: { className?: string; variant?: 'solid' | 'outline' }) {
  const solid = variant === 'solid'
  return (
    <svg
      viewBox="0 0 24 24"
      data-brainiac-logo="brain"
      className={cn('h-full w-full', className)}
      fill="none"
      aria-hidden="true"
    >
      {hemispherePaths.map((d) => (
        <path
          key={d}
          d={d}
          fill={solid ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth={solid ? 0.5 : 1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      {foldPaths.map((d) => (
        <path
          key={d}
          d={d}
          stroke={solid ? 'rgb(var(--brand))' : 'currentColor'}
          strokeWidth={solid ? 1.15 : 1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  )
}

export function BrainiacMark({ className, size = 'md', variant = 'solid' }: {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'solid' | 'outline'
}) {
  const sizes = {
    sm: 'h-8 w-8 rounded-[9px]',
    md: 'h-9 w-9 rounded-[10px]',
    lg: 'h-11 w-11 rounded-[12px]',
  }
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center ring-1 ring-inset',
        variant === 'solid'
          ? 'bg-brand text-white shadow-mark ring-white/20'
          : 'bg-transparent text-brand ring-brand/20',
        sizes[size],
        className,
      )}
      aria-hidden="true"
    >
      <BrainiacBrain className="h-[76%] w-[76%]" variant={variant} />
    </span>
  )
}

export function BrainiacLogo({ compact = false, className, size = 'md' }: {
  compact?: boolean
  className?: string
  size?: 'sm' | 'md' | 'lg'
}) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <BrainiacMark size={size} />
      {!compact && <span className="text-[19px] font-bold tracking-[-0.035em] text-ink">Brainiac</span>}
    </span>
  )
}
