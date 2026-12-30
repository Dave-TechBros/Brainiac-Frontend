import { Card, Switch } from '@/components/ui'
import { useAuth } from '@/context/AuthContext'
import { useUpdateSettings } from '@/hooks/queries'
import { useToast } from '@/context/ToastContext'
import type { UserSettings } from '@/types'

export default function NotificationSettingsPage() {
  const { user, setUser } = useAuth()
  const { notify } = useToast()
  const update = useUpdateSettings()
  if (!user) return null
  const s = user.settings ?? { emailNotifications:true,messageNotifications:true,connectionNotifications:true,ideaDigest:true,profileVisibility:'public',showEmail:false,showConnections:true,allowMessagesFrom:'everyone',reducedMotion:false,highContrast:false,compactDensity:false,fontSize:'normal',theme:'system' } as UserSettings

  const patch = async (next: Partial<UserSettings>) => {
    const updated = await update.mutateAsync({ id: user.id, patch: next })
    setUser({ ...user, settings: updated })
    notify('Notification preference updated')
  }

  return (
    <Card className="editorial-frame divide-y divide-line p-5">
      <div className="pb-4">
        <p className="eyebrow">Notifications</p>
        <h2 className="section-title mt-1.5">Notifications</h2>
        <p className="mt-1 text-sm text-muted">Control what you get notified about.</p>
      </div>
      <Switch checked={s.emailNotifications} onChange={(v) => patch({ emailNotifications: v })} label="Email notifications" description="Account and platform updates." />
      <Switch checked={s.messageNotifications} onChange={(v) => patch({ messageNotifications: v })} label="Messages" description="New conversations and replies." />
      <Switch checked={s.connectionNotifications} onChange={(v) => patch({ connectionNotifications: v })} label="Connection requests" />
      <Switch checked={s.ideaDigest} onChange={(v) => patch({ ideaDigest: v })} label="Idea recommendations" description="Occasional summaries of relevant ideas." />
    </Card>
  )
}
