import { Page, Locator, expect } from '@playwright/test';
import { config } from '../config/test.config.js';

/**
 * Abstract base class for all Page Objects
 *
 * Provides common functionality shared across all pages:
 * - Page instance access
 * - Navigation helpers
 * - Common wait utilities
 * - Logging capabilities
 */
export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL path
   * @param path - URL path relative to base URL
   */
  async navigate(path: string = '/'): Promise<void> {
    await this.page.goto(path, {
      waitUntil: 'networkidle',
      timeout: config.timeouts.navigation,
    });
  }

  /**
   * Wait for an element to be visible
   * @param locator - Playwright locator
   * @param timeout - Optional timeout override
   */
  async waitForVisible(locator: Locator, timeout?: number): Promise<void> {
    await expect(locator).toBeVisible({
      timeout: timeout ?? config.timeouts.assertion,
    });
  }

  /**
   * Wait for page to be fully loaded
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get current page URL
   */
  getCurrentUrl(): string {
    return this.page.url();
  }

  /**
   * Get page title
   */
  async getTitle(): Promise<string> {
    return this.page.title();
  }

  /**
   * Take a screenshot for debugging
   * @param name - Screenshot name
   */
  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({
      path: `test-results/screenshots/${name}.png`,
      fullPage: true,
    });
  }

  /**
   * Scroll element into view
   * @param locator - Element to scroll to
   */
  async scrollIntoView(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
  }
}
