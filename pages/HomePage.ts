import { Locator, test, expect, Page } from "@playwright/test";
import { LoginPage } from "./LoginPage";

export class HomePage {
  readonly logOutBtn: Locator;
  readonly loginPage: LoginPage;
  readonly confirmLogOutBtn: Locator;

  constructor(readonly page: Page) {
    this.page = page;
    this.logOutBtn = page.getByRole("button", { name: /Uitloggen/ });
    this.confirmLogOutBtn = page.getByRole("button", { name: "Uitloggen" });
    this.loginPage = new LoginPage(page);
  }
  async goto() {
    await this.page.goto("/");
  }
  async logOut() {
    await test.step("Log out", async () => {
      await this.logOutBtn.click();
      if (await this.confirmLogOutBtn.isVisible()) {
        await this.confirmLogOutBtn.click();
        await expect(this.page.locator("body")).toHaveText(/U bent uitgelogd/);
      } else {
        await expect(this.loginPage.loginMetCredsBtn).toBeVisible();
      }
    });
  }
}
