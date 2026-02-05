import { chromium, FullConfig } from '@playwright/test';
import { config, AUTH_STATE_PATH } from './src/config/test.config.js';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Global Setup for Playwright Tests
 *
 * This function runs once before all tests to:
 * 1. Authenticate with the application
 * 2. Save the browser storage state for reuse
 *
 * Benefits:
 * - Tests run faster (no login overhead per test)
 * - Reduces flakiness from repeated logins
 * - Enterprise-standard authentication pattern
 */
async function globalSetup(playwrightConfig: FullConfig): Promise<void> {
  console.log('[Global Setup] Starting authentication...');

  // Ensure .auth directory exists
  const authDir = path.dirname(AUTH_STATE_PATH);
  if (!fs.existsSync(authDir)) {
    fs.mkdirSync(authDir, { recursive: true });
    console.log(`[Global Setup] Created auth directory: ${authDir}`);
  }

  // Launch browser for authentication
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    // Navigate to login page
    console.log(`[Global Setup] Navigating to ${config.baseUrl}...`);
    await page.goto(config.baseUrl, { waitUntil: 'networkidle' });

    // Perform login
    console.log('[Global Setup] Performing login...');
    await page.locator('input[id="username"]').fill(config.credentials.username);
    await page.locator('input[id="password"]').fill(config.credentials.password);
    await page.locator('button[type="submit"]').click();

    // Wait for successful login (navigation away from login page)
    await page.waitForURL((url) => !url.pathname.includes('login'), {
      timeout: config.timeouts.navigation,
    });

    // Wait for page to fully load
    await page.waitForLoadState('networkidle');

    console.log('[Global Setup] Login successful!');

    // Save storage state
    await context.storageState({ path: AUTH_STATE_PATH });
    console.log(`[Global Setup] Storage state saved to: ${AUTH_STATE_PATH}`);

  } catch (error) {
    console.error('[Global Setup] Authentication failed:', error);
    throw error;
  } finally {
    await browser.close();
  }

  console.log('[Global Setup] Complete!');
}

export default globalSetup;
