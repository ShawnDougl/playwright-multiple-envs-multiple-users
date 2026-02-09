import { type Locator, type Page, expect } from "@playwright/test";

export class LandingPage {
  readonly page: Page;
  readonly loginLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginLink = this.page.getByRole("link", { name: "Login" });
  }

  async goToBaseUrl() {
    await this.page.goto("/");
    await expect(this.page).toHaveURL("/");
  }
}
