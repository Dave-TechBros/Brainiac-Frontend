import { expect, type Page } from '@playwright/test'

export async function resetAndLogin(page: Page, email = 'ada@brainiac.ng', password = 'password123') {
  await page.goto('/')
  await page.evaluate(() => {
    localStorage.clear()
  })
  await page.goto('/login')
  await page.getByLabel('Email address').fill(email)
  await page.getByLabel('Password').fill(password)
  await page.locator('button[type="submit"]', { hasText: 'Sign in' }).click()
  await expect(page).toHaveURL(/\/home/)
}

export async function expectNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  expect(overflow, 'page should not overflow horizontally').toBeLessThanOrEqual(1)
}
