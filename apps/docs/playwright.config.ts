import { defineConfig, devices } from "@playwright/test";

// Set PORT to run two checkouts side by side.
const port = Number(process.env.PORT ?? 3301);

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : 6,
  expect: { timeout: 3000 },
  use: { baseURL: `http://localhost:${port}` },
  // The page is built first, so tests see what people get.
  webServer: { command: `next start --port ${port}`, port, reuseExistingServer: !process.env.CI },
  projects: [
    { name: "chromium", use: devices["Desktop Chrome"] },
    { name: "chromium-dark", use: { ...devices["Desktop Chrome"], colorScheme: "dark" } },
    { name: "webkit", use: devices["Desktop Safari"] },
    { name: "firefox", use: devices["Desktop Firefox"] },
  ],
});
