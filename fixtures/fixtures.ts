import { test as base } from '@playwright/test';

// Extend basic test by adding any custom fixtures here
export const test = base.extend({
  // Add custom fixtures if needed
});

export { expect } from '@playwright/test';
