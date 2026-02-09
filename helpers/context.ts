import { Browser, type BrowserContext, Page } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

type UserSession = {
  context: BrowserContext;
  page: Page;
};

export async function loginAsUser(
  browser: Browser,
  email: string,
  password: string
): Promise<UserSession> {
  const context = await browser.newContext(); // 🔒 Isolated session
  const page = await context.newPage();
  const loginPage = new LoginPage(page);

  await loginPage.navigateTo();
  await loginPage.login(email, password);

  return { context, page };
}
