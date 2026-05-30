import { test, expect } from '@playwright/test'

test.describe('add book', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('./')
    await page.getByTestId("add-book").click()
  })

  // "As a user, I want to be able to read a label for the fields, so that I can understand what information to provide."
  test('should show input labels', async ({ page }) => {
    await expect(page.getByLabel("Titel")).toBeVisible()
    await expect(page.getByLabel("Författare")).toBeVisible()
  })

  // "As a user, I want to be able to see the add book form, so that I can see the fields needed to add a book."
  test('should show add book form fields', async ({ page }) => {
    await expect(page.getByTestId("add-input-title")).toBeVisible()
    await expect(page.getByTestId("add-input-author")).toBeVisible()
  })

  // "As a user, I want to there to be a submit button, so that I can submit the form."
  test('should show submit button', async ({ page }) => {
    await expect(page.getByTestId('add-submit')).toBeVisible()
  })


  // "As an administrator, I want the submit button to be disabled when an input is missing, so that you can't submit an incomplete form."
  test('button should be disabled', async ({ page }) => {
    await expect(page.getByTestId('add-submit')).toBeDisabled()
  })

  // "As a user, I want to be able to add a new book to the catalog, so that I can share my favorite books with others."
  test('book should be added to catalog', async ({ page }) => {
    //need to add text to both fields and the click submit button... then go over to katalog and do a query of visibilty of book...
    await page.getByTestId("add-input-title").fill('Test Book')
    await page.getByTestId("add-input-author").fill('test Author')

    await page.getByTestId('add-submit').click()
    await page.getByTestId("catalog").click()

    await expect(page.getByTestId("star-Test Book")).toBeVisible()

  })
})