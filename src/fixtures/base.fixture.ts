import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page.js';
import { ProjectPage } from '../pages/project.page.js';
import { createLogger, Logger } from '../utils/logger.js';

/**
 * Custom Test Fixtures
 *
 * Extends Playwright's base test with:
 * - Page Object instances
 * - Logger instance
 * - Pre-authenticated state
 */

/**
 * Fixture types declaration
 */
export interface TestFixtures {
  /** Login page object instance */
  loginPage: LoginPage;

  /** Project page object instance */
  projectPage: ProjectPage;

  /** Logger instance for test logging */
  logger: Logger;
}

/**
 * Extended test with custom fixtures
 *
 * All fixtures use the authenticated storage state
 * configured in playwright.config.ts
 */
export const test = base.extend<TestFixtures>({
  /**
   * Login page fixture
   * Provides a LoginPage instance initialized with the current page
   */
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  /**
   * Project page fixture
   * Provides a ProjectPage instance initialized with the current page
   */
  projectPage: async ({ page }, use) => {
    const projectPage = new ProjectPage(page);
    await use(projectPage);
  },

  /**
   * Logger fixture
   * Provides a Logger instance scoped to the test
   */
  logger: async ({ }, use, testInfo) => {
    const logger = createLogger(testInfo.title);
    await use(logger);
  },
});

/**
 * Re-export expect for convenience
 */
export { expect };

/**
 * Type for test function with fixtures
 */
export type TestFunction = Parameters<typeof test>[1];
