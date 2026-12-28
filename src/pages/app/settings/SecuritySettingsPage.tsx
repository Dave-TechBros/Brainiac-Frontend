import { useState } from 'react'
import { Card, Button, Field, Input } from '@/components/ui'
import { useToast } from '@/context/ToastContext'

export default function SecuritySettingsPage() {
  const { notify } = useToast()
  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const [confirm, setConfirm] = useState('')

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!current || next.length < 8 || next !== confirm) {
      notify('Check your current password and ensure the new password is 8+ characters and matches.', 'error')
      return
    }
    setCurrent(''); setNext(''); setConfirm('')
    notify('Password updated (demo simulation)')
  }

  return (
    <div className="space-y-4">
      <Card className="editorial-frame p-5">
        <p className="eyebrow">Password</p>
        <h2 className="section-title mt-1.5">Password</h2>
        <p className="mt-1 text-sm text-muted">Use a strong password you don’t use elsewhere.</p>
        <form onSubmit={onSubmit} className="mt-4 max-w-md space-y-4 section-rule pt-4">
          <Field label="Current password" required><Input type="password" value={current} onChange={(e) => setCurrent(e.target.value)} autoComplete="current-password" /></Field>
          <Field label="New password" required hint="At least 8 characters."><Input type="password" value={next} onChange={(e) => setNext(e.target.value)} autoComplete="new-password" /></Field>
          <Field label="Confirm new password" required><Input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" /></Field>
          <Button type="submit">Update password</Button>
        </form>
      </Card>
      <div className="soft-panel p-5">
        <p className="eyebrow">Safety</p>
        <h2 className="section-title mt-1.5">Sessions &amp; safety</h2>
        <p className="mt-2 text-sm leading-7 text-muted">Always sign out on shared devices. If you notice suspicious activity, report it through the support channel when available. Never share passwords or verification codes.</p>
      </div>
    </div>
  )
}
