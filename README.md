# LearningJSTSPlaywright4x

A learning repository for practicing JavaScript and TypeScript end-to-end test automation with Playwright.

## About

This project is a workspace for exploring Playwright concepts, writing browser tests, and strengthening software testing skills. Examples and exercises can cover page navigation, locators, assertions, test isolation, API testing, fixtures, and test reporting.

## Topics

- JavaScript and TypeScript fundamentals
- Playwright test setup and configuration
- Browser automation
- Locators and web interactions
- Assertions and test design
- Test fixtures and reusable helpers
- API testing
- Debugging and failure investigation
- Playwright HTML reports

## Getting Started

To add or run Playwright examples, first ensure you have a supported Node.js release installed.

```bash
npm init playwright@latest
```

The Playwright setup process can create the configuration, example tests, and npm scripts needed for the project.

Run tests after the project has been initialized:

```bash
npx playwright test
```

To view an HTML report:

```bash
npx playwright show-report
```

## Development Notes

- Keep tests independent and avoid relying on shared browser state.
- Use Playwright locators that identify elements clearly and remain resilient to UI changes.
- Use assertions to verify visible behavior and application state.
- Add screenshots or traces only when they improve debugging.

## Ignored Files

Generated dependencies and test artifacts are excluded through `.gitignore`, including `node_modules`, Playwright reports and caches, test results, build output, environment files, and editor settings.
