import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button, Card, Field, Input, Select } from '@/components/ui'
import { profileSchema } from '@/lib/schemas'
import { NIGERIAN_STATES } from '@/data/nigeria'
import { useAuth } from '@/context/AuthContext'
import { useUpdateProfile } from '@/hooks/queries'
import { useToast } from '@/context/ToastContext'

type FormValues = z.infer<typeof profileSchema>

export default function AccountSettingsPage() {
  const { user, setUser } = useAuth()
  const { notify } = useToast()
  const update = useUpdateProfile()
  const form = useForm<FormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: user?.fullName ?? '',
      headline: user?.headline ?? '',
      bio: user?.bio ?? '',
      city: user?.location.city ?? '',
      state: user?.location.state ?? 'Lagos',
      profession: user?.profession ?? '',
      skillsText: user?.skills.join(', ') ?? '',
      openToCollaboration: user?.openToCollaboration ?? true,
    },
  })
  const [email, setEmail] = useState(user?.email ?? '')

  if (!user) return null

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      const updated = await update.mutateAsync({ id: user.id, patch: {
        fullName: values.fullName.trim(), headline: values.headline.trim(), bio: values.bio.trim(),
        location: { city: values.city.trim(), state: values.state, country: 'Nigeria' },
        profession: values.profession.trim(),
        skills: values.skillsText.split(',').map((s) => s.trim()).filter(Boolean),
        openToCollaboration: values.openToCollaboration,
      } })
      setUser(updated)
      notify('Account details saved')
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Could not save', 'error')
    }
  })

  return (
    <div className="space-y-4">
      <Card className="editorial-frame p-5">
        <p className="eyebrow">Account information</p>
        <h2 className="section-title mt-1.5">Account information</h2>
        <p className="mt-1 text-sm text-muted">Your basic identity on Brainiac.</p>
        <form onSubmit={onSubmit} className="mt-4 space-y-4 section-rule pt-4">
          <Field label="Full name" required error={form.formState.errors.fullName?.message}><Input {...form.register('fullName')} /></Field>
          <Field label="Email address" hint="Email changes require verification when the backend is connected."><Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" /></Field>
          <Field label="Professional headline" required error={form.formState.errors.headline?.message}><Input {...form.register('headline')} /></Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="City" required error={form.formState.errors.city?.message}><Input {...form.register('city')} /></Field>
            <Field label="State" required error={form.formState.errors.state?.message}><Select {...form.register('state')}>{NIGERIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}</Select></Field>
          </div>
          <div className="flex justify-end"><Button type="submit" loading={update.isPending}>Save changes</Button></div>
        </form>
      </Card>
      <div className="soft-panel p-5">
        <p className="eyebrow">Membership</p>
        <h2 className="section-title mt-1.5">Membership</h2>
        <p className="mt-2 text-sm leading-7 text-muted">Brainiac is free to use. No subscriptions, mandatory paid memberships, commissions or transaction fees. Optional sponsored content is clearly labeled.</p>
      </div>
    </div>
  )
}
