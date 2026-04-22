import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";

/**
 * KanbanPage — encapsulates the Kanban board: sidebar, columns, cards, tags.
 */


export class KanbanPage extends BasePage {

  private projectButton(name: string) {
    return this.page.locator("nav button", { hasText: name });
  }

  private column(columnName: string) {
    return this.page.locator("div.bg-gray-50.rounded-lg.p-4", {
      has: this.page.locator("h2", {
        hasText: new RegExp(`^${columnName}\\s*\\(`),
      }),
    });
  }

  private taskCard(columnName: string, taskName: string) {
    return this.column(columnName).locator("div.bg-white", {
      has: this.page.locator("h3", { hasText: taskName }),
    });
  }

  async navigateToProject(projectName: string) {
    const timeout = Number(process.env.NAVIGATION_TIMEOUT) || 10_000;
    await this.projectButton(projectName).click();
    await expect(
      this.page.locator("header h1", { hasText: projectName })
    ).toBeVisible({ timeout });
  }

  async verifyTaskInColumn(
    taskName: string,
    columnName: string,
    expectedTags: string[]
  ) {
    const timeout = Number(process.env.ASSERTION_TIMEOUT) || 5_000;

    await expect(this.column(columnName)).toBeVisible({ timeout: 10_000 });

    const card = this.taskCard(columnName, taskName);
    await expect(card).toBeVisible({ timeout });

    for (const tag of expectedTags) {
      const tagBadge = card.locator("span", {
        hasText: new RegExp(`^${tag}$`),
      });
      await expect(tagBadge).toBeVisible({ timeout });
    }
  }
}
