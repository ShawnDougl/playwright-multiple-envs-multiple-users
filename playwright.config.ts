import { defineConfig, devices } from "@playwright/test";

// Environment urls
const environmentUrls = {
  ontwikkel: "https://demowebshop.tricentis.com/",
  acceptatie: "https://demowebshop.tricentis.com/",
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
      name: "Ontwikkel - tests - Chrome",
      use: {
        ...devices["Desktop Chrome"],
        baseURL: environmentUrls.ontwikkel,
      },
      dependencies: ["Ontwikkel - login"],
    },
    {
      name: "Ontwikkel - tests - Microsoft Edge",
      use: {
        ...devices["Desktop Edge"],
        baseURL: environmentUrls.ontwikkel,
      },
      dependencies: ["Ontwikkel - login"],
    },
    {
      name: "Ontwikkel - tests - Mozilla Firefox",
      use: {
        ...devices["Desktop Firefox"],
        baseURL: environmentUrls.ontwikkel,
      },
      dependencies: ["Ontwikkel - login"],
    },
    {
      name: "Ontwikkel - tests - Safari",
      use: {
        ...devices["Desktop Safari"],
        baseURL: environmentUrls.ontwikkel,
      },
      dependencies: ["Ontwikkel - login"],
    },
    {
      name: "Ontwikkel - tests - Pixel 5",
      use: {
        ...devices["Pixel 5"],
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
      name: "Acceptatie - tests - Chrome",
      use: {
        ...devices["Desktop Chrome"],
        baseURL: environmentUrls.acceptatie,
      },
      dependencies: ["Acceptatie - login"],
    },
        {
      name: "Acceptatie - tests - Microsoft Edge",
      use: {
        ...devices["Desktop Edge"],
        baseURL: environmentUrls.acceptatie,
      },
      dependencies: ["Acceptatie - login"],
    },
    {
      name: "Acceptatie - tests - Mozilla Firefox",
      use: {
        ...devices["Desktop Firefox"],
        baseURL: environmentUrls.acceptatie,
      },
      dependencies: ["Acceptatie - login"],
    },
    {
      name: "Acceptatie - tests - Safari",
      use: {
        ...devices["Desktop Safari"],
        baseURL: environmentUrls.acceptatie,
      },
      dependencies: ["Acceptatie - login"],
    },
    {
      name: "Acceptatie - tests - Pixel 5",
      use: {
        ...devices["Pixel 5"],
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
