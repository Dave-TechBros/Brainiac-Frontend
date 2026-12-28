import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button, Field, Input, Select } from '@/components/ui'
import { AuthLayout } from '@/components/layout/AuthLayout'
import { signupSchema } from '@/lib/schemas'
import { NIGERIAN_STATES } from '@/data/nigeria'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'

type FormValues = z.infer<typeof signupSchema>

export default function SignupPage() {
  const { signup, loading } = useAuth()
  const { notify } = useToast()
  const navigate = useNavigate()
  const form = useForm<FormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { fullName: '', email: '', password: '', headline: '', city: '', state: 'Lagos', terms: false as unknown as true },
  })

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      await signup({
        fullName: values.fullName,
        email: values.email,
        password: values.password,
        headline: values.headline,
        city: values.city,
        state: values.state,
      })
      notify('Welcome to Brainiac')
      navigate('/home')
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Unable to create account', 'error')
    }
  })

  return (
    <AuthLayout
      title="Join Brainiac"
      subtitle="Create a free account to share ideas and connect with Nigerian professionals."
      image="/images/hero-team.jpg"
      imageAlt="Nigerian professionals collaborating around a laptop in a modern Lagos office"
    >
        <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name" required error={form.formState.errors.fullName?.message}>
            <Input placeholder="e.g. Adaeze Okonkwo" autoComplete="name" {...form.register('fullName')} />
          </Field>
          <Field label="Email address" required error={form.formState.errors.email?.message}>
            <Input type="email" placeholder="you@example.com" autoComplete="email" {...form.register('email')} />
          </Field>
          <Field label="Password" required error={form.formState.errors.password?.message} hint="At least 8 characters.">
            <Input type="password" placeholder="Create a password" autoComplete="new-password" {...form.register('password')} />
          </Field>
          <Field label="Professional headline" required error={form.formState.errors.headline?.message}>
            <Input placeholder="e.g. Product Designer in Abuja" {...form.register('headline')} />
          </Field>
          <Field label="City" required error={form.formState.errors.city?.message}>
            <Input placeholder="e.g. Yaba" {...form.register('city')} />
          </Field>
          <Field label="State" required error={form.formState.errors.state?.message}>
            <Select {...form.register('state')}>
              {NIGERIAN_STATES.map((state) => <option key={state} value={state}>{state}</option>)}
            </Select>
          </Field>
          <div className="sm:col-span-2">
            <label className="flex items-start gap-2.5 text-sm text-muted">
              <input type="checkbox" className="mt-1 h-4 w-4 rounded border-line text-brand focus:ring-brand" {...form.register('terms')} />
              <span>I agree to the <Link to="/terms" className="font-medium text-brand-ink hover:underline">Terms of Service</Link> and <Link to="/privacy" className="font-medium text-brand-ink hover:underline">Privacy Policy</Link>.</span>
            </label>
            {form.formState.errors.terms && <p className="field-error" role="alert">{form.formState.errors.terms.message}</p>}
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" fullWidth loading={loading}>Create account</Button>
          </div>
        </form>
        <p className="mt-5 text-center text-sm text-muted">
          Already have an account? <Link to="/login" className="font-semibold text-brand-ink hover:underline">Sign in</Link>
        </p>
    </AuthLayout>
  )
}
