import { Card, Select, Switch } from '@/components/ui'
import { useAuth } from '@/context/AuthContext'
import { useUpdateSettings } from '@/hooks/queries'
import { useToast } from '@/context/ToastContext'
import type { UserSettings } from '@/types'

export default function PrivacySettingsPage() {
  const { user, setUser } = useAuth()
  const { notify } = useToast()
  const update = useUpdateSettings()

  if (!user) return null
  const settings = user.settings ?? { emailNotifications:true,messageNotifications:true,connectionNotifications:true,ideaDigest:true,profileVisibility:'public',showEmail:false,showConnections:true,allowMessagesFrom:'everyone',reducedMotion:false,highContrast:false,compactDensity:false,fontSize:'normal',theme:'system' } as UserSettings

  const patch = async (next: Partial<UserSettings>) => {
    try {
      const updated = await update.mutateAsync({ id: user.id, patch: next })
      setUser({ ...user, settings: updated })
      notify('Privacy preference updated')
    } catch {
      notify('Could not save preference', 'error')
    }
  }

  return (
    <Card className="editorial-frame divide-y divide-line p-5">
      <div className="pb-4">
        <p className="eyebrow">Privacy</p>
        <h2 className="section-title mt-1.5">Privacy</h2>
        <p className="mt-1 text-sm text-muted">Choose who can see your profile and contact you.</p>
      </div>
      <div className="pt-3">
        <label htmlFor="privacy-profile-visibility" className="field-label">Profile visibility</label>
        <Select id="privacy-profile-visibility" value={settings.profileVisibility} onChange={(e) => patch({ profileVisibility: e.target.value as UserSettings['profileVisibility'] })}>
          <option value="public">Public — everyone on Brainiac</option>
          <option value="connections">Connections only</option>
        </Select>
      </div>
      <div className="pt-2">
        <label htmlFor="privacy-allow-messages" className="field-label">Who can message you</label>
        <Select id="privacy-allow-messages" value={settings.allowMessagesFrom} onChange={(e) => patch({ allowMessagesFrom: e.target.value as UserSettings['allowMessagesFrom'] })}>
          <option value="everyone">Everyone on Brainiac</option>
          <option value="connections">Connections only</option>
        </Select>
      </div>
      <Switch checked={settings.showEmail} onChange={(v) => patch({ showEmail: v })} label="Show email on profile" description="Hidden by default." />
      <Switch checked={settings.showConnections} onChange={(v) => patch({ showConnections: v })} label="Show connections list" />
    </Card>
  )
}
