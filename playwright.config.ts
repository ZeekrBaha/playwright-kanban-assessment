import { defineConfig } from "@playwright/test";
import dotenv from "dotenv";
import path from "path";

// Load environment variables from .env file (equivalent of qa.properties)
dotenv.config({ path: path.resolve(__dirname, ".env") });

export default defineConfig({
  testDir: "./tests",
  timeout: Number(process.env.DEFAULT_TIMEOUT) || 30_000,
  retries: 0,

  use: {
    baseURL: process.env.BASE_URL,
    headless: process.env.HEADLESS !== "false",
    launchOptions: {
      slowMo: Number(process.env.SLOW_MO) || 0,
      args: ["--no-proxy-server"], // Bypass corporate proxy for external sites
    },
    screenshot: "only-on-failure",
    trace: "on-first-retry",
  },

  projects: [
    {
      name: "chromium",
      use: { browserName: "chromium" },
    },
  ],
});
