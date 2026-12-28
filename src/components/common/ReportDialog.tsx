import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Flag } from 'lucide-react'
import { Button, Field, Modal, Select, Textarea } from '@/components/ui'
import { REPORT_REASONS } from '@/data/nigeria'
import { useCreateReport } from '@/hooks/queries'
import { reportSchema } from '@/lib/schemas'
import { useToast } from '@/context/ToastContext'
import type { TargetType } from '@/types'

type FormValues = z.infer<typeof reportSchema>

export function ReportDialog({ open, onClose, targetType, targetId }: {
  open: boolean
  onClose: () => void
  targetType: TargetType
  targetId: string
}) {
  const { notify } = useToast()
  const mutation = useCreateReport()
  const form = useForm<FormValues>({ resolver: zodResolver(reportSchema), defaultValues: { reason: '', details: '' } })

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      await mutation.mutateAsync({ targetType, targetId, reason: values.reason, details: values.details })
      notify('Report submitted. Our moderation team will review it.', 'success')
      form.reset()
      onClose()
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Could not submit report', 'error')
    }
  })

  return (
    <Modal open={open} onClose={onClose} title="Report content" description="Reports are reviewed by Brainiac moderators. Private agreements remain between users.">
      <form onSubmit={onSubmit} className="space-y-4">
        <Field label="Reason" required error={form.formState.errors.reason?.message}>
          <Select {...form.register('reason')} aria-label="Report reason">
            <option value="">Select a reason</option>
            {REPORT_REASONS.map((reason) => <option key={reason} value={reason}>{reason}</option>)}
          </Select>
        </Field>
        <Field label="Additional details" hint="Optional — include context that helps our team." error={form.formState.errors.details?.message}>
          <Textarea placeholder="What should we know?" {...form.register('details')} />
        </Field>
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit" loading={mutation.isPending}><Flag className="h-4 w-4" /> Submit report</Button>
        </div>
      </form>
    </Modal>
  )
}
