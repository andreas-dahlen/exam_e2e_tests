import { test, expect } from '@playwright/test'

test.describe('add book', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('./')
  })


  test('smoke test: Find header', async ({ page }) => {
    const title = await page.title()
    expect(title).toBe('Läslistan')
  })
})