# Learning Playwright 4x

Hands-on Playwright examples in TypeScript, built step by step while learning the framework. The lesson folders in [tests/](tests/) cover test basics, annotations, code generation, browser contexts, and navigation.

## Setup

```bash
git clone https://github.com/mahuuamukkeji/LearningJPlaywright4x.git
cd LearningJPlaywright4x
npm install
npx playwright install
```

## Project Structure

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
│   └── 05_Locator_Commands/
│       ├── 10_TC_Navigation.spec.ts
│       └── 11_Project_VWO.spec.ts
├── docs/images/                      # Illustrations used in this guide
├── AGENTS.md                         # Codex test template shortcuts
├── playwright.config.ts              # Chromium test runner configuration
├── .github/workflows/playwright.yml   # Tests on push / pull request
└── package.json
```

## How browsers, contexts, and pages fit together

![One Chromium browser contains an admin context and a viewer context, each with its own page and cookie jar.](docs/images/browser-contexts.webp)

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

![Codegen records a login attempt. On replay, the test checks the invalid-credentials message.](docs/images/codegen-login.webp)

Codegen turns your interactions with the cart into Playwright actions. In this test, `fill()` enters the credentials and `click()` submits the form. The green check shows why a rejected login can pass the test. The `toContainText()` assertion retries until the error element contains the expected message or the assertion times out.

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

![The same login form in a 1920 × 1080 desktop viewport and a 375 × 667 mobile viewport.](docs/images/viewport-emulation.webp)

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

## Create a Test with Codex

The project instructions in [AGENTS.md](AGENTS.md) define two chat shortcuts. In Codex, enter either command with your desired test title:

```text
create "verify the page loaded"
create-pw "verify the page loaded"
```

Both insert this template with the title you provide:

```ts
import { test, expect } from '@playwright/test';

test('verify the page loaded', async ({ page }) => {

});
```

The destination is the file you specify, then the active test file if available. Otherwise, Codex creates `tests/verify-the-page-loaded.spec.ts`, deriving the filename from your title. Without a title, the test defaults to `Verify the page loaded`. Existing tests are preserved, and the test body stays empty for you to fill in. These are Codex chat commands.

## Test Runner vs Library Mode

| | `@playwright/test` (01, 04-07, 09-11) | `playwright` library (02, 03, 08) |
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
- `reporter: 'html'`: open the report with `npx playwright show-report`.
- `trace: 'on-first-retry'`: records a trace when a test is retried.
- `projects`: Chromium enabled (Firefox, WebKit, mobile configs are commented out).

## Useful Commands

```bash
npx playwright test                  # run all spec files
npx playwright test --list           # list discovered tests
CI=1 npx playwright test --list       # check discovery and reject focused tests
npx playwright test --headed         # run with a visible browser
npx playwright test --ui             # interactive UI mode
npx playwright test --debug          # step through with the inspector
npx playwright show-report           # open the HTML report
npx playwright codegen https://sdet.live   # record actions into code
```

## CI

[.github/workflows/playwright.yml](.github/workflows/playwright.yml) runs the suite on every push and pull request to `main` / `master`. It installs dependencies and Playwright browsers, runs `npx playwright test`, and uploads the HTML report as a build artifact.

The browser examples visit public practice sites and require internet access. The annotation lessons include intentional skips and an expected failure, so those outcomes are part of the examples.
