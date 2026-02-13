import { defineConfig, devices } from "@playwright/test";

// Environment urls
const environmentUrls = {
  ontwikkel: "ins url",
  acceptatie: "ins url",
};

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  use: {
    trace: "on-first-retry",
  },
  projects: [
    // Ontwikkel
    {
      name: "Ontwikkel - login",
      use: {
        ...devices["Desktop Chrome"],
        baseURL: environmentUrls.ontwikkel,
      },
      testMatch: "ontwikkel.login.ts",
      teardown: "Ontwikkel - teardown",
    },
    {
      name: "Ontwikkel - tests",
      use: {
        ...devices["Desktop Chrome"],
        baseURL: environmentUrls.ontwikkel,
      },
      dependencies: ["Ontwikkel - login"],
    },
    {
      name: "Ontwikkel - teardown",
      use: {
        ...devices["Desktop Chrome"],
        baseURL: environmentUrls.ontwikkel,
      },
      testMatch: "ontwikkel.teardown.ts",
    },

    // Acceptatie
    {
      name: "Acceptatie - login",
      use: {
        ...devices["Desktop Chrome"],
        baseURL: environmentUrls.acceptatie,
      },
      testMatch: "acceptatie.login.ts",
      teardown: "Acceptatie - teardown",
    },
    {
      name: "Acceptatie - tests",
      use: {
        ...devices["Desktop Chrome"],
        baseURL: environmentUrls.acceptatie,
      },
      dependencies: ["Acceptatie - login"],
    },
    {
      name: "Acceptatie - teardown",
      use: {
        ...devices["Desktop Chrome"],
        baseURL: environmentUrls.acceptatie,
      },
      testMatch: "acceptatie.teardown.ts",
    },
  ],
});
