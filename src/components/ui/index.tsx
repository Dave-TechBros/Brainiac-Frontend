import { cloneElement, forwardRef, isValidElement, useEffect, useId, useRef, useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type KeyboardEvent, type ReactElement, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { X, ChevronDown, Loader2 } from 'lucide-react'
import { avatarColor, cn, initials } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'idea'
type Size = 'sm' | 'md' | 'lg' | 'icon'

const variantClasses: Record<Variant, string> = {
  primary: 'ds-btn--primary',
  secondary: 'ds-btn--secondary',
  outline: 'ds-btn--outline',
  ghost: 'ds-btn--ghost',
  danger: 'ds-btn--danger',
  idea: 'ds-btn--idea',
}

const sizeClasses: Record<Size, string> = {
  sm: 'ds-btn--sm',
  md: 'ds-btn--md',
  lg: 'ds-btn--lg',
  icon: 'ds-btn--icon',
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  loading?: boolean
  fullWidth?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', loading = false, fullWidth = false, className, children, disabled, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn('ds-btn', variantClasses[variant], sizeClasses[size], fullWidth && 'w-full', className)}
      {...rest}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  )
})

export function Card({ className, children, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('card', className)} {...rest}>
      {children}
    </div>
  )
}

export function Avatar({
  name,
  src,
  size = 'md',
  className,
}: {
  name: string
  src?: string | null
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}) {
  const sizes = {
    xs: 'h-7 w-7 text-2xs',
    sm: 'h-9 w-9 text-xs',
    md: 'h-11 w-11 text-sm',
    lg: 'h-16 w-16 text-lg',
    xl: 'h-24 w-24 text-2xl',
  }
  return (
    <span
      className={cn(
        'inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full font-semibold text-white ring-2 ring-surface shadow-xs',
        avatarColor(name),
        sizes[size],
        className,
      )}
      aria-label={name}
      title={name}
    >
      {src ? <img src={src} alt={name} className="h-full w-full object-cover" /> : initials(name)}
    </span>
  )
}

export function Badge({
  children,
  tone = 'neutral',
  className,
}: {
  children: ReactNode
  tone?: 'neutral' | 'brand' | 'idea' | 'success' | 'warning' | 'danger'
  className?: string
}) {
  const tones = {
    neutral: 'border-line bg-elevated text-muted',
    brand: 'border-brand/15 bg-brand-soft text-brand-ink',
    idea: 'border-idea/15 bg-idea-soft text-idea-ink',
    success: 'border-success/20 bg-success-soft text-success',
    warning: 'border-warning/20 bg-warning-soft text-warning',
    danger: 'border-danger/20 bg-danger-soft text-danger',
  }
  return (
    <span className={cn('ds-badge', tones[tone], className)}>
      {children}
    </span>
  )
}

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(function Input(
  { className, ...rest },
  ref,
) {
  return <input ref={ref} className={cn('field-input', className)} {...rest} />
})

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(function Textarea(
  { className, ...rest },
  ref,
) {
  return <textarea ref={ref} className={cn('field-input min-h-[100px] resize-y', className)} {...rest} />
})

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(function Select(
  { className, children, ...rest },
  ref,
) {
  return (
    <div className="relative">
      <select ref={ref} className={cn('field-input appearance-none pr-9', className)} {...rest}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
    </div>
  )
})

const nativeControls = ['input', 'select', 'textarea']

export function Field({
  label,
  hint,
  error,
  required,
  htmlFor,
  children,
  className,
}: {
  label: string
  hint?: string
  error?: string
  required?: boolean
  htmlFor?: string
  children: ReactNode
  className?: string
}) {
  const generatedId = useId()
  const id = htmlFor ?? generatedId
  const labelId = `${id}-label`
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ') || undefined
  const element = isValidElement(children) ? children as ReactElement<Record<string, unknown>> : null
  const isPlainContainer = element !== null && typeof element.type === 'string' && !nativeControls.includes(element.type)
  const labelable = !isPlainContainer

  const cloneProps: Record<string, unknown> = {}
  if (labelable && element && !htmlFor && element.props.id === undefined) cloneProps.id = id
  if (labelable && element && error && element.props['aria-invalid'] === undefined) cloneProps['aria-invalid'] = true
  if (labelable && element && describedBy && element.props['aria-describedby'] === undefined) cloneProps['aria-describedby'] = describedBy
  const control = element && Object.keys(cloneProps).length > 0 ? cloneElement(element, cloneProps) : children

  return (
    <div className={className}>
      <label id={labelId} htmlFor={labelable || htmlFor ? id : undefined} className="field-label">
        {label}
        {required && <span className="ml-0.5 text-danger">*</span>}
      </label>
      {labelable || htmlFor ? control : <div role="group" aria-labelledby={labelId} aria-describedby={describedBy}>{control}</div>}
      {hint && !error && <p id={hintId} className="mt-1 text-xs text-muted">{hint}</p>}
      {error && <p id={errorId} className="field-error" role="alert">{error}</p>}
    </div>
  )
}

