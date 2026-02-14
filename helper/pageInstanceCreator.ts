import { test, Page, Browser } from "@playwright/test";

export class PageInstanceCreator {
  constructor(
    readonly page: Page,
    readonly browser: Browser,
  ) {
    this.page = page;
    this.browser = browser;
  }

  async createPageInstanceFor(filePath: string) {
    return await test.step(`Maak een pagina voor de aangeroepen gebruiker uit '${filePath}'`, async () => {
      const userContext = await this.browser.newContext({
        storageState: filePath,
      });
      return userContext.newPage();
    });
  }
}
