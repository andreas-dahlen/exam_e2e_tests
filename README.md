# E2E Testing with Playwright

## Test Target:
[https://ha-fed25-testning.github.io/exam_e2e/](https://ha-fed25-testning.github.io/exam_e2e/) 

The URL is configured as `baseURL` in `playwright.config.js`.

**Tests are organized into separate files based on functionality: navigation, catalog, adding books, my books, and statistics.**

---

### Table of Contents

1. [Script Command API](#1-script-command-api)
2. [The Workflow and Approach](#2-the-workflow-and-approach)

---

## 1. Script Command API


  ### Available Test Suites:
1. **Navigation:** [navigation.spec.js](./tests/navigation.spec.js)
2. **Catalog:** [catalog.spec.js](./tests/catalog.spec.js)
3. **Add Book:** [addBook.spec.js](./tests/addBook.spec.js)
4. **My Books:** [myBooks.spec.js](./tests/myBooks.spec.js)
5. **Statistics:** [statistics.spec.js](./tests/statistics.spec.js)

  #### **The following npm scripts were created to simplify running Playwright in common modes during development and debugging:**

```bash
npm run test-e2e
```
**This command runs all the end-to-end tests using Playwright.**

---

```bash
npm run test-e2e-headed
```
**This command runs all the end-to-end tests in headed mode.**

---

```bash
npm run test-e2e-debug
```
**This command runs all the end-to-end tests in debug mode.**

  #### **Run a specific test suite:**
```bash
npm run test-e2e -- example.spec.js
npm run test-e2e-headed -- example.spec.js
npm run test-e2e-debug -- example.spec.js
```
>*note:*
> The standard `npx playwright test` commands still work. See the official [Playwright documentation](https://playwright.dev/docs/test-cli) for additional options.

---

## 2. The Workflow and Approach

- Started by writing user stories for the navigation features.
- Implemented and verified the navigation tests before moving on to other features.
- Continued testing features in order of priority to ensure that the most critical functionality was covered first.

- Used `getByTestId()` together with `toBeVisible()` as the primary strategy for locating and validating UI elements. This made the tests more reliable and easier to maintain.

- Used `toBeAttached()` when an element was expected to exist in the DOM but was not necessarily visible to the user.

- Used `getByText()` as a fallback locator when a suitable test ID was not available.

>*note:*

- `page.locator()` was used as a fallback strategy when `getByTestId()` was too specific and could make the tests brittle. For example, `page.locator('[data-testid^="star-"]')` was used to locate star-rating elements with dynamic IDs, making the tests resilient to book title changes or/and removals.