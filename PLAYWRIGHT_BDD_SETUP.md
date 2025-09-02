# Playwright BDD Setup Guide

## Overview

This project demonstrates how to use `playwright-bdd` as an alternative to traditional `cucumber.js` for BDD testing with Playwright.

## Key Differences: playwright-bdd vs cucumber.js

### playwright-bdd Advantages

1. **Native Playwright Integration**
   - Uses Playwright Test runner directly
   - No need to manage browser instances manually
   - Built-in parallel execution

2. **TypeScript Support**
   - Full TypeScript support out of the box
   - Better IDE support and autocomplete
   - Type safety for step definitions

3. **Performance**
   - Faster test execution
   - Better resource management
   - Optimized for CI/CD pipelines

4. **Reporting**
   - Uses Playwright's rich HTML reporter
   - Screenshots and videos on failure
   - Trace viewer for debugging

### Configuration Differences

#### cucumber.js (Original)
```javascript
// cucumber.js
module.exports = {
  default: {
    require: ['step-definitions/**/*.js'],
    format: ['progress', 'json:reports/cucumber_report.json'],
    paths: ['features/**/*.feature']
  }
};
```

#### playwright-bdd (New)
```typescript
// playwright.config.ts
import { defineBddConfig } from 'playwright-bdd';

const testDir = defineBddConfig({
  paths: ['features/**/*.feature'],
  require: ['step-definitions/**/*.ts'],
  importTestFrom: 'fixtures/fixtures.ts'
});
```

### Step Definition Differences

#### cucumber.js Approach
```javascript
const { Given, When, Then, Before, After } = require('@cucumber/cucumber');
const { chromium, expect } = require('@playwright/test');

let browser, context, page;

Before(async function () {
  browser = await chromium.launch({ headless: false });
  context = await browser.newContext();
  page = await context.newPage();
});

Given('I am on the contact form page', async function () {
  await page.goto('http://localhost:3000');
});
```

#### playwright-bdd Approach
```typescript
import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';

const { Given, When, Then } = createBdd();

Given('I am on the contact form page', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Playwright BDD Demo/);
});
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install @playwright/test playwright-bdd --save-dev
```

### 2. Configure Playwright

Create `playwright.config.ts`:
```typescript
import { defineConfig } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

const testDir = defineBddConfig({
  paths: ['features/**/*.feature'],
  require: ['step-definitions/**/*.ts'],
  importTestFrom: 'fixtures/fixtures.ts'
});

export default defineConfig({
  testDir,
  // ... other configuration
});
```

### 3. Create Fixtures

Create `fixtures/fixtures.ts`:
```typescript
import { test as base } from '@playwright/test';

export const test = base.extend({
  // Add custom fixtures if needed
});

export { expect } from '@playwright/test';
```

### 4. Write Step Definitions

Create step definitions using the createBdd pattern:
```typescript
import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';

const { Given, When, Then } = createBdd();

Given('I am on the page', async ({ page }) => {
  await page.goto('/');
});
```

### 5. Run Tests

```bash
npx playwright test
```

## Benefits in Practice

### 1. No Browser Management
- No need to manually launch/close browsers
- Playwright handles all browser lifecycle
- Better resource cleanup

### 2. Built-in Parallelization
- Tests run in parallel by default
- Better CI/CD performance
- Configurable worker count

### 3. Rich Debugging
- Trace viewer for failed tests
- Screenshots and videos
- Step-by-step debugging

### 4. Better Error Messages
- Clear assertion failures
- Visual diff for UI changes
- Detailed test reports

## Migration from cucumber.js

1. **Install playwright-bdd**: Replace `@cucumber/cucumber` with `playwright-bdd`
2. **Update configuration**: Move from `cucumber.js` to `playwright.config.ts`
3. **Refactor step definitions**: Use Playwright fixtures instead of manual browser management
4. **Update imports**: Use `createBdd()` pattern for step definitions
5. **Add TypeScript**: Optionally migrate to TypeScript for better type safety

## Best Practices

1. **Use Fixtures**: Leverage Playwright's fixture system for test setup
2. **Page Object Model**: Organize page interactions in separate modules
3. **Data Management**: Use scenario outlines for data-driven tests
4. **Assertions**: Use Playwright's expect for better error messages
5. **Debugging**: Use trace viewer and headed mode for troubleshooting

## Common Issues and Solutions

### Issue: Module not found errors
**Solution**: Ensure TypeScript configuration includes all necessary types

### Issue: Step definitions not found
**Solution**: Check the `require` path in `defineBddConfig`

### Issue: Tests not running in parallel
**Solution**: Verify Playwright configuration and worker settings

This setup provides a more modern, performant, and maintainable approach to BDD testing with Playwright.
