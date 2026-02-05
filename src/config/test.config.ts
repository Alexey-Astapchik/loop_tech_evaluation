import type { AppConfig } from '../types/test-data.types.js';

/**
 * Application configuration for tests
 *
 * Centralizes all configuration values for easy maintenance
 * and environment-specific overrides.
 */
export const config: AppConfig = {
  baseUrl: process.env.BASE_URL || 'https://animated-gingersnap-8cf7f2.netlify.app',

  credentials: {
    username: process.env.TEST_USERNAME || 'admin',
    password: process.env.TEST_PASSWORD || 'password123',
  },

  timeouts: {
    navigation: 30000,
    action: 15000,
    assertion: 10000,
  },
};

/**
 * Path to authentication storage state file
 */
export const AUTH_STATE_PATH = '.auth/user.json';

/**
 * Selectors used across the application
 * Centralized for easy maintenance when UI changes
 */
export const Selectors = {
  // Login page
  login: {
    usernameInput: 'input[id="username"]',
    passwordInput: 'input[id="password"]',
    submitButton: 'button[type="submit"]',
  },

  // Navigation
  navigation: {
    projectTab: (name: string) => `text=${name}`,
    sidebar: '[data-testid="sidebar"]',
  },

  // Task board
  board: {
    column: (name: string) => `h2:has-text("${name}")`,
    columnContainer: (name: string) => `[data-testid="column-${name.toLowerCase().replace(/\s+/g, '-')}"]`,
    taskCard: (name: string) => `h3:has-text("${name}")`,
    taskCardContainer: (name: string) => `div:has(h3:has-text("${name}"))`,
    tag: (name: string) => `span:has-text("${name}")`,
  },
} as const;
