import { test as base } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { KanbanPage } from "../pages/KanbanPage";

/**
 * Custom Playwright fixtures that inject Page Object instances into tests.
 *
 * This replaces manual "new LoginPage(page)" in every test — Playwright's
 * fixture system handles instantiation, scoping, and teardown automatically.
 *
 * Usage in tests:
 *   test("example", async ({ loginPage, kanbanPage }) => { ... });
 */

// Define the shape of our custom fixtures
type CustomFixtures = {
  loginPage: LoginPage;
  kanbanPage: KanbanPage;
};

export const test = base.extend<CustomFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  kanbanPage: async ({ page }, use) => {
    await use(new KanbanPage(page));
  },
});

export { expect } from "@playwright/test";
