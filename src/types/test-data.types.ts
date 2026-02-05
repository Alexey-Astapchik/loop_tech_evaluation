/**
 * Type definitions for data-driven test suite
 *
 * These interfaces define the structure of test data,
 * ensuring type safety and enabling IDE autocomplete.
 */

/**
 * Represents a single test case for task verification
 */
export interface TestCase {
  /** Unique identifier for the test case (e.g., "TC001") */
  id: string;

  /** Human-readable description of what this test verifies */
  description: string;

  /** Target project tab name (e.g., "Web Application", "Mobile Application") */
  project: ProjectName;

  /** The exact task card title to locate */
  taskName: string;

  /** Expected column where the task should be located */
  expectedColumn: ColumnName;

  /** Array of expected tag names on the task */
  expectedTags: TagName[];
}

/**
 * Available project names in the application
 */
export type ProjectName = 'Web Application' | 'Mobile Application';

/**
 * Available column names in the Kanban board
 */
export type ColumnName = 'To Do' | 'In Progress' | 'Done';

/**
 * Available tag names for tasks
 */
export type TagName = 'Feature' | 'Bug' | 'Design' | 'High Priority';

/**
 * Test data file structure
 */
export interface TestDataFile {
  /** Version of the test data schema */
  version: string;

  /** Description of the test data */
  description: string;

  /** Array of test cases */
  testCases: TestCase[];
}

/**
 * Application credentials for login
 */
export interface Credentials {
  username: string;
  password: string;
}

/**
 * Application configuration
 */
export interface AppConfig {
  /** Base URL of the application */
  baseUrl: string;

  /** Default credentials for testing */
  credentials: Credentials;

  /** Timeouts configuration */
  timeouts: {
    /** Timeout for page navigation */
    navigation: number;
    /** Timeout for element actions */
    action: number;
    /** Timeout for assertions */
    assertion: number;
  };
}
