# Loop Tech Evaluation - Playwright Test Suite

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running Tests](#running-tests)
- [Test Cases](#test-cases)
- [Project Structure](#project-structure)
- [Adding New Test Cases](#adding-new-test-cases)
- [Configuration](#configuration)

### Key Features

- **Data-Driven Testing**: Test cases defined in JSON for easy maintenance
- **Page Object Model**: Clean separation of test logic and page interactions
- **Parallel Execution**: Tests run concurrently for faster feedback
- **Storage State Authentication**: Login once, reuse across all tests
- **Selective Execution**: Filter tests by project, column, or test case ID
- **Full Reporting**: HTML reports, screenshots on failure, traces for debugging

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Test Specification                       │
│              (tests/task-verification.spec.ts)              │
├─────────────────────────────────────────────────────────────┤
│                     Custom Fixtures                          │
│               (src/fixtures/base.fixture.ts)                │
├─────────────────────────────────────────────────────────────┤
│                    Page Object Models                        │
│         LoginPage │ ProjectPage │ BasePage                  │
├─────────────────────────────────────────────────────────────┤
│                    Test Data (JSON)                          │
│               (src/data/test-cases.json)                    │
├─────────────────────────────────────────────────────────────┤
│                  Playwright Framework                        │
└─────────────────────────────────────────────────────────────┘
```

## Prerequisites

- Node.js 18.0.0 or higher
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd loop_tech_evaluation
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install chromium
   ```

## Running Tests

### Run All Tests
```bash
npm test
```

### Run Tests in Headed Mode (Visible Browser)
```bash
npm run test:headed
```

### Run Tests with UI Mode (Interactive)
```bash
npm run test:ui
```

### Run Tests in Debug Mode
```bash
npm run test:debug
```

### Run Specific Test Cases

```bash
# By test case ID
npx playwright test --grep "TC001"
npx playwright test --grep "TC002"

# By project
npx playwright test --grep "Web Application"
npx playwright test --grep "Mobile Application"

# By column
npx playwright test --grep "To Do"
npx playwright test --grep "In Progress"
npx playwright test --grep "Done"

# By task name
npx playwright test --grep "user authentication"
npx playwright test --grep "Offline mode"
```

### View Test Report
```bash
npm run test:report
```

## Test Cases

| ID    | Project            | Task                          | Column       | Tags                      |
|-------|--------------------|------------------------------ |--------------|---------------------------|
| TC001 | Web Application    | Implement user authentication | To Do        | Feature, High Priority    |
| TC002 | Web Application    | Fix navigation bug            | To Do        | Bug                       |
| TC003 | Web Application    | Design system updates         | In Progress  | Design                    |
| TC004 | Mobile Application | Push notification system      | To Do        | Feature                   |
| TC005 | Mobile Application | Offline mode                  | In Progress  | Feature, High Priority    |
| TC006 | Mobile Application | App icon design               | Done         | Design                    |

## Project Structure

```
loop_tech_evaluation/
├── package.json                 # Project configuration
├── playwright.config.ts         # Playwright configuration
├── tsconfig.json                # TypeScript configuration
├── global-setup.ts              # Authentication setup
├── README.md                    # Documentation
│
├── src/
│   ├── config/
│   │   └── test.config.ts       # App configuration & selectors
│   │
│   ├── data/
│   │   └── test-cases.json      # Test case definitions
│   │
│   ├── fixtures/
│   │   └── base.fixture.ts      # Custom Playwright fixtures
│   │
│   ├── pages/
│   │   ├── base.page.ts         # Abstract base page
│   │   ├── login.page.ts        # Login page object
│   │   └── project.page.ts      # Project board page object
│   │
│   ├── types/
│   │   └── test-data.types.ts   # TypeScript interfaces
│   │
│   └── utils/
│       ├── logger.ts            # Logging utility
│       └── test-helpers.ts      # Helper functions
│
└── tests/
    └── task-verification.spec.ts  # Main test specification
```

## Adding New Test Cases

To add a new test case, simply edit `src/data/test-cases.json`:

```json
{
  "id": "TC007",
  "description": "Verify new task is in correct location",
  "project": "Web Application",
  "taskName": "New Task Name",
  "expectedColumn": "To Do",
  "expectedTags": ["Feature"]
}
```

No code changes required - tests are generated dynamically from the JSON file.

## Configuration

### Environment Variables

| Variable       | Description              | Default                                        |
|----------------|--------------------------|------------------------------------------------|
| BASE_URL       | Application URL          | https://animated-gingersnap-8cf7f2.netlify.app |
| TEST_USERNAME  | Login username           | admin                                          |
| TEST_PASSWORD  | Login password           | password123                                    |
| CI             | CI environment flag      | -                                              |

### Playwright Configuration

Key settings in `playwright.config.ts`:

- **fullyParallel**: `true` - Tests run in parallel
- **retries**: 1 in CI, 0 locally
- **workers**: 2 in CI, auto locally
- **trace**: Captured on first retry
- **screenshot**: Captured on failure

## Design Decisions

### Why Data-Driven Testing?
- **Scalability**: Add new test cases without code changes
- **Maintainability**: Test data separate from test logic
- **Readability**: Clear, declarative test definitions

### Why Page Object Model?
- **Encapsulation**: Page interactions in one place
- **Reusability**: Share page logic across tests
- **Maintenance**: UI changes require updates in one location

### Why Storage State Authentication?
- **Performance**: Login once instead of per-test
- **Reliability**: Reduces flakiness from repeated logins
- **Industry Standard**: Enterprise testing best practice

## Troubleshooting

### Tests fail with "timeout waiting for selector"
- Check if the application is accessible
- Verify selectors in `src/config/test.config.ts` match the current UI

### Authentication fails in global setup
- Verify credentials in `src/config/test.config.ts`
- Check if the application login page structure has changed

### Tests run slowly
- Ensure `fullyParallel: true` in playwright.config.ts
- Increase workers for more parallel execution

## License

ISC
