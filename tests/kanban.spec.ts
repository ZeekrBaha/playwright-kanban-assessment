import { test, expect } from "../fixtures/fixtures";
import testCases from "../test-data.json";

type KanbanTestCase = {
  id: number;
  project: string;
  taskName: string;
  column: string;
  tags: string[];
};

/**
 * Kanban Board — Data-Driven Tests
 *
 * Each test case is driven by test-data.json:
 *   { id, project, taskName, column, tags[] }
 *
 * The for...of loop dynamically generates one Playwright test per entry.
 * Adding a new test case = adding a JSON object. Zero code changes.
 *
 * Architecture:
 *   test-data.json  →  data source (data-driven)
 *   fixtures.ts     →  injects loginPage + kanbanPage (dependency injection)
 *   LoginPage.ts    →  login form locators + actions (POM)
 *   KanbanPage.ts   →  board, columns, cards, tags (POM)
 *   BasePage.ts     →  shared navigation helpers (inheritance)
 *   .env            →  credentials, URLs, timeouts (config)
 */
test.describe("Kanban Board – Data-Driven Tests", () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.login();
  });

  (testCases as KanbanTestCase[]).forEach((tc) => {
    test(
      `TC${tc.id}: "${tc.taskName}" is in "${tc.column}" with tags [${tc.tags.join(", ")}]`,
      async ({ kanbanPage }) => {
        await kanbanPage.navigateToProject(tc.project);
        await kanbanPage.verifyTaskInColumn(tc.taskName, tc.column, tc.tags);
      }
    );
  });
});
