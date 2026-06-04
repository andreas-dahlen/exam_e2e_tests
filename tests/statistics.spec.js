import { test, expect } from '@playwright/test'

test.describe('Statistics', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('./')
    await page.getByTestId("statistics").click()
  })

  // "As an administrator, I want to be able to see the total number of books in the catalog, so that I can understand the size of the collection."
  test('i can see number of books text', async ({ page }) => {
    await expect(page.getByTestId("book-count")).not.toBeEmpty()
  })

  function getNumberFromText(string) {
    // return Number(text.substring(11, string.length - 8))
    return Number(string.match(/\d+/)?.[0]) //less fragile number extraction.
  }

  // "As an administrator, I want to be able to see the total number of books change when a new book is added`, so that I can monitor the growth of the collection."
  test('i can see number of books change when i add a book', async ({ page }) => {
    const beforeText = await page.getByTestId("book-count").innerText()
    const beforeNumber = getNumberFromText(beforeText)
    // expect(beforeNumber).toBe(13) //NOTE! removed this part due to test frigility due to possible changes in amount of books.
    await page.getByTestId("add-book").click()

    await page.getByTestId("add-input-title").fill('Test Book')
    await page.getByTestId("add-input-author").fill('test Author')

    await page.getByTestId('add-submit').click()
    await page.getByTestId("statistics").click()

    const afterText = await page.getByTestId("book-count").innerText()
    const afterNumber = getNumberFromText(afterText)
    expect(afterNumber).toBe(beforeNumber + 1)
  })

  // "As an administrator, I want to be able to see the total number of favorites, so that I can easily track the amount of user engagement."
  test('can i see favorited books', async ({ page }) => {
    await expect(page.getByTestId("stars-count")).not.toBeEmpty()
  })

  // "As an administrator, I want to be able to see the total number of favorites change when a book is marked as favorite, so that I can monitor user engagement."
  test('can i see number of favorited books change', async ({ page }) => {

    const beforeText = await page.getByTestId("stars-count").innerText()
    const before = Number(beforeText)

    await page.getByTestId("catalog").click()
    await page.locator('[data-testid^="star-"]').first().click()

    await page.getByTestId("statistics").click()

    const afterText = await page.getByTestId("stars-count").innerText()
    const after = Number(afterText)

    expect(after).toBe(before + 1)
  })
})

