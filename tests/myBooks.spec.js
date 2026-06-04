import { test, expect } from '@playwright/test'

test.describe('MyBooks', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('./')
  })

  // "As a user, I want `my bookshelf to be empty by default, so that I can add books to it later."
  test('favorites should be empty', async ({ page }) => {
    await page.getByTestId("favorites").click()
    await expect(page.getByTestId('book-list').locator('li')).toHaveCount(0)
  })

  // "As a user, I want to be able to see my favorite books, so that I can easily access the books I have marked as favorites."
  test('favorite should be visible', async ({ page }) => {
    const star = page.locator('[data-testid^="star-"]').first()

    const starId = await star.getAttribute('data-testid')
    expect(starId).toBeTruthy()

    const bookId = starId.replace('star-', '')

    await star.click()
    await page.getByTestId('favorites').click()

    await expect(page.getByTestId(`fav-${bookId}`)).toBeVisible()
  })

  // "As a user, I want to be able to remove books from my bookshelf, so that I can can change my mind about my selections."
  test('removed favorites should disappear from bookshelf', async ({ page }) => {
    const first = page.locator('[data-testid^="star-"]').first()
    const last = page.locator('[data-testid^="star-"]').last()

    const firstAttr = await first.getAttribute('data-testid')
    const lastAttr = await last.getAttribute('data-testid')

    expect(firstAttr).toBeTruthy()
    expect(lastAttr).toBeTruthy()

    const firstId = firstAttr.replace('star-', '')
    const lastId = lastAttr.replace('star-', '')

    await first.click()
    await last.click()
    await first.click()
    await page.getByTestId('favorites').click()

    await expect(page.getByTestId(`fav-${firstId}`)).not.toBeVisible()
    await expect(page.getByTestId(`fav-${lastId}`)).toBeVisible()
  })

  // "As a user, I want to be able to see the title of the book in my bookshelf, so that I can identify it easily."
  test('favorites should have book name', async ({ page }) => {
    const book = page.locator('.book').first()
    const star = book.locator('[data-testid^="star-"]')

    const starAttr = await star.getAttribute('data-testid')
    expect(starAttr).toBeTruthy()

    const starId = starAttr.replace('star-', '')

    await star.click()

    await page.getByTestId("favorites").click()

    await expect(page.getByTestId('book-list').locator('li')).toContainText(starId)
  })

  // "As a user, I want to be able to see favorites in a list, so that I can easily navigate my collection."
  test('favorites are displayed in a list', async ({ page }) => {
    await page.locator('[data-testid^="star-"]').first().click()

    await page.getByTestId("favorites").click()

    await expect(
      page.getByTestId('book-list').locator('li')
    ).toHaveCount(1)
  })
})

