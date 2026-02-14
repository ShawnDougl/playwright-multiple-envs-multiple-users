import { expect, test } from "@base";

test("Check log in staat voor Jan", async ({ pageInsCreate }) => {
  const janPage = await pageInsCreate.createPageInstanceFor(".auth/jan.json");
  await janPage.goto("/");
  await expect(
    janPage.getByRole("link", { name: "jandoe@test.dev" }),
  ).toBeVisible();
});

test("Check log in staat voor Piet", async ({ pageInsCreate }) => {
  const janPage = await pageInsCreate.createPageInstanceFor(".auth/piet.json");
  await janPage.goto("/");
  await expect(
    janPage.getByRole("link", { name: "pietdoe@test.dev" }),
  ).toBeVisible();
});

test("Jan en Piet doen doen iets in 2 geïsoleerde browsers", async ({
  pageInsCreate,
  browser,
}) => {
  const janPage = await pageInsCreate.createPageInstanceFor(".auth/jan.json");
  const pietPage = await pageInsCreate.createPageInstanceFor(".auth/piet.json");

  await test.step("Navigeer naar de basis pagina", async () => {
    await janPage.goto("/");
    await pietPage.goto("/");
  });

  await test.step("Verwacht dat Jan en Piet zijn ingelogd", async () => {
    await expect(
      janPage.getByRole("link", { name: "jandoe@test.dev" }),
    ).toBeVisible();
    await expect(
      pietPage.getByRole("link", { name: "pietdoe@test.dev" }),
    ).toBeVisible();
  });
});
