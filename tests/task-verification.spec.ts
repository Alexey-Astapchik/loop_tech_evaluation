import { test, expect } from '../src/fixtures/base.fixture.js';
import { loadTestCases, formatTestName, formatTags } from '../src/utils/test-helpers.js';
import type { TestCase } from '../src/types/test-data.types.js';


// Load test cases from JSON data file
const testCases: TestCase[] = loadTestCases();

test.describe('Task Verification Suite', () => {
  test.describe.configure({ mode: 'parallel' });

  for (const testCase of testCases) {
    test(
      formatTestName(testCase),
      {
        tag: [`@${testCase.project.replace(/\s+/g, '-')}`, `@${testCase.expectedColumn.replace(/\s+/g, '-')}`],
      },
      async ({ page, projectPage, logger }) => {
        // Log test start
        logger.testStart(formatTestName(testCase));
        logger.info(`Description: ${testCase.description}`);
        logger.info(`Expected Column: ${testCase.expectedColumn}`);
        logger.info(`Expected Tags: ${formatTags(testCase.expectedTags)}`);

        // Step 1: Navigate to the application (already authenticated via storage state)
        logger.step(1, 'Navigate to application');
        await page.goto('/');
        await page.waitForLoadState('networkidle');

        // Step 2: Navigate to the target project
        logger.step(2, `Navigate to project: ${testCase.project}`);
        await projectPage.navigateToProject(testCase.project);

        // Step 3: Verify task is in the expected column
        logger.step(3, `Verify "${testCase.taskName}" is in "${testCase.expectedColumn}" column`);
        await projectPage.verifyTaskInColumn(testCase.taskName, testCase.expectedColumn);

        // Step 4: Verify task has all expected tags
        logger.step(4, `Verify task has tags: ${formatTags(testCase.expectedTags)}`);
        await projectPage.verifyTaskTags(testCase.taskName, testCase.expectedTags);

        // Log test completion
        logger.testEnd(formatTestName(testCase), true);
      }
    );
  }
});

/**
 * Smoke test to verify basic page functionality
 * Runs before main test suite to catch fundamental issues early
 */
test.describe('Smoke Tests', () => {
  test('should load application after authentication', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Verify we're on the main application (not login page)
    const loginForm = page.locator('input[id="username"]');
    await expect(loginForm).not.toBeVisible();
  });

  test('should display project tabs', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Verify project tabs are visible in the sidebar (h2.font-medium)
    await expect(page.locator('h2.font-medium', { hasText: 'Web Application' })).toBeVisible();
    await expect(page.locator('h2.font-medium', { hasText: 'Mobile Application' })).toBeVisible();
  });

  test('should display board columns', async ({ page, projectPage }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Navigate to Web Application
    await projectPage.navigateToProject('Web Application');

    // Verify columns are visible
    await expect(page.locator('h2:has-text("To Do")')).toBeVisible();
    await expect(page.locator('h2:has-text("In Progress")')).toBeVisible();
    await expect(page.locator('h2:has-text("Done")')).toBeVisible();
  });
});
