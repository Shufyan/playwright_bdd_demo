import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';

const { Given, When, Then } = createBdd();

Given('I am on the contact form page', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState();
});

When('I fill in the name field with {string}', async ({ page }, name: string) => {
  await page.fill('[data-testid="name-input"]', name);
});

When('I fill in the email field with {string}', async ({ page }, email: string) => {
  await page.fill('[data-testid="email-input"]', email);
});

When('I select {string} from the country dropdown', async ({ page }, country: string) => {
  await page.selectOption('[data-testid="country-select"]', { label: country });
});

When('I fill in the message field with {string}', async ({ page }, message: string) => {
  await page.fill('[data-testid="message-textarea"]', message);
});

When('I check the newsletter subscription checkbox', async ({ page }) => {
  await page.check('[data-testid="newsletter-checkbox"]');
});

When('I click the submit button', async ({ page }) => {
  // Check if this is a scenario that needs to bypass HTML5 validation
  // by checking if any required fields are empty
  const nameValue = await page.locator('[data-testid="name-input"]').inputValue();
  const emailValue = await page.locator('[data-testid="email-input"]').inputValue();
  
  if (!nameValue || !emailValue) {
    // Bypass HTML5 validation for missing required fields test
    await page.evaluate(() => {
      const form = document.getElementById('contactForm') as HTMLFormElement;
      if (form) {
        form.noValidate = true;
      }
    });
  }
  
  await page.click('[data-testid="submit-button"]');
  // Wait for the response to be processed
  await page.waitForTimeout(1000);
});

When('I click the reset button', async ({ page }) => {
  await page.click('[data-testid="reset-button"]');
});

When('I click the submit button without filling any fields', async ({ page }) => {
  await page.click('[data-testid="submit-button"]');
});

Then('I should see a success message {string}', async ({ page }, expectedMessage: string) => {
  const messageElement = page.locator('[data-testid="response-message"]');
  await expect(messageElement).toBeVisible();
  await expect(messageElement).toHaveText(expectedMessage);
  await expect(messageElement).toHaveClass(/success/);
});

Then('I should see an error message {string}', async ({ page }, expectedMessage: string) => {
  const messageElement = page.locator('[data-testid="response-message"]');
  await expect(messageElement).toBeVisible();
  await expect(messageElement).toHaveText(expectedMessage);
  await expect(messageElement).toHaveClass(/error/);
});

Then('the form should be reset', async ({ page }) => {
  await expect(page.locator('[data-testid="name-input"]')).toHaveValue('');
  await expect(page.locator('[data-testid="email-input"]')).toHaveValue('');
  await expect(page.locator('[data-testid="country-select"]')).toHaveValue('');
  await expect(page.locator('[data-testid="message-textarea"]')).toHaveValue('');
  await expect(page.locator('[data-testid="newsletter-checkbox"]')).not.toBeChecked();
});

Then('the form should show HTML5 validation error for email field', async ({ page }) => {
  // Check for HTML5 validation by attempting to submit and checking validity
  const emailInput = page.locator('[data-testid="email-input"]');
  const isValid = await emailInput.evaluate((input: HTMLInputElement) => input.checkValidity());
  expect(isValid).toBe(false);
});

Then('all form fields should be empty', async ({ page }) => {
  await expect(page.locator('[data-testid="name-input"]')).toHaveValue('');
  await expect(page.locator('[data-testid="email-input"]')).toHaveValue('');
  await expect(page.locator('[data-testid="country-select"]')).toHaveValue('');
  await expect(page.locator('[data-testid="message-textarea"]')).toHaveValue('');
});

Then('the newsletter checkbox should be unchecked', async ({ page }) => {
  await expect(page.locator('[data-testid="newsletter-checkbox"]')).not.toBeChecked();
});

Then('the name field should show a validation message', async ({ page }) => {
  const nameInput = page.locator('[data-testid="name-input"]');
  const validationMessage = await nameInput.evaluate((input: HTMLInputElement) => input.validationMessage);
  expect(validationMessage).not.toBe('');
});

Then('the email field should show a validation message', async ({ page }) => {
  const emailInput = page.locator('[data-testid="email-input"]');
  const validationMessage = await emailInput.evaluate((input: HTMLInputElement) => input.validationMessage);
  expect(validationMessage).not.toBe('');
});