export function Spinner({ className }: { className?: string }) {
  return <Loader2 className={cn('h-5 w-5 animate-spin text-brand', className)} role="status" aria-label="Loading" />
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('ds-skeleton', className)} aria-hidden="true" />
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: ReactNode
  title: string
  description?: string
  action?: ReactNode
}) {
  return (
    <div className="ds-empty">
      {icon && <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand-ink">{icon}</div>}
      <h3 className="text-base font-semibold text-ink">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-sm text-muted">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  size = 'md',
}: {
  open: boolean
  onClose: () => void
  title?: string
  description?: string
  children: ReactNode
  size?: 'sm' | 'md' | 'lg'
}) {
  const titleId = useId()
  const descriptionId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const previousFocus = document.activeElement as HTMLElement | null
    if (closeRef.current) closeRef.current.focus()
    else dialogRef.current?.focus()
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab' || !dialogRef.current) return
      const focusables = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      if (focusables.length === 0) {
        e.preventDefault()
        dialogRef.current.focus()
        return
      }
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
      previousFocus?.focus?.()
    }
  }, [open, onClose])

  if (!open) return null
  const widths = { sm: 'max-w-md', md: 'max-w-xl', lg: 'max-w-3xl' }
  return (
    <div className="ds-modal-overlay" role="dialog" aria-modal="true" aria-label={title} aria-labelledby={title ? titleId : undefined} aria-describedby={description ? descriptionId : undefined}>
      <div ref={dialogRef} tabIndex={-1} className={cn('ds-modal outline-none', widths[size])}>
        {(title || description) && (
          <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
            <div>
              {title && <h2 id={titleId} className="text-lg font-semibold tracking-[-0.02em] text-ink">{title}</h2>}
              {description && <p id={descriptionId} className="mt-0.5 text-sm text-muted">{description}</p>}
            </div>
            <button ref={closeRef} type="button" onClick={onClose} className="rounded-control p-1.5 text-muted transition-colors hover:bg-elevated hover:text-ink focus-visible:ring-2 focus-visible:ring-brand" aria-label="Close">
              <X className="h-5 w-5" />
            </button>
          </div>
        )}
        <div className="p-5">{children}</div>
      </div>
    </div>
  )
}

export function Menu({ trigger, items, align = 'right' }: {
  trigger: ReactNode
  items: Array<{ label: string; icon?: ReactNode; onClick: () => void; danger?: boolean; disabled?: boolean }>
  align?: 'left' | 'right'
}) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    menuRef.current?.querySelector<HTMLButtonElement>('[role="menuitem"]:not(:disabled)')?.focus()
    const handle = (e: MouseEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false)
    }
    const key = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', handle)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('mousedown', handle)
      document.removeEventListener('keydown', key)
    }
  }, [open])

  const onMenuKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    e.preventDefault()
    const buttons = Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]:not(:disabled)') ?? [])
    const current = buttons.indexOf(document.activeElement as HTMLButtonElement)
    const delta = e.key === 'ArrowDown' ? 1 : -1
    buttons[(current + delta + buttons.length) % buttons.length]?.focus()
  }

  return (
    <div className="relative" ref={root}>
      <button type="button" onClick={() => setOpen((v) => !v)} className="rounded-control p-1.5 text-muted transition-colors hover:bg-elevated hover:text-ink" aria-haspopup="menu" aria-expanded={open}>
        {trigger}
      </button>
      {open && (
        <div
          ref={menuRef}
          role="menu"
          onKeyDown={onMenuKeyDown}
          className={cn('ds-menu absolute z-30 mt-1.5 min-w-[195px]', align === 'right' ? 'right-0' : 'left-0')}
        >
          {items.map((item) => (
            <button
              key={item.label}
              type="button"
              role="menuitem"
              disabled={item.disabled}
              onClick={() => { setOpen(false); item.onClick() }}
              className={cn('ds-menu-item', item.danger && 'ds-menu-item--danger')}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export function Switch({ checked, onChange, label, description }: {
  checked: boolean
  onChange: (checked: boolean) => void
  label: string
  description?: string
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 py-3">
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium text-ink">{label}</span>
        {description && <span className="block text-xs text-muted">{description}</span>}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={cn('ds-switch', checked ? 'bg-brand' : 'bg-line-strong hover:bg-muted/40')}
      >
        <span aria-hidden="true" className={cn('pointer-events-none inline-block h-5 w-5 shrink-0 rounded-full bg-white shadow-xs transition-transform duration-200', checked ? 'translate-x-5' : 'translate-x-0')} />
      </button>
    </label>
  )
}

export function Tabs<T extends string>({ tabs, active, onChange, className }: {
  tabs: Array<{ value: T; label: string; count?: number; icon?: ReactNode }>
  active: T
  onChange: (value: T) => void
  className?: string
}) {
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return
    e.preventDefault()
    const buttons = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]'))
    const index = buttons.indexOf(document.activeElement as HTMLButtonElement)
    let next = index
    if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = buttons.length - 1
    else next = (index + (e.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length
    const target = tabs[next]
    if (!target) return
    buttons[next]?.focus()
    onChange(target.value)
  }

  return (
    <div className={cn('ds-tabs', className)} role="tablist" onKeyDown={onKeyDown}>
      {tabs.map((tab) => (
        <button
          key={tab.value}
          type="button"
          role="tab"
          aria-selected={active === tab.value}
          onClick={() => onChange(tab.value)}
          className="ds-tab"
        >
          {tab.icon}
          {tab.label}
          {tab.count !== undefined && (
            <span className={cn('rounded-full px-1.5 py-0.5 text-2xs font-semibold', active === tab.value ? 'bg-brand-soft text-brand-ink' : 'bg-elevated text-muted')}>
              {tab.count}
            </span>
          )}
          {active === tab.value && <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-brand" />}
        </button>
      ))}
    </div>
  )
}
