import { expect, test } from '@playwright/test'
import { expectNoHorizontalOverflow, resetAndLogin } from './helpers'

test.use({ viewport: { width: 1440, height: 900 }, isMobile: false, hasTouch: false })

test('desktop app shell has distinct regions and no console errors', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })

  await resetAndLogin(page)
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible()
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeHidden()
  await expect(page.getByRole('button', { name: 'Create Post' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Publish Idea' })).toBeVisible()
  await expect(page.getByRole('tab', { name: /Posts/ })).toHaveAttribute('aria-selected', 'true')
  await expectNoHorizontalOverflow(page)
  expect(errors, `errors: ${errors.join('; ')}`).toEqual([])
})

test('creates a post, reacts, comments and saves it', async ({ page }) => {
  await resetAndLogin(page)
  const body = `E2E insight about offline-first retail tools in Kano ${Date.now()}`

  await page.getByRole('button', { name: 'Create Post' }).click()
  await expect(page.getByRole('heading', { name: 'Create', exact: true })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Create Post' }).last()).toBeVisible()
  await expect(page.getByRole('button', { name: 'Publish Idea' }).last()).toBeVisible()
  await page.getByLabel('Post content').fill(body)
  await page.getByLabel('Topics').fill('Fintech, Small Business')
  await page.getByRole('button', { name: 'Publish post' }).click()
  await expect(page).toHaveURL(/\/home/)

  const card = page.locator('[aria-label="Post by Adaeze Okonkwo"]').filter({ hasText: body }).first()
  await expect(card).toBeVisible()
  await card.getByRole('button', { name: 'Like' }).click()
  await expect(card.getByRole('button', { name: 'Like' })).toHaveAttribute('aria-pressed', 'true')
  await card.getByRole('button', { name: 'Save post' }).click()
  await expect(card.getByRole('button', { name: 'Remove from saved' })).toHaveAttribute('aria-pressed', 'true')

  await card.getByRole('button', { name: 'Comment', exact: true }).click()
  await card.getByPlaceholder('Add a thoughtful comment...').fill('Very useful field perspective')
  await card.getByRole('button', { name: 'Comment', exact: true }).last().click()
  await expect(card.getByText('Very useful field perspective')).toBeVisible()
})

test('publishes a structured idea and discovers it through marketplace filters', async ({ page }) => {
  await resetAndLogin(page)
  const title = `Pay-as-you-go cold storage for Maiduguri vendors ${Date.now()}`

  await page.getByRole('button', { name: 'Publish Idea' }).click()
  await expect(page.getByRole('heading', { name: /Publish an idea/i }).first()).toBeVisible()
  await page.getByLabel('Idea title').fill(title)
  await page.getByLabel('Short description').fill('Shared solar-powered cold rooms booked by the hour through USSD and mobile money.')
  await page.getByLabel('Problem being solved').fill('Perishable stock is lost daily without reliable refrigeration.')
  await page.getByLabel('Proposed solution').fill('Modular solar cold rooms with pay-per-use access.')
  await page.getByLabel('Category').selectOption('Clean Energy')
  await page.getByLabel('Industry').fill('Energy')
  await page.getByLabel('Target audience').fill('Food vendors in Maiduguri')
  await page.getByLabel('Add required skill').fill('Operations')
  await page.getByRole('button', { name: 'Add', exact: true }).click()
  await page.getByRole('button', { name: 'Investor' }).click()
  await page.getByLabel('State (location)').selectOption('Borno')
  await page.getByLabel('City').selectOption('Maiduguri')
  await page.getByRole('checkbox', { name: 'Open to remote collaborators' }).uncheck()
  await page.getByRole('button', { name: 'Publish idea' }).click()
  await expect(page).toHaveURL(/\/ideas\/i-/)
  await expect(page.getByRole('heading', { name: title })).toBeVisible()
  await expect(page.getByText('Problem being solved')).toBeVisible()
  await expect(page.getByText('Proposed solution')).toBeVisible()

  await page.getByRole('link', { name: 'Back to Ideas Marketplace' }).click()
  await expect(page.getByRole('heading', { name: 'Ideas Marketplace' })).toBeVisible()
  await page.getByLabel('Search ideas').fill('Maiduguri')
  await page.getByRole('button', { name: 'Search', exact: true }).click()
  await expect(page.getByRole('link', { name: title }).first()).toBeVisible()
  await page.getByLabel('Category filter').selectOption('Clean Energy')
  await expect(page.getByRole('link', { name: title }).first()).toBeVisible()
  await page.getByLabel('Location filter').selectOption('Borno')
  await expect(page.getByRole('link', { name: title }).first()).toBeVisible()
  await page.getByLabel('Location filter').selectOption('Kano')
  await expect(page.getByText('No ideas found')).toBeVisible()
})

test('contacts an idea creator and sends a direct message', async ({ page }) => {
  await resetAndLogin(page)
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Ideas Marketplace' }).click()
  await page.getByRole('link', { name: /Shared solar cold-chain hubs for smallholder farmers/ }).first().click()
  await expect(page.getByRole('heading', { name: 'Shared solar cold-chain hubs for smallholder farmers' })).toBeVisible()
  await page.getByRole('button', { name: 'Contact / Collaborate' }).click()
  await page.getByLabel('Message to creator').fill('I would love to discuss distribution in Kaduna.')
  await page.getByRole('button', { name: 'Send message' }).click()
  await expect(page).toHaveURL(/\/messages\/conv-/)
  await expect(page.getByText('I would love to discuss distribution in Kaduna.').last()).toBeVisible()
})

test('navigates network, notifications, saved, settings and theme preferences', async ({ page }) => {
  await resetAndLogin(page)
  const nav = page.getByRole('navigation', { name: 'Main navigation' })

  await nav.getByRole('link', { name: 'My Network' }).click()
  await expect(page.getByRole('heading', { name: /My Network|Your Network/i })).toBeVisible()
  await page.getByRole('link', { name: /Requests/ }).first().click()
  await expect(page.getByRole('heading', { name: /Connection Requests/i })).toBeVisible()

  await nav.getByRole('link', { name: /Notifications/ }).click()
  await expect(page.getByRole('heading', { name: 'Notifications' })).toBeVisible()
  await page.getByRole('button', { name: /Mark all read/i }).click()

  await nav.getByRole('link', { name: 'Saved' }).click()
  await expect(page.getByRole('heading', { name: 'Saved' })).toBeVisible()
  await expect(page.getByText(/Shared solar cold-chain hubs|Spent the week/i).first()).toBeVisible()

  await page.getByRole('navigation', { name: 'Workspace navigation' }).getByRole('link', { name: 'Settings', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible()
  await page.getByRole('navigation', { name: 'Settings sections' }).getByRole('link', { name: 'Appearance' }).click()
  await page.getByRole('button', { name: /Dark/ }).click()
  await expect(page.locator('html')).toHaveClass(/dark/)
  await page.getByRole('button', { name: /Light/ }).click()
  await expect(page.locator('html')).not.toHaveClass(/dark/)
})

test('admin area is hidden from regular members and available to admins', async ({ page }) => {
  await resetAndLogin(page)
  await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: /Admin/ })).toHaveCount(0)
  await page.goto('/admin')
  await expect(page).toHaveURL(/\/home/)

  await resetAndLogin(page, 'tokunbo@brainiac.ng', 'password123')
  await page.goto('/admin')
  await expect(page.getByRole('heading', { name: 'Admin dashboard' })).toBeVisible()
  await expect(page.getByRole('navigation', { name: 'Admin navigation' })).toBeVisible()
})
