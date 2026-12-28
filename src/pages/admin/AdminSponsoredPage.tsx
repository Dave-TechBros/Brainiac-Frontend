import { Badge, Card, Select } from '@/components/ui'
import { PageHeader } from '@/components/ui/page'
import { useCampaigns, useUpdateCampaignStatus } from '@/hooks/queries'
import { useToast } from '@/context/ToastContext'
import { formatDate, formatNaira } from '@/lib/utils'
import type { SponsoredCampaign } from '@/types'

export default function AdminSponsoredPage() {
  const { data: campaigns, isLoading } = useCampaigns()
  const update = useUpdateCampaignStatus()
  const { notify } = useToast()

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="05 / Revenue transparency" title="Sponsored content" description="Manage optional paid visibility. All sponsored items are clearly labeled in the product." />
      <Card className="editorial-frame divide-y divide-line">
        {isLoading ? <p className="p-5 text-sm text-muted">Loading…</p> : campaigns?.length ? campaigns.map((c) => (
          <div key={c.id} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone={c.status === 'active' ? 'success' : 'neutral'}>{c.status}</Badge>
                <p className="text-sm font-semibold text-ink">{c.title}</p>
              </div>
              <p className="mt-1 font-mono text-2xs text-muted">{c.sponsorName} · {c.targetType} {c.targetId} · {formatDate(c.startDate)} – {formatDate(c.endDate)}</p>
              <p className="mt-2 text-xs text-muted">Budget {formatNaira(c.budgetNaira)} · {c.impressions.toLocaleString('en-NG')} impressions · {c.clicks.toLocaleString('en-NG')} clicks</p>
            </div>
            <Select
              className="w-full sm:w-36"
              value={c.status}
              onChange={(e) => update.mutateAsync({ id: c.id, status: e.target.value as SponsoredCampaign['status'] }).then(() => notify('Campaign status updated'))}
              aria-label="Campaign status"
            >
              <option value="active">Active</option>
              <option value="paused">Paused</option>
              <option value="ended">Ended</option>
            </Select>
          </div>
        )) : <p className="p-5 text-sm text-muted">No campaigns.</p>}
      </Card>
    </div>
  )
}
