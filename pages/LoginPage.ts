import test, { type Locator, type Page, expect } from "@playwright/test";

type account = {
  username: string;
  password: string;
};

export class LoginPage {
  readonly account?: account;

  readonly loginMetCredsBtn: Locator;

  readonly gebruikersnaamTxtBox: Locator;
  readonly wachtwoordTxtBox: Locator;
  readonly loginBtn: Locator;
  readonly ingelogdAlsLnk: Locator;

  constructor(readonly page: Page) {
    this.page = page;

    this.loginMetCredsBtn = page.getByRole("button", {
      name: "Inloggen met gebruikersnaam en wachtwoord",
    });

    this.gebruikersnaamTxtBox = page.getByRole("textbox", {
      name: "Gebruikersnaam",
    });
    this.wachtwoordTxtBox = page.getByRole("textbox", { name: "Wachtwoord" });
    this.loginBtn = page.getByRole("button", { name: "Inloggen" });
    this.ingelogdAlsLnk = page.getByRole("link", { name: /Ingelogd als/ });
  }

  async goto() {
    await test.step("Navigate to the login page", async () => {
      await this.page.goto("/");
    });
  }

  async login(username: string, password: string) {
    await test.step(`Log in with username: ${username} and password: ${password}`, async () => {
      await expect(async () => {
        await test.step("Click on the login button to open the login form", async () => {
          await this.loginMetCredsBtn.click();
        });
        await this.gebruikersnaamTxtBox.fill(username);
      }).toPass();
      await this.wachtwoordTxtBox.fill(password);
      await this.loginBtn.click();
      await test.step("Verify login success", async () => {
        await expect(this.ingelogdAlsLnk.getByText(username)).toBeVisible();
      });
    });
  }
}
