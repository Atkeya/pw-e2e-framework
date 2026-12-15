# Playwright E2E Automation Framework

A TypeScript-based end-to-end test automation framework built with Playwright Test.

## 1. Project Objective

Build a maintainable and scalable automation framework to validate critical e-commerce user journeys using the [Practice Software Testing](https://practicesoftwaretesting.com/) application.

The project demonstrates practical skills in UI automation, framework architecture, test design, and quality engineering.

## 2. Technology Stack

- **Language:** TypeScript
- **Automation:** Playwright Test
- **Runtime:** Node.js
- **Test Application:** Practice Software Testing
- **CI/CD:** GitHub Actions
- **Version Control:** Git and GitHub

## 3. Test Coverage

Planned test scenarios include:

- Homepage validation
- Product search
- Product filtering and sorting
- Product details validation
- Shopping cart operations
- Checkout workflows
- User authentication
- Positive and negative scenarios

## 4. Framework Architecture

The framework follows the Page Object Model (POM) and a modular design.

Key components:

- **Pages:** Page-specific locators and actions.
- **Components:** Reusable UI components.
- **Fixtures:** Shared test setup and dependencies.
- **Test Data:** Centralized test data.
- **Utils:** Reusable helper functions.
- **Config:** Environment and framework configuration.
- **Tests:** Organized UI, API, and end-to-end test suites.

## 5. Framework Capabilities

Planned capabilities:

- Reusable Page Object Model
- Custom Playwright fixtures
- Parallel test execution
- Cross-browser testing
- API-assisted test data management
- Environment-based configuration
- Screenshots and videos on failure
- Playwright trace collection
- HTML test reporting
- GitHub Actions integration

## 6. Project Structure

```text
pw-e2e-framework/
├── .github/
│   └── workflows/
├── components/
├── config/
├── fixtures/
├── pages/
├── test-data/
├── tests/
│   ├── api/
│   ├── e2e/
│   └── ui/
├── utils/
├── .gitignore
├── playwright.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## 7. Installation

Clone the repository:

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd pw-e2e-framework
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## 8. Test Execution

Run all tests:

```bash
npm test
```

Run tests in headed mode:

```bash
npm run test:headed
```

Open Playwright UI mode:

```bash
npm run test:ui
```

View the HTML report:

```bash
npm run report
```

## 9. Reporting and Debugging

The framework is configured to support:

- Playwright HTML reports
- Screenshots on test failure
- Video recording on failure
- Trace collection for debugging

## 10. CI/CD

GitHub Actions integration will execute automated tests as part of the CI/CD workflow.

Planned pipeline capabilities:

- Dependency installation
- TypeScript validation
- Automated test execution
- Cross-browser execution
- Test result reporting
- Artifact collection

## 11. Project Status

**Status:** IN_PROGRESS.

Test coverage, architecture, CI/CD workflows, and execution evidence will be updated as implementation progresses.
