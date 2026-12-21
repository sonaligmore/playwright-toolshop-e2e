# Playwright Toolshop E2E

![Playwright Tests](https://github.com/sonaligmore/playwright-toolshop-e2e/actions/workflows/playwright.yml/badge.svg)

End-to-end tests for the Practice Software Testing "Toolshop" demo application,
written with Playwright and TypeScript.

This project was scaffolded with `playwright-copilot-qa-kit`.

## Stack

- Playwright Test and TypeScript
- Page Object Model with fixtures
- GitHub Actions
- Allure dependencies and report scripts
- GitHub Copilot in VS Code

## What this project demonstrates

- Page objects created through fixtures; specs do not define raw locators.
- Unique test data for independent, parallelizable tests.
- A rule checker, run by `npm run lint`, that rejects fixed sleeps, `.skip`,
  `.fixme`, `.only`, `any`, raw locators in specs, and silently swallowed errors.

## Test scope and current status

The registration tests map to user story US-101.

Active scenarios:

- **REG-02**: required-field validation (`@smoke`)
- **REG-03**: rejects a password without a special symbol
- **REG-04**: rejects a password reported in a data leak
- **REG-05**: rejects an already-registered email

All active tests are in the `@regression` group, and REG-02 is also tagged
`@smoke`. The rule checker recognizes `@smoke`, `@regression`, and `@api`;
currently, no active test uses `@api`.

### REG-01: valid registration (currently inactive)

- **Local status:** All registration scenarios passed locally before REG-01
  was commented out.
- **CI status:** REG-01 is currently block-commented, so Playwright does not
  collect it locally or in CI. The CI failure video shows Cloudflare's
  "Performing security verification" challenge during the valid registration
  flow, preventing it from completing in the CI browser. CI currently has no
  positive registration test. To exclude REG-01 only from CI, restore the test
  and configure CI selection separately.
- **Negative-test detail:** REG-02 and REG-03 cover invalid form input.
  REG-04 sends a registration request and expects a 422 rejection. REG-05
  creates a user during API setup, then submits a duplicate registration and
  expects a 409 rejection.
- **Next step:** Run a local copy of the Toolshop with Docker in CI, where the
  public site's bot protection does not apply, then restore REG-01 to the CI
  suite. This repository does not currently include a Docker setup.

## Getting started

### Prerequisites

- Node.js LTS
- Git
- An accessible instance of the application under test

```bash
git clone https://github.com/sonaligmore/playwright-toolshop-e2e.git
cd playwright-toolshop-e2e
npm ci
npx playwright install chromium
cp .env.example .env
```

Edit `.env` and set `BASE_URL` to the application's absolute URL. The template
defaults to `http://localhost:3000`; the application must be running there, or
set the URL of an accessible test instance. Never commit `.env`.

## Running tests

```bash
npm test
npm run test:smoke
npm run test:headed
npm run test:ui
npx playwright test tests/registration/registration.spec.ts --repeat-each=3
```

The last command repeats the active registration tests three times to check for
flakiness.

## Reports and quality checks

```bash
npm run report              # Open the Playwright HTML report
npm run report:allure       # Generate an Allure report from allure-results/
npm run report:allure:open  # Open the Allure report
npm run typecheck           # TypeScript typecheck
npm run lint                # ESLint and project rule checker
```

The Playwright configuration currently enables HTML and list reporters
locally, and HTML, GitHub, and JUnit reporters in CI. Allure packages and
scripts are present, but the Allure reporter is not currently enabled in the
Playwright configuration. The CI workflow does not currently upload an Allure
report.

## Continuous integration

The workflow in `.github/workflows/playwright.yml`:

- Runs `@smoke` tests on pull requests.
- Runs the full suite on pushes to `main` and manual workflow runs.
- Installs dependencies and Playwright browsers, then runs headless tests.
- Uploads the Playwright report and test results for 14 days.

There is currently no nightly schedule configured. In GitHub repository
settings, add an Actions **variable** named `BASE_URL` with the absolute URL of
the accessible test application. The workflow does not currently use
`TEST_USER_EMAIL` or `TEST_USER_PASSWORD`.

## Project structure

```text
tests/         Test specs grouped by feature
pages/         Page objects and locators
fixtures/      Fixtures that create page objects
test-data/     Test data builders
utils/         Shared helpers
scripts/       Rule checker
.github/       Workflow, Copilot instructions, agents, prompts, and skills
```

## Copilot support

The kit provides Copilot instructions and QA agents, plus prompts for
`/add-tests`, `/heal-tests`, and `/audit-framework`.
