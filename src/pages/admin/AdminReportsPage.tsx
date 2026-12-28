import { Badge, Card } from '@/components/ui'
import { PageHeader } from '@/components/ui/page'
import { useReports, useUpdateReportStatus } from '@/hooks/queries'
import { useToast } from '@/context/ToastContext'
import { formatRelativeTime } from '@/lib/utils'
import type { ReportStatus } from '@/types'

const statuses: ReportStatus[] = ['open', 'reviewing', 'resolved', 'dismissed']

export default function AdminReportsPage() {
  const { data: reports, isLoading } = useReports()
  const update = useUpdateReportStatus()
  const { notify } = useToast()

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="04 / Safety" title="Reports" description="Triage community reports and update their status." />
      <Card className="editorial-frame divide-y divide-line">
        {isLoading ? <p className="p-5 text-sm text-muted">Loading…</p> : reports?.length ? reports.map((report) => (
          <div key={report.id} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone={report.status === 'open' ? 'danger' : report.status === 'resolved' ? 'success' : 'neutral'}>{report.status}</Badge>
                <span className="text-sm font-semibold text-ink">{report.reason}</span>
                <span className="font-mono text-2xs text-muted">{report.targetType} · {report.targetId}</span>
              </div>
              {report.details && <p className="mt-2 text-sm text-muted">{report.details}</p>}
              <p className="mt-1 font-mono text-2xs text-muted">Reported {formatRelativeTime(report.createdAt)}</p>
            </div>
            <select
              className="field-input w-full sm:w-40"
              value={report.status}
              onChange={(e) => update.mutateAsync({ id: report.id, status: e.target.value as ReportStatus }).then(() => notify('Report status updated'))}
              aria-label="Update report status"
            >
              {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        )) : <p className="p-5 text-sm text-muted">No reports.</p>}
      </Card>
    </div>
  )
}
