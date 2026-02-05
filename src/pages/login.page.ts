import { Page, expect } from '@playwright/test';
import { BasePage } from './base.page.js';
import { Selectors, config } from '../config/test.config.js';

/**
 * Login Page Object
 *
 * Encapsulates all interactions with the login page:
 * - Form input
 * - Submission
 * - Validation
 */
export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to the login page
   */
  async goto(): Promise<void> {
    await this.navigate('/');
    await this.waitForLoginForm();
  }

  /**
   * Wait for login form to be ready
   */
  private async waitForLoginForm(): Promise<void> {
    await expect(this.usernameInput).toBeVisible({
      timeout: config.timeouts.assertion,
    });
  }

  /**
   * Username input field locator
   */
  private get usernameInput() {
    return this.page.locator(Selectors.login.usernameInput);
  }

  /**
   * Password input field locator
   */
  private get passwordInput() {
    return this.page.locator(Selectors.login.passwordInput);
  }

  /**
   * Submit button locator
   */
  private get submitButton() {
    return this.page.locator(Selectors.login.submitButton);
  }

  /**
   * Enter username into the input field
   * @param username - Username to enter
   */
  async enterUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
  }

  /**
   * Enter password into the input field
   * @param password - Password to enter
   */
  async enterPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  /**
   * Click the submit button
   */
  async clickSubmit(): Promise<void> {
    await this.submitButton.click();
  }

  /**
   * Perform complete login flow
   * @param username - Username (defaults to config value)
   * @param password - Password (defaults to config value)
   */
  async login(
    username: string = config.credentials.username,
    password: string = config.credentials.password
  ): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickSubmit();
    await this.waitForLoginSuccess();
  }

  /**
   * Wait for successful login (URL change or dashboard visibility)
   */
  private async waitForLoginSuccess(): Promise<void> {
    // Wait for navigation away from login page
    await this.page.waitForURL((url) => !url.pathname.includes('login'), {
      timeout: config.timeouts.navigation,
    });
    await this.waitForPageLoad();
  }

  /**
   * Check if currently on login page
   */
  async isOnLoginPage(): Promise<boolean> {
    return this.usernameInput.isVisible();
  }

  /**
   * Check if login was successful
   */
  async isLoggedIn(): Promise<boolean> {
    const onLoginPage = await this.isOnLoginPage();
    return !onLoginPage;
  }
}
