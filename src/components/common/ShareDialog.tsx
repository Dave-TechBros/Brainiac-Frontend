import { useState } from 'react'
import { Check, Copy, Share2 } from 'lucide-react'
import { Button, Modal } from '@/components/ui'
import { useToast } from '@/context/ToastContext'

export function ShareDialog({ open, onClose, title, path, onShared }: {
  open: boolean
  onClose: () => void
  title: string
  path: string
  onShared?: () => void
}) {
  const { notify } = useToast()
  const [copied, setCopied] = useState(false)
  const url = typeof window !== 'undefined' ? `${window.location.origin}${path}` : path

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      onShared?.()
      setTimeout(() => setCopied(false), 2000)
    } catch {
      notify('Copy is unavailable in this browser.', 'error')
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Share on Brainiac" description={title} size="sm">
      <div className="space-y-3">
        <div className="flex items-center gap-2 rounded-lg border border-line bg-elevated p-2">
          <input readOnly value={url} className="min-w-0 flex-1 bg-transparent px-2 text-sm text-muted focus:outline-none" aria-label="Share link" />
          <Button size="sm" onClick={copy}>{copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />} {copied ? 'Copied' : 'Copy'}</Button>
        </div>
        {typeof navigator !== 'undefined' && 'share' in navigator && (
          <Button
            variant="outline"
            fullWidth
            onClick={async () => {
              try {
                await navigator.share({ title, url })
                onShared?.()
                onClose()
              } catch {
                // user cancelled share sheet
              }
            }}
          >
            <Share2 className="h-4 w-4" /> Share via device
          </Button>
        )}
      </div>
    </Modal>
  )
}
