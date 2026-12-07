import { expect, test } from '@playwright/test'

test.describe('Frontend', () => {
  test('home page renders', async ({ page }) => {
    await page.goto('http://localhost:3000')

    await expect(page).toHaveTitle(/Quadro/)
    await expect(page.locator('h1').first()).toHaveText(/Quadro/i)
  })
})
