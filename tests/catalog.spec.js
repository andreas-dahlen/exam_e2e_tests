import { test, expect } from '@playwright/test'


test.describe('Catalog', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('./')
  })

  // "As a user, I want to be able to see a catalog of books, so that I can browse the available titles."
  test('should be a catalog of books', async ({ page }) => {
    await expect(page.locator('.book').first()).toBeVisible()
  })

  // "As a user, I want to be able to see the title of a book, so that I can so i can identify it easily."
  test('book should contain text', async ({ page }) => {
    await expect(page.locator('.book').first()).not.toBeEmpty()
  })

  // "As a user, I want to be able to have a add to favorites button, so that I can have the option to make a collection."
  test('should be a favorites button', async ({ page }) => {
    await expect(page.locator('[data-testid^="star-"]').first()).toBeVisible()
  })

  // "As a user, I want to be able to mark and unmark a book as favorite, so that I can see it with a heart icon that indicates it is a favorite and remove it."
  test('favorite toggle should switch on and off', async ({ page }) => {
    const button = page.locator('.star').first()

    await button.click()
    await expect(button).toHaveClass(/selected/)

    await button.click()
    await expect(button).not.toHaveClass(/selected/)
  })
})
