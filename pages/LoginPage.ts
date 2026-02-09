import { type Locator, type Page, expect } from "@playwright/test";

type account = {
  username: string;
  password: string;
};

export class LoginPage {
  readonly page: Page;
  readonly account?: account;

  readonly emailInpt: Locator;
  readonly passwordInpt: Locator;

  readonly loginBtn: Locator;

  readonly emailLnk: Locator;

  constructor(page: Page) {
    this.page = page;

    this.emailInpt = this.page.getByRole("textbox", { name: "Email" });
    this.passwordInpt = this.page.getByRole("textbox", { name: "Password" });

    this.loginBtn = this.page.getByRole("button", { name: "Login" });

    this.emailLnk = this.page.getByRole("link", { name: /.+@.+\..+/ });
  }

  async navigateTo() {
    await this.page.goto("/login");
  }

  async login(email: string, password: string) {
    await this.emailInpt.fill(email);
    await this.passwordInpt.fill(password);
  }

  async verifyLoginSuccess(email: string) {
    await expect(this.page.getByRole("link", { name: email })).toBeVisible();
  }
}
