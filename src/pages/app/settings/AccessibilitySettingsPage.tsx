import { Card, Select, Switch } from '@/components/ui'
import { useAuth } from '@/context/AuthContext'
import { useUpdateSettings } from '@/hooks/queries'
import { useToast } from '@/context/ToastContext'
import type { UserSettings } from '@/types'

export default function AccessibilitySettingsPage() {
  const { user, setUser } = useAuth()
  const { notify } = useToast()
  const update = useUpdateSettings()
  if (!user) return null
  const s = user.settings ?? { reducedMotion:false, highContrast:false, compactDensity:false, fontSize:'normal' } as UserSettings

  const patch = async (next: Partial<UserSettings>) => {
    const updated = await update.mutateAsync({ id: user.id, patch: next })
    setUser({ ...user, settings: updated })
    document.documentElement.classList.toggle('high-contrast', Boolean(updated.highContrast))
    document.documentElement.dataset.fontSize = updated.fontSize ?? 'normal'
    notify('Accessibility preference updated')
  }

  return (
    <Card className="editorial-frame divide-y divide-line p-5">
      <div className="pb-4">
        <p className="eyebrow">Accessibility</p>
        <h2 className="section-title mt-1.5">Accessibility</h2>
        <p className="mt-1 text-sm text-muted">Make Brainiac comfortable to use.</p>
      </div>
      <Switch checked={s.reducedMotion} onChange={(v) => patch({ reducedMotion: v })} label="Reduce motion" description="Minimise non-essential animations." />
      <Switch checked={s.highContrast} onChange={(v) => patch({ highContrast: v })} label="Higher contrast borders" />
      <Switch checked={s.compactDensity} onChange={(v) => patch({ compactDensity: v })} label="Compact density" description="Show more content per screen." />
      <div className="pt-3">
        <label htmlFor="accessibility-text-size" className="field-label">Text size</label>
        <Select id="accessibility-text-size" value={s.fontSize ?? 'normal'} onChange={(e) => patch({ fontSize: e.target.value as UserSettings['fontSize'] })}>
          <option value="normal">Normal</option>
          <option value="large">Large</option>
        </Select>
      </div>
    </Card>
  )
}
