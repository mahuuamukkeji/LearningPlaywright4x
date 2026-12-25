# Learning Playwright 4x

Learn Playwright with TypeScript by running examples from [The Testing Academy](https://thetestingacademy.com/) in Chromium. This hands-on project includes runnable end-to-end tests, progressing from browser basics and locators to forms, tables, dropdowns, frames, windows, and JavaScript dialogs. Start with the [first test](#setup) or jump to a topic below. For a quick review, read the highlighted takeaway at the bottom of each note.

## Handwritten notes

| Topic | Jump to a lesson |
|---|---|
| Browser basics | [Browsers, contexts and pages](#how-browsers-contexts-and-pages-fit-together) · [Codegen](#05-generate-a-cart-login-test) · [Desktop and mobile viewports](#08-09-browser-context-and-page-settings) |
| Finding elements | [XPath](#xpath-for-web-tests) · [Table pagination](#find-a-row-across-pages) · [Dropdowns](#chapter-11-select-dropdown-options) |
| Frames and windows | [Frames](#chapter-12-work-with-frames-and-windows) · [Popups](#open-a-popup-and-return-to-the-parent) · [JavaScript dialogs](#chapter-13-handle-javascript-dialogs) |
| Interactive components | [SVG controls](#chapter-14-test-svg-controls-and-maps) · [SVG maps and optional chaining](#select-a-state-by-its-svg-path) · [Shadow DOM](#chapter-15-work-with-the-shadow-dom) |
| Test setup | [Create a test with Codex](#create-a-test-with-codex) |

More practice with [saved logins](#16-reuse-a-wingify-login), [step screenshots](#17-capture-a-screenshot-after-each-step), [link filters](#chapter-9-find-and-filter-multiple-elements) and [web tables](#chapter-10-read-a-web-table).

## Setup

Use Node.js 20 or later with npm. The browser examples need internet access. These commands install the dependencies and Chromium, then run the first test.

```bash
git clone https://github.com/mahuuamukkeji/LearningPlaywright4x.git
cd LearningPlaywright4x
npm ci
npx playwright install chromium
npx playwright test tests/01_Playwright_Basic/01_example.spec.ts
```

Chromium opens with a 1920 × 1080 viewport by default. When a lesson calls `page.pause()`, choose **Resume** in the Playwright Inspector to continue. After the run, open `tta-report/index.html` to see the results.

If you don't have a Wingify account, use this command to skip the three tests that need a saved login.

```bash
npx playwright test --grep-invert '07_Session_Storage' --workers=1
```

## Project Structure

<details>
<summary>Find a lesson by folder or filename</summary>

```
LearningPlaywright4x/
├── tests/
│   ├── 01_Playwright_Basic/
│   │   ├── 01_example.spec.ts
│   │   ├── 02_multiple_context.ts
│   │   ├── 03_normal_pw.ts
│   │   └── 04_tta-verify.spec.ts
│   ├── 02_Test_Annotations/
│   │   ├── 06_TTA_Annotations.spec.ts
│   │   └── 07_TTA_Describe.spec.ts
│   ├── 03_Playwright_Codegen/
│   │   └── 05_TTA_Cart_Codegen.spec.ts
│   ├── 04_BCP_Browser_BrowserContext_Page/
│   │   ├── 08_BCP_Example.spec.ts
│   │   └── 09_TC_TTA_Cart_FullHD_iPhone.spec.ts
│   ├── 05_Locator_Commands/
│   │   ├── 10_TC_Navigation.spec.ts
│   │   ├── 11_Project_VWO.spec.ts
│   │   ├── 12_Project2_VWO_Freetrial.spec.ts
│   │   └── xpath_practice.png
│   ├── 06_Playwright_Locators/
│   │   ├── 13_PW_Locators_Wingify.spec.ts
│   │   ├── 14_PW_Locators_CURA.spec.ts
│   │   └── 15_TTA_Cart.login.spec.ts
│   ├── 07_Session_Storage/
│   │   ├── SessionStorage.ts
│   │   └── 16_TestWingifyDashboard.spec.ts
│   ├── 08_CustomReporter/
│   │   ├── 17_TTACart_CurtomReporter.spec.ts
│   │   └── 17_TTACart_CurtomReporter.ts
│   ├── 09_Multiple_Element_Filter/
│   │   ├── 18_ME.spec.ts
│   │   ├── 19_ME_Footer.spec.ts
│   │   └── 20_ME_Filter.spec.ts
│   ├── 10_Webtables/
│   │   ├── 21_WT.spec.ts
│   │   ├── 22_WT_PW_Filter.spec.ts
│   │   ├── 23_WT.spec.ts
│   │   ├── 24_WT_Checkbox.spec.ts
│   │   ├── 25_WT_Pagination.spec.ts
│   │   └── 26_WT_Pagination.spec.ts
│   ├── 11_Web_Select_DropDown/
│   │   ├── 27_DropDown.spec.ts
│   │   ├── 28_L1_DropDown.spec.ts
│   │   └── 28_L2_DropDown.spec.ts
│   ├── 12_iframe_Windows/
│   │   ├── 29_Iframe.spec.ts
│   │   ├── 30_FrameSet.spec.ts
│   │   ├── 31_Nested_Iframe.spec.ts
│   │   └── 32_Windows.spec.ts
│   ├── 13_JS_Alerts/
│   │   ├── 33_Simple_AlertJS.Alerts.spec.ts
│   │   ├── 34_Confirmation_AlertJS.Alerts.spec.ts
│   │   └── 35_Prompt.AlertJS.spec.ts
│   ├── 14_SVG/
│   │   ├── 36_SVG_Basic.spec.ts
│   │   ├── 37_SVG_Advance.spec.ts
│   │   ├── 38_SVG_Advance.spec.ts
│   │   ├── 39_SVG_Map_Advance.spec.ts
│   │   └── 40_SVG_Optimized_Map_Advance.spec.ts
│   └── 15_Shadowm_DOM/
│       └── 41_Shadow_DOM.spec.ts
├── util/
│   ├── CustomReporter.ts             # Generates the TTA HTML report
│   └── ai/                           # Failure analysis and run comparisons
├── docs/images/                      # Handwritten notes and image prompts
├── .env-sample                       # Wingify login settings for lesson 16
├── AGENTS.md                         # Codex test template shortcuts
├── playwright.config.ts              # Chromium test runner configuration
├── .github/workflows/playwright.yml  # Tests on push / pull request
└── package.json
```

</details>

## How browsers, contexts, and pages fit together

![One browser runs separate admin and viewer contexts. Tabs in the same context share cookies.](docs/images/browser-contexts.webp)

Lesson 02 launches Chromium once and opens the same login URL twice. Each call to `browser.newContext()` creates an isolated session. If the admin signs in, their login cookie stays in the admin context. A second tab opened with `adminContext.newPage()` shares that session, while the viewer’s tab keeps its own. [See the two-user example.](tests/01_Playwright_Basic/02_multiple_context.ts)

With `@playwright/test`, each worker reuses a **browser**. Each test that requests the **page** fixture gets a fresh **context** and a tab to drive with actions such as `goto()` and `click()`. In library mode, your script manages that lifecycle.

---

## Examples

### 01. First test with the Playwright Test runner

File: [tests/01_Playwright_Basic/01_example.spec.ts](tests/01_Playwright_Basic/01_example.spec.ts)

```ts
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  // Browser, Context -> page
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});
```

What you learn:
- `test()` defines a test, `expect()` makes assertions.
- `{ page }` is a built-in fixture: a ready page in a fresh context.
- `toHaveTitle()` is a web-first assertion, it auto-retries until the title matches or the timeout is hit.

Run it:
```bash
npx playwright test tests/01_Playwright_Basic/01_example.spec.ts
```

### 02. Multiple browser contexts (two users, one browser)

File: [tests/01_Playwright_Basic/02_multiple_context.ts](tests/01_Playwright_Basic/02_multiple_context.ts)

```ts
import { chromium } from "playwright";

async function multiUserTest() {
    let browser = await chromium.launch({ headless: false });

    // Admin
    let adminContext = await browser.newContext();
    let adminPage = await adminContext.newPage();
    await adminPage.goto("https://app.vwo.com/login");

    // Viewer
    let viewerContext = await browser.newContext();
    let viewerPage = await viewerContext.newPage();
    await viewerPage.goto("https://app.vwo.com/login");

    await adminContext.close();
    await viewerContext.close();
    await browser.close();
}
multiUserTest();
```

What you learn:
- One browser can host many contexts, each with its own cookies and storage.
- Ideal for multi-role scenarios (admin + viewer, buyer + seller, chat between two users) without launching two browsers.
- `headless: false` opens a visible browser window.

Run it:
```bash
npx tsx tests/01_Playwright_Basic/02_multiple_context.ts
```

### 03. Plain Playwright library (manual lifecycle)

File: [tests/01_Playwright_Basic/03_normal_pw.ts](tests/01_Playwright_Basic/03_normal_pw.ts)

```ts
import { chromium, Browser, BrowserContext, Page } from "playwright";

async function run() {
    let browser: Browser = await chromium.launch({ headless: false });
    let context: BrowserContext = await browser.newContext();
    let page = await context.newPage();

    await page.goto("https://example.com");
    console.log("Title:", await page.title());

    // Cleanup, reverse order
    await page.close();
    await context.close();
    await browser.close();
}

run();
// Output -> Title: Example Domain
```

What you learn:
- Using Playwright as a library, without the test runner.
- The types `Browser`, `BrowserContext`, `Page`.
- Clean up in reverse order: page, then context, then browser.

Run it:
```bash
npx tsx tests/01_Playwright_Basic/03_normal_pw.ts
```

### 04. Verify a live site (The Testing Academy)

File: [tests/01_Playwright_Basic/04_tta-verify.spec.ts](tests/01_Playwright_Basic/04_tta-verify.spec.ts)

```ts
import { test, expect } from '@playwright/test'

test('Verify the TheTestingAcademy works', async ({ page }) => {
    await page.goto("https://sdet.live");
});
```

What you learn:
- The smallest possible test: navigate and pass if the page loads.
- Next step: add assertions such as `await expect(page).toHaveTitle(/.../)`.

Run it:
```bash
npx playwright test tests/01_Playwright_Basic/04_tta-verify.spec.ts
```

---

### 05. Generate a cart login test

File: [05_TTA_Cart_Codegen.spec.ts](tests/03_Playwright_Codegen/05_TTA_Cart_Codegen.spec.ts)

![Codegen records the login steps. The test passes when the rejected login produces the expected error.](docs/images/codegen-login.webp)

Codegen records the actions you take in TTA Cart. In lesson 05, `fill()` enters the credentials and `click()` submits the form. The test expects the cart to reject this login. It uses `toContainText()` to check the error message, retrying until the text matches or the assertion times out.

```ts
const error = page.locator('[data-test="error"]');
await expect(error).toContainText('do not match');
```

The example above checks a short phrase. The lesson file checks the full message.

```bash
npx playwright codegen https://app.thetestingacademy.com/playwright/ttacart/
npx playwright test tests/03_Playwright_Codegen/05_TTA_Cart_Codegen.spec.ts
```

### 06-07. Annotations and grouped tests

Files: [06_TTA_Annotations.spec.ts](tests/02_Test_Annotations/06_TTA_Annotations.spec.ts) and [07_TTA_Describe.spec.ts](tests/02_Test_Annotations/07_TTA_Describe.spec.ts).

- `test.skip()` skips a test; `test.fixme()` marks work that still needs fixing.
- `test.fail()` marks an expected failure. The lesson deliberately compares `90` with `100` to demonstrate it.
- `test.slow()` increases the test's timeout.
- `test.describe()` groups related scenarios.
- `test.only()` focuses a test during local development. The example is commented out because CI rejects focused tests through `forbidOnly`.

```bash
npx playwright test tests/02_Test_Annotations/
```

### 08-09. Browser, context, and page settings

Files: [08_BCP_Example.spec.ts](tests/04_BCP_Browser_BrowserContext_Page/08_BCP_Example.spec.ts) and [09_TC_TTA_Cart_FullHD_iPhone.spec.ts](tests/04_BCP_Browser_BrowserContext_Page/09_TC_TTA_Cart_FullHD_iPhone.spec.ts).

![Set the context options before opening a page. Compare a 1920 × 1080 desktop with a 375 × 667 touch viewport in Chromium.](docs/images/viewport-emulation.webp)

The two tests in lesson 09 both call `page.goto()` with the VWO login URL. The desktop test sets a 1920 × 1080 viewport, French locale, and Paris timezone and geolocation. The mobile test sets a 375 × 667 viewport, enables touch, and supplies an iPhone user agent. Both run in Chromium and set these options on `browser.newContext()` before opening the page.

Lesson 08 shows the manual setup and cleanup in a standalone function. Lesson 09 registers the runnable tests and closes each context after navigation.

```bash
npx playwright test tests/04_BCP_Browser_BrowserContext_Page/09_TC_TTA_Cart_FullHD_iPhone.spec.ts
```

### 10. Navigation options

File: [10_TC_Navigation.spec.ts](tests/05_Locator_Commands/10_TC_Navigation.spec.ts)

This lesson calls `page.goto()` with a 4.5-second timeout, `waitUntil: 'load'`, and a `referer` header. It opens the TTA multiple-element filter practice page.

```bash
npx playwright test tests/05_Locator_Commands/10_TC_Navigation.spec.ts
```

### 11–15. Form and login locators

| Lesson | What the example does |
|---|---|
| [11. Wingify login](tests/05_Locator_Commands/11_Project_VWO.spec.ts) | Uses CSS IDs to submit invalid credentials and print the sign-in error. |
| [12. Wingify free trial](tests/05_Locator_Commands/12_Project2_VWO_Freetrial.spec.ts) | Enters an invalid email and uses XPath `contains()` to find and check the validation message. |
| [13. Wingify textboxes](tests/06_Playwright_Locators/13_PW_Locators_Wingify.spec.ts) | Finds the email and password fields by role and accessible name, then fills them. |
| [14. CURA appointment](tests/06_Playwright_Locators/14_PW_Locators_CURA.spec.ts) | Signs in using labeled fields and checks that the appointment heading appears. |
| [15. TTA Cart locked-out user](tests/06_Playwright_Locators/15_TTA_Cart.login.spec.ts) | Finds the username by placeholder, submits the login form, and checks the exact text of the lockout alert. |

#### XPath for web tests

![XPath predicates narrow the search. The following-sibling axis moves from the cell containing Helen Bennett to UK in the same row.](tests/05_Locator_Commands/xpath_practice.png)

In [lesson 12](tests/05_Locator_Commands/12_Project2_VWO_Freetrial.spec.ts), `contains()` checks a class name. In [lesson 21](tests/10_Webtables/21_WT.spec.ts), you can use the same function to find a name in a table. Try these XPath expressions on the customer table.

| XPath | What it selects |
|---|---|
| `//table[@id='customers']` | The table with the ID `customers`. |
| `//td[contains(., 'Helen')]` | A data cell whose text contains **Helen**. |
| `following-sibling::td[1]` | The first data cell after the current cell in the same row. |

XPath positions start at **1**. Playwright's `nth()` starts at **0**. For the second data cell in a row, compare the relative XPath `./td[2]` with `row.locator('td').nth(1)`.

### 16. Reuse a Wingify login

[SessionStorage.ts](tests/07_Session_Storage/SessionStorage.ts) opens Chromium, signs in, and saves the browser context's cookies and local storage to `user-session.json`. The three [dashboard tests](tests/07_Session_Storage/16_TestWingifyDashboard.spec.ts) each start with a fresh context that loads this file through `storageState`.

1. Copy [`.env-sample`](.env-sample) to `.env` in the repository root if you don't already have one. Set `VWO_USER` and `VWO_PASS` to your Wingify test account credentials.
2. Check the `accountId` values in the dashboard URLs. Use accounts your login can access.
3. Run the setup script from the repository root. Once it prints `Session saved to user-session.json`, run the tests.

```bash
npx tsx tests/07_Session_Storage/SessionStorage.ts
npx playwright test tests/07_Session_Storage/
```

The first test calls `page.pause()`. In headed mode, choose **Resume** in the Inspector to continue. These tests take screenshots only on failure.

Keep `.env` and `user-session.json` private. Git ignores both files. If the session expires, run the setup script again.

### 17. Capture a screenshot after each step

[Lesson 17](tests/08_CustomReporter/17_TTACart_CurtomReporter.spec.ts) repeats the locked-out login from lesson 15 in five named steps. The `stepWithScreenshot()` helper uses `test.step()` to label each action and `step.attach()` to add a PNG in a `finally` block. This captures the page even when an assertion fails.

```bash
npx playwright test tests/08_CustomReporter/
```

Open `tta-report/index.html` and select **TTA Cart locked_out_user @epic**. Compare the screenshots for **Enter password** and **Verify the locked-out user message** to see the alert appear. The [TTA reporter](util/CustomReporter.ts) matches each image to its step by name, starting with `step-0-screenshot`.

## Compare TTA Cart reports

Lesson 17 disables automatic screenshots, video, and tracing. To see the same login with a single screenshot and a video, run lesson 15.

```bash
npx playwright test tests/06_Playwright_Locators/15_TTA_Cart.login.spec.ts --project=chromium
```

Open `tta-report/index.html` in a browser to see the latest run. On macOS, use the command below. Select the test name to inspect its logs, screenshot, and video. Earlier runs are listed in `tta-report/history.html`.

```bash
open tta-report/index.html
```

The same run writes Allure results to `allure-results/`. To view them with the bundled Allure CLI, run the following command with Java available on your path.

```bash
npx allure serve allure-results
```

## Practice with links, tables, and dropdowns

### Chapter 9. Find and filter multiple elements

| Lesson | What to look for |
|---|---|
| [18. Account links](tests/09_Multiple_Element_Filter/18_ME.spec.ts) | Compare `allInnerTexts()`, which returns link labels, with `all()`, which returns locators you can use to read each `href`. |
| [19. Footer links](tests/09_Multiple_Element_Filter/19_ME_Footer.spec.ts) | Scope the search to `footer a` and count the links in that part of the page. |
| [20. Filter by text](tests/09_Multiple_Element_Filter/20_ME_Filter.spec.ts) | Narrow the account links to **Forgotten Password** or **Order History** with `filter({ hasText })`. |

```bash
npx playwright test tests/09_Multiple_Element_Filter/
```

If you see `Promise { <pending> }` in the console, add `await` before reading the attribute, as in `console.log(await link.getAttribute('href'))`. In headed mode, lesson 20 pauses in the Inspector. Choose **Resume** to continue.

### Chapter 10. Read a web table

| Lesson | How the test finds the data |
|---|---|
| [21. XPath](tests/10_Webtables/21_WT.spec.ts) | Build an XPath for each cell. When a cell contains **Helen Bennett**, read the country beside it with `following-sibling::td`. |
| [22. Row filter](tests/10_Webtables/22_WT_PW_Filter.spec.ts) | Filter the same table by **Helen Bennett** and check that the third cell in the matching row contains `UK`. |
| [23. Read every row](tests/10_Webtables/23_WT.spec.ts) | Loop through the sample table and use `allInnerTexts()` to print each row's data cells. |
| [24. Row checkbox](tests/10_Webtables/24_WT_Checkbox.spec.ts) | Find the row containing `Rohan.Mehta` before clicking its checkbox. This keeps the click tied to the name even if the row moves. |

#### Find a row across pages

![Filter each page for Luca Greco, read Italy from the matching row, or stop if Next is disabled and no match was found.](docs/images/table-pagination.webp)

[Lesson 25](tests/10_Webtables/25_WT_Pagination.spec.ts) looks for **Luca Greco** on the current page. If the row is missing, the test clicks **Next** and searches again. If **Next** is disabled, the test stops with a `Row not found!` error.

[Lesson 26](tests/10_Webtables/26_WT_Pagination.spec.ts) moves that loop into `findRowByName(page, name)`. Both tests currently pass `'Luca Greco'` and read the email and country from the matching row. Look for `luca@tta.dev Italy` in the output.

```bash
npx playwright test tests/10_Webtables/ --workers=1
```

#### Try both filters in one file

Save these examples as `tests/filter.spec.ts` and run `npx playwright test tests/filter.spec.ts`.

```ts
import { test, expect } from '@playwright/test';

test('find the password reset link in the account menu', async ({ page }) => {
  await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter');
  const links = page.locator('a.list-group-item');
  await expect(links.filter({ hasText: 'Forgotten Password' })).toHaveCount(1);
});

test('check the country for Helen Bennett', async ({ page }) => {
  await page.goto('https://awesomeqa.com/webtable.html');
  const row = page.locator('#customers tr').filter({ hasText: 'Helen Bennett' });
  await expect(row.locator('td').nth(2)).toHaveText('UK');
});
```

### Chapter 11. Select dropdown options

![Use selectOption for a native select. For custom controls, click JavaScript, choose Pytest and JUnit, or search for Delhi.](docs/images/dropdown-controls.webp)

Check the element in the Inspector first. For a native HTML `<select>`, use `selectOption()`. For a custom menu, open the control and click a visible option.

| Lesson | What to try |
|---|---|
| [27. Native select](tests/11_Web_Select_DropDown/27_DropDown.spec.ts) | Select **Option 2** with `page.selectOption('#dropdown', 'Option 2')`. |
| [28 L1. Custom menus](tests/11_Web_Select_DropDown/28_L1_DropDown.spec.ts) | Open the language menu and choose **JavaScript** by role. Open the experience menu and choose **Mid-level (4-6 years)** by exact text. |
| [28 L2. Search and multiple selections](tests/11_Web_Select_DropDown/28_L2_DropDown.spec.ts) | Pick **Cypress**, select **Pytest** and **JUnit** together, and add the `api-testing` and `security` tags. Type `del` in the city field and select **Delhi** when it appears. |

Run one test at a time so you can inspect each selection before choosing **Resume**.

```bash
npx playwright test tests/11_Web_Select_DropDown/ --workers=1
```

## Practice with frames, windows, and dialogs

### Chapter 12. Work with frames and windows

![Choose the visible #pact1 frame, follow #pact2 and #pact3, then fill the #glaf field with Playwright.](docs/images/nested-frames.webp)

An iframe embeds another document in the current page. Start with `page.frameLocator()` and look up fields inside that frame.

- [29. Vehicle registration](tests/12_iframe_Windows/29_Iframe.spec.ts) fills the form in `#frame-one` and prints the submitted details. Check the console for `Hyundai i10`, then choose **Resume** in the Inspector.
- [30. Named frames](tests/12_iframe_Windows/30_FrameSet.spec.ts) lists the `side`, `main`, and `footer` frames. It reads the heading in `main` and clicks the registration link in `side`.
- [31. Nested iframes](tests/12_iframe_Windows/31_Nested_Iframe.spec.ts) fills one field at each of three levels. SelectorsHub uses the ID `pact1` twice. The `:visible` filter selects the displayed frame so Playwright can enter it without a strict mode violation.

```ts
const frame1 = page.frameLocator('iframe#pact1:visible');
const frame2 = frame1.frameLocator('#pact2');
const frame3 = frame2.frameLocator('#pact3');
await frame3.locator('#glaf').fill('Playwright');
```

To read the hidden copy’s heading, use `:not(:visible)` on the iframe and read the text directly from the DOM.

```ts
const hiddenFrame = page.frameLocator('iframe#pact1:not(:visible)');
console.log(await hiddenFrame.locator('h3').textContent()); // Dare for you
```

#### Open a popup and return to the parent

![Listen for a popup before clicking the link, verify New Window, close the child, then check the parent heading.](docs/images/popup-window.webp)

[Lesson 32](tests/12_iframe_Windows/32_Windows.spec.ts) starts listening for the popup **before** clicking the link. This catches the new page even if it opens immediately. The original `page` stays available after the popup closes.

```ts
const popupPromise = page.waitForEvent('popup');
await page.getByText('Click Here').click();
const popup = await popupPromise;
await expect(popup.locator('h3')).toHaveText('New Window');
await popup.close();
await expect(page.locator('h3')).toHaveText('Opening a new window');
```

```bash
npx playwright test tests/12_iframe_Windows/ --workers=1
```

### Chapter 13. Handle JavaScript dialogs

![A dialog handler accepts an alert, dismisses a confirmation, or sends Pramod to a prompt. Check the result after the dialog closes.](docs/images/javascript-dialogs.webp)

Register `page.once('dialog', ...)` before the click. The handler runs for the next dialog and must accept or dismiss it so the click can finish.

| Lesson | How the handler responds | Expected text in `#result` |
|---|---|---|
| [33. Alert](tests/13_JS_Alerts/33_Simple_AlertJS.Alerts.spec.ts) | `await dialog.accept()` | `You successfully clicked an alert` |
| [34. Confirmation](tests/13_JS_Alerts/34_Confirmation_AlertJS.Alerts.spec.ts) | `await dialog.accept()` | `You clicked: Ok` |
| [35. Prompt](tests/13_JS_Alerts/35_Prompt.AlertJS.spec.ts) | `await dialog.accept('Pramod')` | `You entered: Pramod` |

Try the other branch in lesson 34. Switch the handler to `await dialog.dismiss()` and the assertion to `You clicked: Cancel`.

```bash
npx playwright test tests/13_JS_Alerts/
```

## Practice with SVG and Shadow DOM

### Chapter 14. Test SVG controls and maps

![Find a circle by ID, the Q3 bar by label, and the four-star option by its radio role and accessible name.](docs/images/svg-controls.webp)

An inline SVG is part of the page. You can click the whole graphic, a shape inside it, or a control with an accessible name.

| Lesson | What to try |
|---|---|
| [36. Search icon](tests/14_SVG/36_SVG_Basic.spec.ts) | Enter `macmini` on Flipkart, click the first `svg`, and read the product titles in the terminal. This locator depends on the order of the icons. |
| [37. Blue circle](tests/14_SVG/37_SVG_Advance.spec.ts) | Click `#circle-blue` and check that `#shapes-output` contains `Blue circle`. |
| [38. Chart and rating](tests/14_SVG/38_SVG_Advance.spec.ts) | Select the third bar with `getByLabel(/Q3 bar/)`, then choose the radio button named **4 stars**. |

#### Select a state by its SVG path

![Optional chaining skips a path with no class. The two examples look for INTR anywhere in the class or UP at the end.](docs/images/svg-map-paths.webp)

[Lesson 39](tests/14_SVG/39_SVG_Map_Advance.spec.ts) loops through the `<path>` elements in the India map under `#admin1_map_inner`. The note calls the class string `cls`. The test calls it `classOfState`. Look for `sm_state sm_state_INTR` in the terminal. The loop clicks that path because its class contains `INTR`.

```ts
const classOfState = await state.getAttribute('class');
if (classOfState?.includes('INTR')) {
  await state.click();
}
```

**Why the question mark?** If a path has no `class` attribute, `getAttribute('class')` returns `null`. Optional chaining (`?.`) skips the call to `includes()` and returns `undefined`, so the `if` block skips the click. When the class is a string, `includes()` checks for an exact, case-sensitive substring.

[Lesson 40](tests/14_SVG/40_SVG_Optimized_Map_Advance.spec.ts) searches all paths on the page. Compare `includes('INTR')` with `endsWith('UP')`. The second condition matches `sm_state sm_state_INUP` but would skip `sm_state sm_state_INUP active` because `UP` is no longer at the end.

```bash
npx playwright test tests/14_SVG/ --workers=1
```

### Chapter 15. Work with the Shadow DOM

![Playwright locators reach controls inside open shadow roots. Scope the search to the cart, click Increment twice and check for 5.](docs/images/shadow-dom.webp)

[Lesson 41](tests/15_Shadowm_DOM/41_Shadow_DOM.spec.ts) submits an account form, checks that the status contains the email address, increments a cart counter twice, and submits a second form inside `nested-host`.

Playwright’s role and test ID locators can find controls inside open shadow roots. Start with the cart’s test ID so that both clicks and the assertion target the same component, even if another counter has an **Increment** button.

```ts
const cart = page.getByTestId('counter-cart');
const increment = cart.getByRole('button', { name: 'Increment' });
await increment.click();
await increment.click();
await expect(cart.getByTestId('counter-value')).toHaveText('5');
```

```bash
npx playwright test tests/15_Shadowm_DOM/41_Shadow_DOM.spec.ts
```

## Create a Test with Codex

![Codex uses a specified file first, then an active test file. Otherwise the title Cart login becomes tests/cart-login.spec.ts.](docs/images/codex-test-shortcut.webp)

The project instructions in [AGENTS.md](AGENTS.md) define two chat shortcuts. Enter either command in Codex with your desired test title.

```text
create "Cart login"
create-pw "Cart login"
```

Both commands insert the same empty test.

```ts
import { test, expect } from '@playwright/test';

test('Cart login', async ({ page }) => {

});
```

Codex uses the file you specify or the active test file if one is open. Otherwise, it derives the filename from the title and creates `tests/cart-login.spec.ts`. Existing tests stay in place. If you omit the title, the default is `Verify the page loaded`.

To make a matching handwritten note, use the [shared prompt and lesson examples](docs/images/prompts.md).

## Test Runner vs Library Mode

| | `@playwright/test` (01, 04–07, 09–41) | `playwright` library (02, 03, 08 and the lesson 16 setup script) |
|---|---|---|
| File naming | `*.spec.ts` | any `.ts` |
| Browser / context / page | created for you (fixtures) | you create and close them |
| Assertions | built-in `expect` with auto-retry | none, add your own |
| Reports, retries, parallel | yes | no |
| Run with | `npx playwright test` | `npx tsx <file>` |

## Configuration Highlights

From [playwright.config.ts](playwright.config.ts):

- `testDir: './tests'`: where tests live.
- `fullyParallel: true`: tests run in parallel.
- `forbidOnly: !!process.env.CI`: CI rejects accidental `test.only()` calls.
- `retries`: 2 on CI, 0 locally.
- Normal runs use Allure and the TTA HTML reporter. Discovery with `--list` prints test names to the terminal.
- By default, Playwright captures screenshots and video for tests using the page fixture and collects a trace on the first retry. Lessons 16 and 17 override these settings with `test.use()`.
- The Chromium project uses `headless: false` and a 1920 × 1080 viewport. Lesson 09 creates its own desktop and mobile contexts.

## Useful Commands

```bash
npx playwright test                  # run all specs after the lesson 16 setup
npx playwright test --list           # list discovered tests
CI=1 npx playwright test --list       # check discovery and reject focused tests
npx playwright test --workers=1      # inspect one test at a time
npx playwright test --ui             # interactive UI mode
npx playwright test --debug          # step through with the inspector
npx playwright codegen https://sdet.live   # record actions into code
```

## CI

GitHub Actions runs the suite on pushes and pull requests to `main` or `master`. Download the `playwright-report` artifact from the workflow run, extract it, and open `index.html` to inspect the TTA report. [View the workflow.](.github/workflows/playwright.yml)

The Ubuntu workflow runs the full suite. The current configuration opens a visible browser, so an unattended runner needs a display or a headless configuration. The workflow also leaves out the Wingify setup. On a fresh checkout, the three lesson 16 tests cannot load `user-session.json`.

The annotation lesson deliberately fails the assertion in `cart total is wrong, BUG-451` to demonstrate `test.fail()`. The TTA report counts the failed assertion in its **Failed** total. Playwright accepts that outcome because the test is marked as an expected failure.
