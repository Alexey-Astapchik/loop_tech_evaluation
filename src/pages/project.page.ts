import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page.js';
import { config } from '../config/test.config.js';
import type { ColumnName, TagName, ProjectName } from '../types/test-data.types.js';

/**
 * Project Page Object
 *
 * Encapsulates all interactions with the project board:
 * - Project navigation
 * - Column verification
 * - Task card interactions
 * - Tag verification
 */
export class ProjectPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Get the sidebar navigation element
   */
  private get sidebar() {
    return this.page.locator('nav, aside, [class*="sidebar"]').first();
  }

  /**
   * Navigate to a specific project by clicking its tab in the sidebar
   * @param projectName - Name of the project to navigate to
   */
  async navigateToProject(projectName: ProjectName): Promise<void> {
    // Target the sidebar navigation item specifically (h2 elements in sidebar)
    // Using the h2.font-medium class which is specific to sidebar navigation tabs
    const projectTab = this.page.locator('h2.font-medium', { hasText: projectName });
    await expect(projectTab).toBeVisible({ timeout: config.timeouts.assertion });
    await projectTab.click();
    await this.waitForProjectLoad(projectName);
  }

  /**
   * Wait for project content to load
   * @param projectName - Name of the project being loaded
   */
  private async waitForProjectLoad(projectName: ProjectName): Promise<void> {
    // Wait for the project tab to be active/selected
    await this.page.waitForTimeout(500); // Brief wait for content transition
    await this.waitForPageLoad();
  }

  /**
   * Get a column by its name
   * @param columnName - Name of the column
   */
  getColumn(columnName: ColumnName): Locator {
    return this.page.locator(`h2:has-text("${columnName}")`).locator('..');
  }

  /**
   * Get a task card by its name
   * @param taskName - Name of the task
   */
  getTaskCard(taskName: string): Locator {
    // Cards have bg-white class and shadow, distinguishing them from column containers
    // This selector specifically targets task cards, not column wrappers
    return this.page.locator('div[class*="bg-white"][class*="shadow"]', {
      has: this.page.locator(`text="${taskName}"`),
    });
  }

  /**
   * Check if a task is in the expected column
   * @param taskName - Name of the task to find
   * @param expectedColumn - Expected column name
   */
  async verifyTaskInColumn(taskName: string, expectedColumn: ColumnName): Promise<void> {
    // Column headers have format "To Do (2)" - find by text starting with column name
    // The column is a div container that has the header as a child
    const columnContainer = this.page.locator('div').filter({
      has: this.page.locator(`h2:text-matches("^${expectedColumn}\\\\s*\\\\(\\\\d+\\\\)$", "i")`),
    });

    // Verify column exists
    await expect(columnContainer.first()).toBeVisible({
      timeout: config.timeouts.assertion,
    });

    // Find task within the column - task titles are in the card divs
    // Looking for any element containing the task name text within the column
    const taskInColumn = columnContainer.locator(`text="${taskName}"`);

    await expect(taskInColumn).toBeVisible({
      timeout: config.timeouts.assertion,
    });
  }

  /**
   * Get all tags from a task card
   * @param taskName - Name of the task
   * @returns Array of tag text content
   */
  async getTaskTags(taskName: string): Promise<string[]> {
    const taskCard = this.getTaskCard(taskName);
    await expect(taskCard).toBeVisible({ timeout: config.timeouts.assertion });

    // Get all span elements that could be tags (excluding the task name)
    const tagElements = taskCard.locator('span');
    const count = await tagElements.count();

    const tags: string[] = [];
    for (let i = 0; i < count; i++) {
      const text = await tagElements.nth(i).textContent();
      if (text && text.trim()) {
        tags.push(text.trim());
      }
    }

    return tags;
  }

  /**
   * Verify a task has all expected tags
   * @param taskName - Name of the task
   * @param expectedTags - Array of expected tag names
   */
  async verifyTaskTags(taskName: string, expectedTags: TagName[]): Promise<void> {
    const taskCard = this.getTaskCard(taskName);
    await expect(taskCard).toBeVisible({ timeout: config.timeouts.assertion });

    // Verify each expected tag is present
    for (const tag of expectedTags) {
      const tagElement = taskCard.locator(`span:has-text("${tag}")`);
      await expect(tagElement).toBeVisible({
        timeout: config.timeouts.assertion,
      });
    }
  }

  /**
   * Verify complete task state (column and tags)
   * @param taskName - Name of the task
   * @param expectedColumn - Expected column
   * @param expectedTags - Expected tags
   */
  async verifyTask(
    taskName: string,
    expectedColumn: ColumnName,
    expectedTags: TagName[]
  ): Promise<void> {
    // First verify task is in correct column
    await this.verifyTaskInColumn(taskName, expectedColumn);

    // Then verify tags
    await this.verifyTaskTags(taskName, expectedTags);
  }

  /**
   * Check if a specific project tab is visible
   * @param projectName - Name of the project
   */
  async isProjectTabVisible(projectName: ProjectName): Promise<boolean> {
    const projectTab = this.page.locator(`text="${projectName}"`);
    return projectTab.isVisible();
  }

  /**
   * Get all visible column names
   */
  async getVisibleColumns(): Promise<string[]> {
    const columns = this.page.locator('h2');
    const count = await columns.count();

    const columnNames: string[] = [];
    for (let i = 0; i < count; i++) {
      const text = await columns.nth(i).textContent();
      if (text) {
        columnNames.push(text.trim());
      }
    }

    return columnNames;
  }

  /**
   * Get all task names in a specific column
   * @param columnName - Column to get tasks from
   */
  async getTasksInColumn(columnName: ColumnName): Promise<string[]> {
    const columnSection = this.page.locator('section', {
      has: this.page.locator(`h2:has-text("${columnName}")`),
    });

    const taskNames = columnSection.locator('h3');
    const count = await taskNames.count();

    const tasks: string[] = [];
    for (let i = 0; i < count; i++) {
      const text = await taskNames.nth(i).textContent();
      if (text) {
        tasks.push(text.trim());
      }
    }

    return tasks;
  }
}
