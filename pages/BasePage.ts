import { type Page, expect } from "@playwright/test";

/**
 * BasePage — shared functionality inherited by all page objects.
 */

export class BasePage {
  constructor(protected readonly page: Page) {}

  async navigate(path = "/") {
    await this.page.goto(path);
  }

  async waitForNetworkIdle() {
    await this.page.waitForLoadState("networkidle");
  }

  get currentUrl(): string {
    return this.page.url();
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }
}
