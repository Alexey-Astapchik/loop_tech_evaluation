import type { TestCase, TestDataFile } from '../types/test-data.types.js';
import testData from '../data/test-cases.json';

/**
 * Test Helper Utilities
 *
 * Provides helper functions for test data loading,
 * filtering, and common test operations.
 */

/**
 * Load all test cases from the JSON data file
 */
export function loadTestCases(): TestCase[] {
  const data = testData as TestDataFile;
  return data.testCases;
}

/**
 * Get test cases filtered by project name
 * @param projectName - Project to filter by
 */
export function getTestCasesByProject(projectName: string): TestCase[] {
  return loadTestCases().filter((tc) => tc.project === projectName);
}

/**
 * Get test cases filtered by column name
 * @param columnName - Column to filter by
 */
export function getTestCasesByColumn(columnName: string): TestCase[] {
  return loadTestCases().filter((tc) => tc.expectedColumn === columnName);
}

/**
 * Get a specific test case by ID
 * @param id - Test case ID (e.g., "TC001")
 */
export function getTestCaseById(id: string): TestCase | undefined {
  return loadTestCases().find((tc) => tc.id === id);
}

/**
 * Format test case for display in test name
 * @param testCase - Test case to format
 */
export function formatTestName(testCase: TestCase): string {
  return `[${testCase.id}] ${testCase.project} - ${testCase.taskName}`;
}

/**
 * Format tags array for display
 * @param tags - Array of tags
 */
export function formatTags(tags: string[]): string {
  return tags.map((tag) => `"${tag}"`).join(', ');
}

/**
 * Retry function for flaky operations
 * @param fn - Function to retry
 * @param retries - Number of retries
 * @param delay - Delay between retries in ms
 */
export async function retry<T>(
  fn: () => Promise<T>,
  retries: number = 3,
  delay: number = 1000
): Promise<T> {
  let lastError: Error | undefined;

  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      if (i < retries - 1) {
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw lastError;
}

/**
 * Generate test description for reporting
 * @param testCase - Test case to describe
 */
export function generateTestDescription(testCase: TestCase): string {
  const tagList = formatTags(testCase.expectedTags);
  return (
    `Verify "${testCase.taskName}" is in "${testCase.expectedColumn}" ` +
    `column with tags: ${tagList}`
  );
}

/**
 * Get unique projects from test cases
 */
export function getUniqueProjects(): string[] {
  const projects = loadTestCases().map((tc) => tc.project);
  return [...new Set(projects)];
}

/**
 * Get unique columns from test cases
 */
export function getUniqueColumns(): string[] {
  const columns = loadTestCases().map((tc) => tc.expectedColumn);
  return [...new Set(columns)];
}

/**
 * Validate test case structure
 * @param testCase - Test case to validate
 */
export function validateTestCase(testCase: unknown): testCase is TestCase {
  if (typeof testCase !== 'object' || testCase === null) {
    return false;
  }

  const tc = testCase as Record<string, unknown>;

  return (
    typeof tc.id === 'string' &&
    typeof tc.description === 'string' &&
    typeof tc.project === 'string' &&
    typeof tc.taskName === 'string' &&
    typeof tc.expectedColumn === 'string' &&
    Array.isArray(tc.expectedTags) &&
    tc.expectedTags.every((tag) => typeof tag === 'string')
  );
}
