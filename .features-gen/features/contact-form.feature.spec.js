/** Generated from: features/contact-form.feature */
import { test } from "playwright-bdd";

test.describe("Contact Form Submission", () => {

  test.beforeEach(async ({ Given, page }) => {
    await Given("I am on the contact form page", null, { page });
  });

  test("Successfully submit a valid contact form", async ({ When, page, And, Then }) => {
    await When("I fill in the name field with \"John Doe\"", null, { page });
    await And("I fill in the email field with \"john.doe@example.com\"", null, { page });
    await And("I select \"United States\" from the country dropdown", null, { page });
    await And("I fill in the message field with \"I am interested in learning more about Playwright BDD testing framework\"", null, { page });
    await And("I check the newsletter subscription checkbox", null, { page });
    await And("I click the submit button", null, { page });
    await Then("I should see a success message \"Form submitted successfully!\"", null, { page });
    await And("the form should be reset", null, { page });
  });

  test("Submit form with missing required fields", async ({ When, page, And, Then }) => {
    await When("I fill in the email field with \"john.doe@example.com\"", null, { page });
    await And("I click the submit button", null, { page });
    await Then("I should see an error message \"Name and email are required fields\"", null, { page });
  });

  test("Submit form with invalid email format", async ({ When, page, And, Then }) => {
    await When("I fill in the name field with \"John Doe\"", null, { page });
    await And("I fill in the email field with \"invalid-email\"", null, { page });
    await And("I click the submit button", null, { page });
    await Then("the form should show HTML5 validation error for email field", null, { page });
  });

  test("Reset form clears all fields", async ({ When, page, And, Then }) => {
    await When("I fill in the name field with \"John Doe\"", null, { page });
    await And("I fill in the email field with \"john.doe@example.com\"", null, { page });
    await And("I select \"Canada\" from the country dropdown", null, { page });
    await And("I fill in the message field with \"Test message\"", null, { page });
    await And("I check the newsletter subscription checkbox", null, { page });
    await And("I click the reset button", null, { page });
    await Then("all form fields should be empty", null, { page });
    await And("the newsletter checkbox should be unchecked", null, { page });
  });

  test("Form validation for required fields", async ({ When, page, Then, And }) => {
    await When("I click the submit button without filling any fields", null, { page });
    await Then("the name field should show a validation message", null, { page });
    await And("the email field should show a validation message", null, { page });
  });

  test.describe("Submit form with different countries", () => {

    test("Example #1", async ({ When, page, And, Then }) => {
      await When("I fill in the name field with \"Test User\"", null, { page });
      await And("I fill in the email field with \"test@example.com\"", null, { page });
      await And("I select \"United Kingdom\" from the country dropdown", null, { page });
      await And("I click the submit button", null, { page });
      await Then("I should see a success message \"Form submitted successfully!\"", null, { page });
    });

    test("Example #2", async ({ When, page, And, Then }) => {
      await When("I fill in the name field with \"Test User\"", null, { page });
      await And("I fill in the email field with \"test@example.com\"", null, { page });
      await And("I select \"Canada\" from the country dropdown", null, { page });
      await And("I click the submit button", null, { page });
      await Then("I should see a success message \"Form submitted successfully!\"", null, { page });
    });

    test("Example #3", async ({ When, page, And, Then }) => {
      await When("I fill in the name field with \"Test User\"", null, { page });
      await And("I fill in the email field with \"test@example.com\"", null, { page });
      await And("I select \"Australia\" from the country dropdown", null, { page });
      await And("I click the submit button", null, { page });
      await Then("I should see a success message \"Form submitted successfully!\"", null, { page });
    });

    test("Example #4", async ({ When, page, And, Then }) => {
      await When("I fill in the name field with \"Test User\"", null, { page });
      await And("I fill in the email field with \"test@example.com\"", null, { page });
      await And("I select \"Germany\" from the country dropdown", null, { page });
      await And("I click the submit button", null, { page });
      await Then("I should see a success message \"Form submitted successfully!\"", null, { page });
    });

  });

});

// == technical section ==

test.use({
  $test: ({}, use) => use(test),
  $uri: ({}, use) => use("features/contact-form.feature"),
  $bddFileMeta: ({}, use) => use(bddFileMeta),
});

const bddFileMeta = {
  "Successfully submit a valid contact form": {"pickleLocation":"9:3"},
  "Submit form with missing required fields": {"pickleLocation":"19:3"},
  "Submit form with invalid email format": {"pickleLocation":"24:3"},
  "Reset form clears all fields": {"pickleLocation":"30:3"},
  "Form validation for required fields": {"pickleLocation":"40:3"},
  "Submit form with different countries|Example #1": {"pickleLocation":"54:7"},
  "Submit form with different countries|Example #2": {"pickleLocation":"55:7"},
  "Submit form with different countries|Example #3": {"pickleLocation":"56:7"},
  "Submit form with different countries|Example #4": {"pickleLocation":"57:7"},
};