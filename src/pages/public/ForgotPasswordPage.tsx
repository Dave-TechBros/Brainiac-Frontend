import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button, Field, Input } from '@/components/ui'
import { AuthLayout } from '@/components/layout/AuthLayout'
import { recoverySchema } from '@/lib/schemas'
import { authService } from '@/services'

type FormValues = z.infer<typeof recoverySchema>

export default function ForgotPasswordPage() {
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const form = useForm<FormValues>({ resolver: zodResolver(recoverySchema), defaultValues: { email: '' } })

  const onSubmit = form.handleSubmit(async (values) => {
    setLoading(true)
    try {
      const result = await authService.requestPasswordReset(values.email)
      setMessage(result.message)
    } finally {
      setLoading(false)
    }
  })

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Enter your email and we’ll send a recovery link."
      image="/images/cafe-collab.jpg"
      imageAlt="Nigerian colleagues collaborating over a laptop in a Lagos cafe"
    >
      {message ? (
        <div className="soft-panel p-4 text-sm leading-6 text-ink">{message}</div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-4">
          <Field label="Email address" required error={form.formState.errors.email?.message}>
            <Input type="email" autoComplete="email" placeholder="you@example.com" {...form.register('email')} />
          </Field>
          <Button type="submit" fullWidth loading={loading}>Send recovery link</Button>
        </form>
      )}
      <p className="mt-5 text-center text-sm">
        <Link to="/login" className="font-semibold text-brand-ink hover:underline">Back to sign in</Link>
      </p>
    </AuthLayout>
  )
}
