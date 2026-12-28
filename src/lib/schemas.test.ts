import { describe, expect, it } from 'vitest'
import { ideaSchema, loginSchema, postSchema, signupSchema } from './schemas'

describe('validation schemas', () => {
  it('rejects invalid login payloads', () => {
    expect(loginSchema.safeParse({ email: 'bad', password: '123' }).success).toBe(false)
    expect(loginSchema.safeParse({ email: 'ada@brainiac.ng', password: 'password123' }).success).toBe(true)
  })

  it('requires terms acceptance on signup', () => {
    const base = { fullName: 'Test User', email: 'test@brainiac.ng', password: 'password123', headline: 'Builder', city: 'Yaba', state: 'Lagos' }
    expect(signupSchema.safeParse({ ...base, terms: false }).success).toBe(false)
    expect(signupSchema.safeParse({ ...base, terms: true }).success).toBe(true)
  })

  it('validates post content and topic limits', () => {
    expect(postSchema.safeParse({ content: '   ', topics: [], visibility: 'public' }).success).toBe(false)
    expect(postSchema.safeParse({ content: 'A useful insight', topics: ['Fintech'], visibility: 'public' }).success).toBe(true)
  })

  it('requires structured idea fields', () => {
    const base = {
      title: 'Solar kiosks for shops', description: 'A practical pay-as-you-go model for roadside vendors.',
      problem: 'Generators are expensive and unreliable.', solution: 'Asset-financed modular solar units.',
      category: 'Clean Energy', industry: 'Energy', targetAudience: 'Small shops', stage: 'concept',
      requiredSkills: ['Sales & BD'], collaborationTypes: ['investor'], location: null,
      remoteFriendly: true, attachments: [], visibility: 'public',
    }
    expect(ideaSchema.safeParse({ ...base, requiredSkills: [], collaborationTypes: [] }).success).toBe(false)
    expect(ideaSchema.safeParse(base).success).toBe(true)
  })
})
