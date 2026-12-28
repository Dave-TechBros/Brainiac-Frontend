import { describe, expect, it } from 'vitest'
import { formatNaira, formatRelativeTime, initials, pluralize, truncate } from './utils'

describe('formatters', () => {
  it('formats Naira amounts in compact and full form', () => {
    expect(formatNaira(2500)).toBe('₦2,500')
    expect(formatNaira(25_000_000, true)).toBe('₦25m')
    expect(formatNaira(8_500_000, true)).toBe('₦8.5m')
  })

  it('formats relative times', () => {
    expect(formatRelativeTime(new Date().toISOString())).toBe('just now')
    expect(formatRelativeTime(new Date(Date.now() - 5 * 60_000).toISOString())).toBe('5m ago')
    expect(formatRelativeTime(new Date(Date.now() - 3 * 3600_000).toISOString())).toBe('3h ago')
  })

  it('builds initials, pluralises and truncates', () => {
    expect(initials('Adaeze Okonkwo')).toBe('AO')
    expect(pluralize(1, 'idea')).toBe('1 idea')
    expect(pluralize(3, 'idea')).toBe('3 ideas')
    expect(truncate('A long idea description here', 12)).toBe('A long idea…')
  })
})
