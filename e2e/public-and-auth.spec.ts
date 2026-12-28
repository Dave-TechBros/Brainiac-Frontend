import { expect, test } from '@playwright/test'
import { expectNoHorizontalOverflow } from './helpers'

test('landing page renders and public pages are reachable', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })

  await page.goto('/')
  await expect(page.getByRole('heading', { name: /Where Nigerian ideas meet/ })).toBeVisible()
  await expect(page.getByText('Pay-as-you-go solar kiosks for roadside businesses')).toBeVisible()
  await expect(page.locator('[data-brainiac-logo="brain"]').first()).toBeVisible()
  await expect(page.locator('[data-brainiac-logo="brain"]')).toHaveCount(await page.locator('[data-brainiac-logo="brain"]').count())
  expect(await page.locator('[data-brainiac-logo="brain"]').count()).toBeGreaterThan(0)
  await expect(page.locator('img[src^="/images/"]').first()).toBeVisible()
  await page.evaluate(async () => {
    const imgs = Array.from(document.images)
    imgs.forEach((img) => { img.loading = 'eager' })
    await Promise.all(imgs.map((img) => img.decode().catch(() => null)))
  })
  const brokenImages = await page.evaluate(() => Array.from(document.images).filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.getAttribute('src') || img.src))
  expect(brokenImages, `broken images: ${brokenImages.join(', ')}`).toEqual([])
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor)
  expect(bg).toBe('rgb(244, 243, 239)')
  await expectNoHorizontalOverflow(page)

  for (const [link, heading] of [
    ['About', /professional network built for ideas/i],
    ['How it works', /Simple tools for serious collaboration/i],
    ['Privacy policy', /Privacy Policy/i],
    ['Terms of service', /Terms of Service/i],
  ] as const) {
    await page.getByRole('link', { name: link, exact: true }).first().click()
    await expect(page.getByRole('heading', { level: 1 })).toContainText(heading)
    await expect(page.locator('[data-brainiac-logo="brain"]').first()).toBeVisible()
    await expectNoHorizontalOverflow(page)
    await page.goto('/')
  }

  expect(errors, `console/page errors: ${errors.join('; ')}`).toEqual([])
})

test('signup validates terms and creates a new member account', async ({ page }) => {
  await page.goto('/signup')
  await expect(page.getByRole('heading', { name: 'Join Brainiac' })).toBeVisible()
  await page.getByRole('button', { name: 'Create account' }).click()
  await expect(page.getByText(/I agree to the Terms/)).toBeVisible()

  await page.getByLabel('Full name').fill('Tunde Bakare')
  await page.getByLabel('Email address').fill(`tunde-${Date.now()}@brainiac.ng`)
  await page.getByLabel('Password').fill('password123')
  await page.getByLabel('Professional headline').fill('Product Manager in Ibadan')
  await page.getByLabel('City').fill('Ibadan')
  await page.getByLabel('State').selectOption('Oyo')
  await page.getByRole('checkbox').check()
  await page.getByRole('button', { name: 'Create account' }).click()
  await expect(page).toHaveURL(/\/home/)
  await expect(page.getByRole('button', { name: 'Account menu' })).toBeVisible()
})

test('login, logout and password recovery flows', async ({ page }) => {
  await page.goto('/login')
  await page.getByLabel('Email address').fill('ada@brainiac.ng')
  await page.getByLabel('Password').fill('password123')
  await page.locator('button[type="submit"]', { hasText: 'Sign in' }).click()
  await expect(page).toHaveURL(/\/home/)
  await expect(page.getByRole('button', { name: 'Account menu' })).toBeVisible()

  await page.getByRole('button', { name: 'Account menu' }).click()
  await page.getByRole('menuitem', { name: 'Sign out' }).click()
  await expect(page).toHaveURL(/\/$/)

  await page.goto('/forgot-password')
  await expect(page.getByRole('heading', { name: /Reset your password/i })).toBeVisible()
  await page.getByLabel('Email address').fill('ada@brainiac.ng')
  await page.getByRole('button', { name: 'Send recovery link' }).click()
  await expect(page.getByText(/If an account exists/i)).toBeVisible()
})

test('unknown routes render a friendly 404', async ({ page }) => {
  await page.goto('/does-not-exist')
  await expect(page.getByRole('heading', { name: /404|not found/i })).toBeVisible()
})
