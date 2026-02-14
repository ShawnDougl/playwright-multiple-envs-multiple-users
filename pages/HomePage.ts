import { Locator, test, expect, Page } from "@playwright/test";

export class HomePage {
  readonly logOutLnk: Locator;

  constructor(readonly page: Page) {
    this.page = page;
    this.logOutLnk = page.getByRole("link", { name: "Log out" });
  }

  async goto() {
    await test.step("Navigeer naar de home pagina", async () => {
      await this.page.goto("/");
    });
  }

  async logOut() {
    await test.step("Log out", async () => {
      await this.logOutLnk.click();
    });
  }
}
