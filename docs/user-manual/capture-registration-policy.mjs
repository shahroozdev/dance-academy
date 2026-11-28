import "dotenv/config";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { chromium } from "playwright";

// Captures only Settings → Registration Policies for the manual. It signs in, opens the tab, and
// saves nothing. Kept separate from capture.mjs, whose other screens show family and student records
// and must only be captured from demonstration data, never from the live database.
const directory = path.dirname(fileURLToPath(import.meta.url));
const base = process.env.PLAYWRIGHT_BASE_URL || "http://localhost:3000";
const email = process.env.CONTENT_ADMIN_EMAIL;
const password = process.env.CONTENT_ADMIN_PASSWORD;
if (!email || !password) throw new Error("Set CONTENT_ADMIN_EMAIL and CONTENT_ADMIN_PASSWORD to an authorized Studio Admin owner.");

const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1.5 });
  const page = await context.newPage();
  await page.goto(`${base}/admin/login`);
  await page.getByLabel("Email", { exact: true }).fill(email);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page.getByRole("button", { name: /^Sign in/ }).click();
  await page.waitForURL((url) => url.pathname === "/admin", { timeout: 30_000 });

  await page.goto(`${base}/admin/settings`);
  await page.getByRole("tab", { name: "Registration Policies" }).click();
  await page.getByText("On the Registration Form").waitFor();
  await page.waitForLoadState("networkidle");
  await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
  await page.screenshot({ path: path.join(directory, "screenshots", "settings-registration-policy.png") });
  console.warn("Captured settings-registration-policy");
} finally {
  await browser.close();
}
