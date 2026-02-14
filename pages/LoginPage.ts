import test, { type Locator, type Page, expect } from "@playwright/test";

type account = {
  username: string;
  password: string;
};

export class LoginPage {
  readonly account?: account;

  readonly loginLnk: Locator;

  readonly emailTxtBox: Locator;
  readonly wachtwoordTxtBox: Locator;
  readonly loginBtn: Locator;

  constructor(readonly page: Page) {
    this.page = page;

    this.loginLnk = page.getByRole("link", {
      name: "Log in",
    });

    this.emailTxtBox = page.getByRole("textbox", {
      name: "Email:",
    });
    this.wachtwoordTxtBox = page.getByRole("textbox", { name: "Password:" });
    this.loginBtn = page.getByRole("button", { name: "Log in" });
  }

  async goto() {
    await test.step("Navigeer naar de login pagina", async () => {
      await this.page.goto("/");
    });
  }

  async login(username: string, password: string) {
    await test.step(`Log in met username: ${username} en password: ${password}`, async () => {
      await expect(async () => {
        await test.step("Klik op de login met gebruikersnaam en wachtwoord om het login formulier te openen", async () => {
          await this.loginLnk.click();
        });
        await this.emailTxtBox.fill(username);
      }).toPass();
      await this.wachtwoordTxtBox.fill(password);
      await this.loginBtn.click();
    });
  }
}
