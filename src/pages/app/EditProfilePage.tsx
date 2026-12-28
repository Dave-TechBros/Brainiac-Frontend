import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Card, Field, Input, Textarea, Select, Button } from '@/components/ui'
import { PageHeader } from '@/components/ui/page'
import { profileSchema } from '@/lib/schemas'
import { NIGERIAN_STATES } from '@/data/nigeria'
import { useAuth } from '@/context/AuthContext'
import { useUpdateProfile } from '@/hooks/queries'
import { useToast } from '@/context/ToastContext'

type FormValues = z.infer<typeof profileSchema>

export default function EditProfilePage() {
  const { user, setUser } = useAuth()
  const { notify } = useToast()
  const navigate = useNavigate()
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

  if (!user) return null

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      const updated = await update.mutateAsync({
        id: user.id,
        patch: {
          fullName: values.fullName.trim(),
          headline: values.headline.trim(),
          bio: values.bio.trim(),
          location: { city: values.city.trim(), state: values.state, country: 'Nigeria' },
          profession: values.profession.trim(),
          skills: values.skillsText.split(',').map((s) => s.trim()).filter(Boolean),
          openToCollaboration: values.openToCollaboration,
        },
      })
      setUser(updated)
      notify('Profile updated')
      navigate('/profile/me')
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Could not update profile', 'error')
    }
  })

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="01 / Profile" title="Edit profile" description="Help the right people understand who you are and what you’re open to." />
      <Card className="editorial-frame p-5 sm:p-6">
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" required error={form.formState.errors.fullName?.message}>
              <Input {...form.register('fullName')} />
            </Field>
            <Field label="Profession" error={form.formState.errors.profession?.message}>
              <Input placeholder="e.g. Product Designer" {...form.register('profession')} />
            </Field>
          </div>
          <Field label="Professional headline" required error={form.formState.errors.headline?.message}>
            <Input placeholder="What do you do?" {...form.register('headline')} />
          </Field>
          <Field label="Bio" error={form.formState.errors.bio?.message} hint="Share what you work on and the kinds of opportunities you care about.">
            <Textarea className="min-h-[140px]" {...form.register('bio')} />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="City" required error={form.formState.errors.city?.message}>
              <Input {...form.register('city')} />
            </Field>
            <Field label="State" required error={form.formState.errors.state?.message}>
              <Select {...form.register('state')}>
                {NIGERIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
              </Select>
            </Field>
          </div>
          <Field label="Skills" hint="Comma separated. Example: Product Management, UI/UX Design, Sales">
            <Input placeholder="Product Management, Data Analysis" {...form.register('skillsText')} />
          </Field>
          <label className="flex items-center gap-2.5 text-sm text-ink">
            <input type="checkbox" className="h-4 w-4 rounded border-line text-brand focus:ring-brand" {...form.register('openToCollaboration')} />
            <span>Open to collaboration opportunities</span>
          </label>
          <div className="flex justify-end gap-2 section-rule pt-4">
            <Button type="button" variant="outline" onClick={() => navigate('/profile/me')}>Cancel</Button>
            <Button type="submit" loading={update.isPending}>Save profile</Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
