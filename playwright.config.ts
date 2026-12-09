import { defineConfig, devices } from "@playwright/test";

const baseURL = process.env.DIGITALROOT_TEST_URL ?? "http://127.0.0.1:3100";
const safari = process.env.DIGITALROOT_BROWSER === "webkit";

export default defineConfig({
  testDir: "./tests",
  workers: 2,
  timeout: 45_000,
  use: {
    ...devices[safari ? "Desktop Safari" : "Desktop Chrome"],
    baseURL,
    trace: "retain-on-failure",
    launchOptions: safari ? {} : { executablePath: process.env.PLAYWRIGHT_CHROME_PATH },
  },
  webServer: process.env.DIGITALROOT_TEST_URL ? undefined : {
    command: "npm run start -- --hostname 127.0.0.1 --port 3100",
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 40_000,
  },
});
