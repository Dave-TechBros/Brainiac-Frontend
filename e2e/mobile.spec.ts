import { expect, test } from '@playwright/test'
import { expectNoHorizontalOverflow, resetAndLogin } from './helpers'

test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })

test('mobile shell shows top bar and bottom navigation', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })

  await resetAndLogin(page)
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible()
  const nav = page.getByRole('navigation', { name: 'Mobile navigation' })
  for (const label of ['Home', 'Explore', 'Create', 'Network', 'Profile']) {
    await expect(nav.getByRole('link', { name: label })).toBeVisible()
  }
  await expect(page.locator('input[aria-label="Search"]:visible')).toBeVisible()
  await expectNoHorizontalOverflow(page)

  await nav.getByRole('link', { name: 'Explore' }).click()
  await expect(page.getByRole('heading', { name: 'Explore', exact: true })).toBeVisible()
  await expectNoHorizontalOverflow(page)
  expect(errors, `errors: ${errors.join('; ')}`).toEqual([])
})

test('mobile create choice separates posts and ideas', async ({ page }) => {
  await resetAndLogin(page)
  await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Create' }).click()
  await expect(page.getByRole('heading', { name: 'Create', exact: true })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Create Post' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Publish Idea' })).toBeVisible()
  await expectNoHorizontalOverflow(page)

  await page.getByRole('button', { name: 'Publish Idea' }).click()
  await expect(page).toHaveURL(/\/ideas\/new/)
  await expectNoHorizontalOverflow(page)
})

test('messages and notifications show dedicated mobile views', async ({ page }) => {
  await resetAndLogin(page)
  await page.goto('/messages')
  await expect(page.getByRole('heading', { name: 'Messages' })).toBeVisible()
  await expectNoHorizontalOverflow(page)
  await page.goto('/notifications')
  await expect(page.getByRole('heading', { name: 'Notifications' })).toBeVisible()
  await expectNoHorizontalOverflow(page)
})

test('key routes have no horizontal overflow across responsive widths', async ({ page }) => {
  test.setTimeout(120_000)
  await resetAndLogin(page)
  for (const width of [360, 390, 430, 768, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    for (const path of ['/', '/home', '/explore', '/ideas', '/network', '/messages', '/settings']) {
      await page.goto(path, { waitUntil: 'domcontentloaded' })
      await expectNoHorizontalOverflow(page)
      const brokenImages = await page.evaluate(() => Array.from(document.images).filter((img) => img.getBoundingClientRect().width > 0 && (!img.complete || img.naturalWidth === 0)).map((img) => img.getAttribute('src') || img.src))
      expect(brokenImages, `broken images at ${path} ${width}px: ${brokenImages.join(', ')}`).toEqual([])
    }
  }
})
