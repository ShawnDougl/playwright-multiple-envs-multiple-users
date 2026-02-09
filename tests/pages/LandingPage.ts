import { type Page, type Locator } from "@playwright/test";

export class LandingPage {
  readonly page: Page;
  readonly loginLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginLink = this.page.
  }
}
