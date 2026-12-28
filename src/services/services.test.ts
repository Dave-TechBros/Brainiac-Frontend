import { describe, expect, it } from 'vitest'
import { signInAs } from '@/test/setup'
import {
  authService, commentService, connectionService, ideaService, messageService,
  notificationService, postService, projectService, reportService, savedService,
  searchService, sponsoredService, userService,
} from '@/services'

describe('isolated mock services', () => {
  it('authenticates and creates new accounts', async () => {
    const session = await authService.login({ email: 'ada@brainiac.ng', password: 'password123' })
    expect(session.user.fullName).toBe('Adaeze Okonkwo')
    await expect(authService.login({ email: 'missing@brainiac.ng', password: 'password123' })).rejects.toThrow()
    const created = await authService.signup({ fullName: 'New Builder', email: 'new@brainiac.ng', password: 'password123', headline: 'Engineer in Enugu', city: 'Enugu', state: 'Enugu' })
    expect(created.user.profileCompletion).toBeGreaterThan(0)
  })

  it('creates, reacts to, edits and deletes posts', async () => {
    signInAs()
    const post = await postService.create({ content: 'Testing insights from Enugu', topics: ['Fintech'] })
    expect(post.content).toBe('Testing insights from Enugu')
    const reacted = await postService.react(post.id, 'insightful')
    expect(reacted.reactions.insightful).toBe(1)
    const updated = await postService.update(post.id, { content: 'Updated insight' })
    expect(updated.content).toBe('Updated insight')
    const comment = await commentService.create('post', post.id, 'Great point')
    expect(comment.content).toBe('Great point')
    expect((await postService.getById(post.id)).commentCount).toBe(1)
    await postService.delete(post.id)
    await expect(postService.getById(post.id)).rejects.toThrow()
  })

  it('creates and filters structured ideas', async () => {
    signInAs()
    const created = await ideaService.create({
      title: 'Community solar for Ogun markets', description: 'Affordable shared power for market stalls.',
      problem: 'Generators are costly.', solution: 'Shared solar kiosks.', category: 'Clean Energy',
      industry: 'Energy', targetAudience: 'Market traders', stage: 'concept',
      requiredSkills: ['Sales & BD'], collaborationTypes: ['investor'],
      location: { city: 'Abeokuta', state: 'Ogun', country: 'Nigeria' }, remoteFriendly: false,
      visibility: 'public', fundingNeeded: { amount: 4_000_000, currency: 'NGN' },
    })
    expect(created.fundingNeeded?.amount).toBe(4_000_000)
    const filtered = await ideaService.list({ q: 'solar', category: 'Clean Energy', stage: 'concept', collaborationType: 'investor' })
    expect(filtered.items.some((i) => i.id === created.id)).toBe(true)
    const byLocation = await ideaService.list({ location: 'Ogun' })
    expect(byLocation.items.some((i) => i.id === created.id)).toBe(true)
    await ideaService.delete(created.id)
  })

  it('manages connections, messages and notifications', async () => {
    signInAs()
    const status = await connectionService.statusWith('u-ibrahim')
    expect(status).toBeNull()
    const connection = await connectionService.send('u-ibrahim', 'Let us discuss health data')
    expect(connection.status).toBe('pending')
    const conversation = await messageService.startConversation('u-ibrahim', undefined, 'Hello Ibrahim')
    const sent = await messageService.send({ conversationId: conversation.id, body: 'Following up' })
    expect(sent.body).toBe('Following up')
    const thread = await messageService.getConversation(conversation.id)
    expect(thread.messages.length).toBe(2)
    const notifications = await notificationService.list()
    expect(notifications.some((n) => !n.read)).toBe(true)
    await notificationService.markAllRead()
    expect((await notificationService.list()).every((n) => n.read)).toBe(true)
  })

  it('saves content, searches globally and supports admin services', async () => {
    signInAs()
    await savedService.save('idea', 'i-2')
    expect(await savedService.isSaved('idea', 'i-2')).toBe(true)
    const saved = await savedService.list()
    expect(saved.length).toBeGreaterThanOrEqual(3)
    await savedService.unsave('idea', 'i-2')
    expect(await savedService.isSaved('idea', 'i-2')).toBe(false)

    const results = await searchService.global('solar')
    expect(results.ideas.length).toBeGreaterThan(0)

    const report = await reportService.create('post', 'p-1', 'Spam or misleading content', 'Checking')
    expect(report.status).toBe('open')
    await reportService.updateStatus(report.id, 'resolved')
    const campaigns = await sponsoredService.list()
    expect(campaigns.length).toBeGreaterThan(0)

    const project = await projectService.create({ title: 'Test Project', description: 'A test collaboration', status: 'planning', collaboratorIds: [] })
    expect((await projectService.list()).some((p) => p.id === project.id)).toBe(true)
    await projectService.delete(project.id)

    const updated = await userService.updateProfile('u-ada', { headline: 'Product Lead & Advisor' })
    expect(updated.headline).toBe('Product Lead & Advisor')
  })
})
