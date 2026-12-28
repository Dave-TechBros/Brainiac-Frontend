import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react'
import { cn } from '@/lib/utils'

type ToastTone = 'success' | 'error' | 'info'
interface Toast { id: string; message: string; tone: ToastTone }

interface ToastContextValue {
  notify: (message: string, tone?: ToastTone) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const dismiss = useCallback((id: string) => setToasts((prev) => prev.filter((t) => t.id !== id)), [])
  const notify = useCallback((message: string, tone: ToastTone = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setToasts((prev) => [...prev.slice(-3), { id, message, tone }])
    setTimeout(() => dismiss(id), 4200)
  }, [dismiss])

  return (
    <ToastContext.Provider value={{ notify }}>
      {children}
      <div className="pointer-events-none fixed bottom-20 left-1/2 z-[60] flex w-[min(92vw,420px)] -translate-x-1/2 flex-col gap-2 sm:bottom-6 sm:left-auto sm:right-6 sm:translate-x-0" aria-live="polite">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role="status"
            className={cn(
              'ds-toast',
              toast.tone === 'error' ? 'ds-toast--error' : toast.tone === 'info' ? 'ds-toast--info' : 'ds-toast--success',
            )}
          >
            {toast.tone === 'error'
              ? <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
              : toast.tone === 'info'
                ? <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" />
                : <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />}
            <span className="flex-1 leading-5">{toast.message}</span>
            <button type="button" onClick={() => dismiss(toast.id)} className="rounded-xs text-muted transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-brand" aria-label="Dismiss notification">
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}
