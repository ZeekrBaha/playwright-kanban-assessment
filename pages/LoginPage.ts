import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";

/**
 * LoginPage — encapsulates the login form locators and actions.
 */

export class LoginPage extends BasePage {
  private readonly usernameInput = this.page.locator("#username");
  private readonly passwordInput = this.page.locator("#password");
  private readonly signInButton = this.page.getByRole("button", {
    name: "Sign in",
  });
  private readonly sidebar = this.page.locator("nav");

  async login(
    username = process.env.USERNAME ?? "admin",
    password = process.env.PASSWORD ?? "password123"
  ) {
    await this.navigate("/");
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
    await this.waitForBoardToLoad();
  }

  private async waitForBoardToLoad() {
    const timeout = Number(process.env.NAVIGATION_TIMEOUT) || 10_000;
    await expect(this.sidebar).toBeVisible({ timeout });
  }
}
