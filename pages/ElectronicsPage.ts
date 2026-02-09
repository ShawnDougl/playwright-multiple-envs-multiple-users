import { test, type Page } from "@playwright/test";

export class ElectronicsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await test.step("Navigate to the electronics page", async () => {
      await this.page.goto("/electronics");
    });
  }
}
