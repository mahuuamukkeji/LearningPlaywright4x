# Playwright test shortcuts

When the user issues `create <title>` or `create-pw <title>` as a test scaffolding command, insert this Playwright template, replacing the test title with the supplied title verbatim and escaping it as a valid TypeScript string. Strip optional surrounding quotes from the supplied title.

```ts
import { test, expect } from '@playwright/test';

test('Verify the page loaded', async ({ page }) => {

});
```

The title is optional and defaults to `Verify the page loaded`. An explicit destination file takes precedence over the active test file; when neither is supplied, create `tests/<title-slug>.spec.ts`, using a lowercase, hyphen-separated filename derived from the title (or `playwright-test` if no usable slug remains). Keep the generated test body empty and preserve existing file contents. Append to existing files and merge missing `test` and `expect` imports without duplicating them.

## Testing

Run `npx playwright test` to execute the spec files under `tests/`. Use `CI=1 npx playwright test --list` to verify discovery and reject focused tests without opening browsers. Leave `test.only` examples commented out so CI can run the full suite.

## Commits and pushes

When the user asks for a commit, commit on `main` and push only to `origin/main`.
