import { test, expect } from '@playwright/test'

test.describe('Navigation', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('./')
  })

  /*
  "As a visitor, I want to be able to browse the website, so that I can enjoy the content." */
  test('homepage title is "läslistan"', async ({ page }) => {
    await expect(page).toHaveTitle('Läslistan')
  })

  /* "As a user, I want to be able to get to the add-book page, so that I can add new books." */
  test('can get to the add-book page', async ({ page }) => {
    await page.getByTestId("add-book").click()
    await expect(page.getByTestId("add-submit")).toBeVisible()
  })

  /* "As a user, I want to be able to get to my bookshelf, so that I can view my collection." */
  test('can get to my bookshelf', async ({ page }) => {
    await page.getByTestId("favorites").click()
    await expect(page.getByTestId("book-list")).toBeAttached()
  })

  /* "As an administrator, I want to be able to get to the statistics page, so that I can view site and user data."" */
  test('can get to statistic page', async ({ page }) => {
    await page.getByTestId("statistics").click()
    await expect(page.getByTestId("stars-count")).toBeVisible()
  })


  /*"As a user, I want to be able to get back to the homepage, so that I can easily access the catalog." */
  test('can get to catalog page', async ({ page }) => {
    await page.getByTestId("statistics").click()
    await page.getByTestId("catalog").click()
    await expect(
      page.getByText(/Välj dina favoriter/i)
    ).toBeVisible()

    //change to page.locator(.catalog) ?
  })
})