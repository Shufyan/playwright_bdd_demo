Feature: Contact Form Submission
  As a user visiting the Playwright BDD Demo website
  I want to fill out and submit the contact form
  So that I can send my information and receive confirmation

  Background:
    Given I am on the contact form page

  Scenario: Successfully submit a valid contact form
    When I fill in the name field with "John Doe"
    And I fill in the email field with "john.doe@example.com"
    And I select "United States" from the country dropdown
    And I fill in the message field with "I am interested in learning more about Playwright BDD testing framework"
    And I check the newsletter subscription checkbox
    And I click the submit button
    Then I should see a success message "Form submitted successfully!"
    And the form should be reset

  Scenario: Submit form with missing required fields
    When I fill in the email field with "john.doe@example.com"
    And I click the submit button
    Then I should see an error message "Name and email are required fields"

  Scenario: Submit form with invalid email format
    When I fill in the name field with "John Doe"
    And I fill in the email field with "invalid-email"
    And I click the submit button
    Then the form should show HTML5 validation error for email field

  Scenario: Reset form clears all fields
    When I fill in the name field with "John Doe"
    And I fill in the email field with "john.doe@example.com"
    And I select "Canada" from the country dropdown
    And I fill in the message field with "Test message"
    And I check the newsletter subscription checkbox
    And I click the reset button
    Then all form fields should be empty
    And the newsletter checkbox should be unchecked

  Scenario: Form validation for required fields
    When I click the submit button without filling any fields
    Then the name field should show a validation message
    And the email field should show a validation message

  Scenario Outline: Submit form with different countries
    When I fill in the name field with "Test User"
    And I fill in the email field with "test@example.com"
    And I select "<country>" from the country dropdown
    And I click the submit button
    Then I should see a success message "Form submitted successfully!"

    Examples:
      | country        |
      | United Kingdom |
      | Canada         |
      | Australia      |
      | Germany        |
