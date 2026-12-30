import { useEffect } from 'react'
import { useAuth } from '@/context/AuthContext'

export function AccessibilityEffects() {
  const { user } = useAuth()
  const settings = user?.settings
  useEffect(() => {
    const root = document.documentElement
    const fontSize = settings?.fontSize ?? 'normal'
    const compact = settings?.compactDensity ?? false
    const reduced = settings?.reducedMotion ?? false
    const contrast = settings?.highContrast ?? false
    root.dataset.fontSize = fontSize
    root.dataset.compact = compact ? 'true' : 'false'
    root.classList.toggle('reduce-motion', reduced)
    root.classList.toggle('high-contrast', contrast)
  }, [settings?.fontSize, settings?.compactDensity, settings?.reducedMotion, settings?.highContrast])
  return null
}
