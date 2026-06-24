import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "apps/web/tests",
  webServer: {
    command: "npm run dev",
    url: "http://localhost:5173",
    reuseExistingServer: true,
    timeout: 120_000
  },
  use: {
    baseURL: "http://localhost:5173",
    channel: "chrome"
  }
});
