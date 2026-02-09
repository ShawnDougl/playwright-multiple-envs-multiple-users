import test, { type Locator, type Page, expect } from "@playwright/test";

type account = {
  username: string;
  password: string;
};

export class LoginPage {
  readonly page: Page;
  readonly account?: account;

  readonly emailInpt: Locator;
  readonly passwordInpt: Locator;

  readonly registerLink: Locator;
  readonly loginBtn: Locator;
  readonly logoutBtn: Locator;

  readonly emailHeading: Locator;

  constructor(page: Page) {
    this.page = page;

    this.emailInpt = this.page.getByRole("textbox", { name: "Email" });
    this.passwordInpt = this.page.getByRole("textbox", { name: "Password" });

    this.registerLink = this.page.getByRole("link", { name: "Register" });
    this.loginBtn = this.page.getByRole("button", { name: "Log in" });
    this.logoutBtn = this.page.getByRole("link", { name: "Log out" });

    this.emailHeading = this.page.getByRole("link", { name: /.+@.+\..+/ });
  }

  async navigateTo() {
    await test.step("Navigate to the login page", async () => {
      await this.page.goto("/login");
    });
  }

  async login(email: string, password: string) {
    await test.step(`Log in with email: ${email}`, async () => {
      await this.emailInpt.fill(email);
      await this.passwordInpt.fill(password);
      await this.loginBtn.click();
      await expect(this.page).toHaveURL("/");
    });
  }

  async verifyLoginSuccess(email: string) {
    await test.step(`Verify that the user is logged in as ${email}`, async () => {
      await expect(this.page.getByRole("link", { name: email })).toBeVisible();
    });
  }

  async logOut() {
    await test.step("Log out", async () => {
      await this.logoutBtn.click();
      await expect(this.registerLink).toBeVisible();
    });
  }
}
