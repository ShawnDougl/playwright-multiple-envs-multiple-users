import test, { type Locator, type Page, expect } from "@playwright/test";


export class LandingPage {
  constructor(readonly page: Page) {
    this.page = page;
  }

  async goto() {
    await test.step("Navigeer naar de landings pagina", async () => {
      await this.page.goto("/");
    });
  }  
}
