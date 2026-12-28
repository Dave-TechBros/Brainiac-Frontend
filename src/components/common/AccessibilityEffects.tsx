import { useEffect } from 'react'
import { useAuth } from '@/context/AuthContext'

export function AccessibilityEffects() {
  const { user } = useAuth()
  useEffect(() => {
    const root = document.documentElement
    const fontSize = user?.settings.fontSize ?? 'normal'
    const compact = user?.settings.compactDensity ?? false
    const reduced = user?.settings.reducedMotion ?? false
    const contrast = user?.settings.highContrast ?? false
    root.dataset.fontSize = fontSize
    root.dataset.compact = compact ? 'true' : 'false'
    root.classList.toggle('reduce-motion', reduced)
    root.classList.toggle('high-contrast', contrast)
  }, [user?.settings.fontSize, user?.settings.compactDensity, user?.settings.reducedMotion, user?.settings.highContrast])
  return null
}
