# Playwright BDD Demo

A simple Express.js web application with Playwright BDD testing using playwright-bdd framework.

## Features

- Express.js web server with contact form
- Beautiful responsive UI
- E2E testing with Playwright BDD
- Gherkin feature files for test scenarios
- TypeScript support

## Project Structure

```
Playwright_Bdd_Demo/
├── app/
│   ├── server.js                 # Express server
│   └── public/
│       └── index.html           # Contact form page
├── features/
│   └── contact-form.feature     # BDD feature file
├── step-definitions/
│   └── contact-form.steps.ts    # Step definitions
├── fixtures/
│   └── fixtures.ts              # Playwright fixtures
├── playwright.config.ts         # Playwright configuration
└── package.json
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm

### Installation

1. Clone or navigate to the project directory:
   ```bash
   cd Playwright_Bdd_Demo
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

### Running the Application

Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:3000`

### Running Tests

Run all BDD tests:
```bash
npm test
```

Run tests in headed mode (visible browser):
```bash
npm run test:headed
```

Run tests with UI mode:
```bash
npm run test:ui
```

## Testing Features

The contact form includes the following test scenarios:

- ✅ Successfully submit a valid contact form
- ✅ Submit form with missing required fields
- ✅ Submit form with invalid email format
- ✅ Reset form clears all fields
- ✅ Form validation for required fields
- ✅ Submit form with different countries (scenario outline)

## Key Differences from Cucumber.js

This project uses `playwright-bdd` instead of `@cucumber/cucumber`:

### Benefits of playwright-bdd:
- **Better Integration**: Native Playwright Test integration
- **TypeScript Support**: Full TypeScript support out of the box
- **Fixture Support**: Use Playwright's powerful fixture system
- **Reporter Integration**: Works with all Playwright reporters
- **Performance**: Better performance with Playwright's test runner
- **Parallel Execution**: Built-in parallel test execution

### Configuration:
- Uses `defineBddConfig()` in `playwright.config.ts`
- Step definitions use Playwright Test's `Given`, `When`, `Then` from `@playwright/test`
- Fixtures defined in TypeScript for better type safety

## Technologies Used

- **Backend**: Express.js, Node.js
- **Frontend**: HTML5, CSS3, JavaScript
- **Testing**: Playwright, playwright-bdd
- **Languages**: JavaScript (backend), TypeScript (tests)

## Contributing

1. Make changes to the code
2. Write or update BDD scenarios in `features/`
3. Implement step definitions in `step-definitions/`
4. Run tests to ensure everything works
5. Submit your changes
