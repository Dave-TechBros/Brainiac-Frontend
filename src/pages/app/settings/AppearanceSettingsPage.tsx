import { Card } from '@/components/ui'
import { useAuth } from '@/context/AuthContext'
import { useTheme, type ThemePreference } from '@/context/ThemeContext'
import { useUpdateSettings } from '@/hooks/queries'
import { useToast } from '@/context/ToastContext'
import { cn } from '@/lib/utils'

const options: Array<{ value: ThemePreference; label: string; hint: string }> = [
  { value: 'light', label: 'Light', hint: 'Bright, clean daytime view' },
  { value: 'dark', label: 'Dark', hint: 'Low-glare evening view' },
  { value: 'system', label: 'System', hint: 'Follow your device setting' },
]

export default function AppearanceSettingsPage() {
  const { theme, setTheme } = useTheme()
  const { user, setUser } = useAuth()
  const { notify } = useToast()
  const update = useUpdateSettings()

  const select = async (value: ThemePreference) => {
    setTheme(value)
    if (user) {
      const settings = await update.mutateAsync({ id: user.id, patch: { theme: value } })
      setUser({ ...user, settings })
    }
    notify(`Appearance set to ${value}`)
  }

  return (
    <Card className="editorial-frame p-5">
      <p className="eyebrow">Appearance</p>
      <h2 className="section-title mt-1.5">Appearance</h2>
      <p className="mt-1 text-sm text-muted">Choose how Brainiac looks. Your choice is saved on this device.</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => select(option.value)}
            aria-pressed={theme === option.value}
            className={cn(
              'rounded-card border p-4 text-left transition-[border-color,background-color,box-shadow]',
              theme === option.value ? 'border-brand bg-brand-soft/30 ring-1 ring-brand/30 shadow-mark' : 'border-line hover:border-line-strong hover:bg-elevated',
            )}
          >
            <div className={cn('mb-3 h-16 rounded-panel border border-line p-2', option.value === 'dark' ? 'bg-[#14161a]' : option.value === 'light' ? 'bg-[#f4f3ef]' : 'bg-gradient-to-r from-[#f4f3ef] to-[#14161a]')}>
              <div className="h-2 w-1/2 rounded bg-brand/70" />
              <div className="mt-2 h-2 w-4/5 rounded bg-muted/40" />
              <div className="mt-2 h-2 w-2/3 rounded bg-muted/40" />
            </div>
            <p className="text-sm font-semibold text-ink">{option.label}</p>
            <p className="mt-0.5 text-xs text-muted">{option.hint}</p>
          </button>
        ))}
      </div>
    </Card>
  )
}
