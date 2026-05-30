# E2E Testing with Playwright

## Test Target:
[https://ha-fed25-testning.github.io/exam_e2e/](https://ha-fed25-testning.github.io/exam_e2e/) 

The URL is configured as `baseURL` in `playwright.config.js`.

**Tests are organized into different files based on their functionality, such as navigation, catalog, adding books, myBooks, and statistics.**

---

### Table of Contents


1. **Script Command API**
2. **The workflow and approach**

---

## 1. Script Command API

  #### **The following commands are available to run all tests:**

  ### available test suites:
  1. **Navigation:** (`navigation.spec.js`)
  2. **Catalog:** (`catalog.spec.js`)
  3. **AddBook:** (`addbook.spec.js` )
  4. **myBooks:** (`mybooks.spec.js` )
  5. **Statistics:** (`statistics.spec.js`) 

````bash
npm run test-e2e
````
**This command runs all the end-to-end tests using Playwright. It executes the tests in headless mode by default, which means that the browser will not be visible during test execution.**

---

````bash
npm run test-e2e-headed
````
**This command runs all the end-to-end tests in headed mode, which means that the browser will be visible during test execution. This can be useful for debugging and visually verifying the tests.**

---

````bash
npm run test-e2e-debug
````
**This command runs all the end-to-end tests in debug mode, which allows you to step through the tests and inspect the state of the application at each step. This is particularly useful for troubleshooting and understanding test failures.**

  #### **The following commands are examples to run the specific test file:**
````bash
npm run test-e2e -- example.spec.js
npm run test-e2e-headed -- example.spec.js
npm run test-e2e-debug -- example.spec.js
````
>*note:*
>of course, the default `npx playwright test` commands still work. Check out the [Playwright documentation](https://playwright.dev/docs/test-cli) for more details on how to use Playwright.

---

## 2. The workflow and approach

> - Started with writing user stories for navigation features Then implemented the tests for navigation features, and then moved on to the next features in the order of priority. This approach helped to ensure that the most critical features were tested first and that the tests were organized in a logical and efficient manner.

> - Used getByTestId and toBeVisible as the priority for selecting elements and asserting their visibility, which made the tests more reliable and easier to maintain.

> - ToBeAttached as secondary assertion if its not necessarily visible but should be in the DOM.

> - Used getByText as fallback for selecting elements when getByTestId was not available, which provided a more flexible way to locate elements based on their text content.

## Installation
### Notes
#### stuff

**bold text**
*italic text*
~~strikethrough~~

- item 1
- item 2
  - nested item

1. first
2. second
3. third

[Google](https://google.com)

![alt text](image-url)


Use `npm install` to install packages

```js
console.log("hello")

# 📦 7. Quotes

```md
> This is a quote
````

| Name   | Age |
|--------|-----|
| Alice  | 20  |
| Bob    | 25  |

---

- `#` = structure
- `**` = emphasis
- `-` / `1.` = lists
- ``` ``` = code
- `[ ]( )` = links

---