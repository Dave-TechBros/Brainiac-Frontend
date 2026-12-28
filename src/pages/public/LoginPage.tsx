import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button, Field, Input } from '@/components/ui'
import { AuthLayout } from '@/components/layout/AuthLayout'
import { loginSchema } from '@/lib/schemas'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'

type FormValues = z.infer<typeof loginSchema>

export default function LoginPage() {
  const { login, loading } = useAuth()
  const { notify } = useToast()
  const navigate = useNavigate()
  const form = useForm<FormValues>({ resolver: zodResolver(loginSchema), defaultValues: { email: '', password: '' } })

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      await login(values)
      notify('Welcome back to Brainiac')
      navigate('/home')
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Unable to sign in', 'error')
    }
  })

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to continue building on Brainiac."
      image="/images/businesswomen.jpg"
      imageAlt="Two Nigerian businesswomen collaborating with laptops in Lagos"
    >
        <form onSubmit={onSubmit} className="space-y-4">
          <Field label="Email address" required error={form.formState.errors.email?.message}>
            <Input type="email" autoComplete="email" placeholder="you@example.com" {...form.register('email')} />
          </Field>
          <Field label="Password" required error={form.formState.errors.password?.message}>
            <Input type="password" autoComplete="current-password" placeholder="Enter your password" {...form.register('password')} />
          </Field>
          <div className="flex items-center justify-end">
            <Link to="/forgot-password" className="text-sm font-medium text-brand-ink hover:underline">Forgot password?</Link>
          </div>
          <Button type="submit" fullWidth loading={loading}>Sign in</Button>
        </form>
        <p className="mt-5 text-center text-sm text-muted">
          New to Brainiac? <Link to="/signup" className="font-semibold text-brand-ink hover:underline">Create an account</Link>
        </p>
        <p className="soft-panel mt-5 px-3 py-2 font-mono text-[11px] text-muted">Demo account: <span className="font-medium text-ink">ada@brainiac.ng</span> / <span className="font-medium text-ink">password123</span></p>
    </AuthLayout>
  )
}
