import "dotenv/config";

import { expect as baseExpect, test, type Page } from "@playwright/test";
import { Client } from "pg";

import { field, signInToContent } from "./content-helpers";

// Page Text, Dance Styles, and the registration guide's display, driven through the browser as a
// Content Owner against a real server and database.
//
// What it leaves behind: nothing. Before it starts it records the page text rows, every dance
// program's website fields, and the registration guide display; afterwards it puts all of them
// back exactly and removes the history lines its own saves added. It never sends the contact or
// registration form.

const expect = baseExpect.configure({ timeout: 45_000 });

const OWNER_EMAIL = process.env.CONTENT_OWNER_EMAIL ?? "";
const OWNER_PASSWORD = process.env.CONTENT_OWNER_PASSWORD ?? "";
const TAG = `E2E-${Date.now().toString(36)}`;

test.describe.configure({ mode: "serial" });
test.skip(!OWNER_EMAIL || !OWNER_PASSWORD, "Set CONTENT_OWNER_EMAIL and CONTENT_OWNER_PASSWORD to run this suite.");

type ProgramWebsite = {
  id: string;
  name: string;
  websiteVisible: boolean;
  websiteSortOrder: number;
  websiteSummary: string | null;
  websiteDescription: string | null;
  websiteAudience: string | null;
  websitePhotoId: string | null;
};

let page: Page;
let db: Client;
// The database's own clock at the start, so the history clean-up compares like with like (the
// column has no time zone; a Date from this machine would be sent in local time).
let startedAt = "";
let savedPages: { pageKey: string; content: unknown; updatedByName: string | null }[] = [];
let savedPrograms: ProgramWebsite[] = [];
let savedDisplay = "FULL";
let policyFirstHeading = "";

const rowFor = (text: string) => page.getByRole("row").filter({ hasText: text }).first();

async function setGuideDisplay(display: "FULL" | "COLLAPSED" | "HIDDEN") {
  await db.query(`UPDATE "StudioSettings" SET "registrationPolicyDisplay" = $1 WHERE id = 'default'`, [display]);
}

async function savePageText() {
  await page.getByRole("button", { name: "Save page text" }).click();
  await expect(page.getByRole("button", { name: "Save page text" })).toBeEnabled();
  await expect(page.getByRole("alert").filter({ hasText: /./ })).toHaveCount(0);
}

async function saveStyle() {
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByRole("button", { name: "Save changes" })).toBeEnabled();
}

async function trainingStyleNames(visitor: Page) {
  await visitor.goto("/training");
  // Each style's own heading; the page's section headings (e.g. "Join us in …") are excluded.
  await visitor.locator("h2").first().waitFor();
  return visitor.locator("h2.font-display:not(.font-normal)").allInnerTexts();
}

test.beforeAll(async ({ browser }) => {
  db = new Client({ connectionString: process.env.DATABASE_URL });
  await db.connect();
  startedAt = (await db.query(`SELECT (now() AT TIME ZONE 'UTC')::text AS now`)).rows[0].now;
  savedPages = (await db.query(`SELECT "pageKey", content, "updatedByName" FROM "PageContent"`)).rows;
  savedPrograms = (
    await db.query(
      `SELECT id, name, "websiteVisible", "websiteSortOrder", "websiteSummary", "websiteDescription", "websiteAudience", "websitePhotoId" FROM "DanceProgram"`,
    )
  ).rows;
  const settings = (await db.query(`SELECT "registrationPolicyDisplay", "registrationPolicyContent" FROM "StudioSettings" WHERE id = 'default'`)).rows[0];
  savedDisplay = settings.registrationPolicyDisplay;
  // A distinctive line of the guide (not a short heading such as "Fees") to look for on the page.
  policyFirstHeading =
    String(settings.registrationPolicyContent)
      .split("\n")
      .map((line) => line.trim())
      .find((line) => line.length > 40) ?? "";

  page = await browser.newPage();
  await signInToContent(page, OWNER_EMAIL, OWNER_PASSWORD);
  await expect(page).toHaveURL(/\/content$/);
});

test.afterAll(async () => {
  await page?.close();
  if (!db) return;
  // Put back exactly what was there before the run.
  await db.query(`DELETE FROM "PageContent"`);
  for (const row of savedPages) {
    await db.query(`INSERT INTO "PageContent" ("pageKey", content, "updatedByName", "updatedAt") VALUES ($1, $2, $3, now())`, [
      row.pageKey,
      JSON.stringify(row.content),
      row.updatedByName,
    ]);
  }
  for (const program of savedPrograms) {
    await db.query(
      `UPDATE "DanceProgram" SET "websiteVisible" = $2, "websiteSortOrder" = $3, "websiteSummary" = $4, "websiteDescription" = $5, "websiteAudience" = $6, "websitePhotoId" = $7 WHERE id = $1`,
      [
        program.id,
        program.websiteVisible,
        program.websiteSortOrder,
        program.websiteSummary,
        program.websiteDescription,
        program.websiteAudience,
        program.websitePhotoId,
      ],
    );
  }
  await setGuideDisplay(savedDisplay as "FULL");
  await db.query(`DELETE FROM "ContentAuditLog" WHERE "entityType" IN ('page', 'danceStyle') AND "createdAt" >= $1::timestamp`, [startedAt]);
  await db.end();
});

test.describe("Page Text", () => {
  test("lists every editable page with its heading and whether it was edited", async () => {
    await page.goto("/content/pages");
    await expect(page.locator("h1").first()).toHaveText("Page Text");
    for (const label of ["Home", "About", "Training", "Instructors", "Performances", "Ananta Festival", "Press & Media", "Support", "Careers", "Contact"]) {
      await expect(rowFor(label)).toBeVisible();
    }
    await expect(rowFor("Ananta Festival")).toContainText("Set by each festival");
    await expect(page.getByText(/Registration Policy/)).toBeVisible();
  });

  test("an About heading over two lines and a two-paragraph story appear on the website", async ({ browser }) => {
    await page.goto("/content/pages/about");
    await expect(field(page, "hero.heading")).toHaveValue("A shared Journey in dance");
    await field(page, "hero.heading").fill(`${TAG} first line\n${TAG} second line`);
    await field(page, "story.text").fill(`${TAG} paragraph one.\n\n${TAG} paragraph two.`);
    await savePageText();

    const visitor = await browser.newPage();
    await visitor.goto("/about");
    const h1 = visitor.locator("h1");
    await expect(h1).toContainText(`${TAG} first line`);
    await expect(h1.locator("br")).toHaveCount(1);
    await expect(visitor.getByText(`${TAG} paragraph one.`, { exact: true })).toBeVisible();
    await expect(visitor.getByText(`${TAG} paragraph two.`, { exact: true })).toBeVisible();
    await visitor.close();

    await page.goto("/content/pages");
    await expect(rowFor("About")).toContainText("Edited");
  });

  test("Restore original wording brings the website's text back once saved", async ({ browser }) => {
    await page.goto("/content/pages/about");
    await page.getByRole("button", { name: "Restore original wording" }).click();
    await expect(field(page, "hero.heading")).toHaveValue("A shared Journey in dance");
    await savePageText();

    const visitor = await browser.newPage();
    await visitor.goto("/about");
    await expect(visitor.locator("h1")).toContainText("A shared Journey in dance");
    await expect(visitor.getByText(`${TAG} paragraph one.`)).toHaveCount(0);
    await visitor.close();
  });

  test("an empty heading is refused and nothing is saved", async () => {
    await page.goto("/content/pages/contact");
    await field(page, "hero.heading").fill("");
    await page.getByRole("button", { name: "Save page text" }).click();
    await expect(page.getByText("Heading is required")).toBeVisible();
    const saved = await db.query(`SELECT 1 FROM "PageContent" WHERE "pageKey" = 'contact'`);
    expect(saved.rowCount).toBe(0);
  });

  test("the home page's Shared Journey section and the Press tiles follow their pages", async ({ browser }) => {
    await page.goto("/content/pages/home");
    await field(page, "about.heading").fill(`${TAG} journey heading`);
    await field(page, "about.text").fill(`${TAG} journey text.`);
    await savePageText();
    await page.goto("/content/pages/press");
    await field(page, "kinds.items").fill(`${TAG} Tile A\n\n${TAG} Tile B`);
    await savePageText();

    const visitor = await browser.newPage();
    await visitor.goto("/");
    await expect(visitor.getByText(`${TAG} journey heading`)).toBeVisible();
    await expect(visitor.getByText(`${TAG} journey text.`)).toBeVisible();
    await expect(visitor.getByText(`${TAG} Tile A`)).toHaveCount(1);
    await expect(visitor.getByText(`${TAG} Tile B`)).toHaveCount(1);
    await visitor.goto("/press");
    await expect(visitor.getByText(`${TAG} Tile B`)).toBeVisible();
    await visitor.close();
  });

  test("the Ananta text shows on the festival year's page", async ({ browser }) => {
    await page.goto("/content/pages/ananta");
    await field(page, "about.heading").fill(`${TAG} festival about`);
    await field(page, "sponsors.text").fill(`${TAG} sponsor note.`);
    await savePageText();

    const visitor = await browser.newPage();
    await visitor.goto("/ananta");
    await expect(visitor).toHaveURL(/\/ananta\/\d{4}$/);
    await expect(visitor.getByText(`${TAG} festival about`)).toBeVisible();
    await expect(visitor.getByText(`${TAG} sponsor note.`)).toBeVisible();
    await visitor.close();
  });
});

test.describe("Dance Styles", () => {
  test("lists Studio Admin's programs with the two shown styles first", async () => {
    await page.goto("/content/dance-styles");
    await expect(page.locator("h1").first()).toHaveText("Dance Styles");
    await expect(rowFor("Western")).toBeVisible();
    const names = await page.locator("tbody tr td:first-child").allInnerTexts();
    expect(names.slice(0, 2)).toEqual(["Bharatanatyam", "Bollywood"]);
    await expect(rowFor("Bharatanatyam")).toContainText("On the website");
    await expect(rowFor("Ballet")).toContainText("Hidden");
    await expect(rowFor("Ballet")).toContainText("Needs text and photo");
  });

  test("the website shows the switched-on styles, and the contact form offers them", async ({ browser }) => {
    const visitor = await browser.newPage();
    expect(await trainingStyleNames(visitor)).toEqual(["Bharatanatyam", "Bollywood"]);
    await visitor.goto("/contact");
    await visitor.getByLabel("Interested In").click();
    const options = await visitor.getByRole("option").allInnerTexts();
    expect(options.slice(0, 3)).toEqual(["Bharatanatyam", "Bollywood", "Performance Booking"]);
    await visitor.close();
  });

  test("switching a style off removes it from the website, and on again brings it back", async ({ browser }) => {
    await page.goto("/content/dance-styles");
    await rowFor("Bollywood").click();
    await expect(page.locator("h1").first()).toHaveText("Bollywood");
    await page.getByRole("switch").click();
    await saveStyle();
    const visitor = await browser.newPage();
    expect(await trainingStyleNames(visitor)).toEqual(["Bharatanatyam"]);

    await page.getByRole("switch").click();
    await saveStyle();
    expect(await trainingStyleNames(visitor)).toEqual(["Bharatanatyam", "Bollywood"]);
    await visitor.close();
  });

  test("a new style cannot be shown without its text", async () => {
    await page.goto("/content/dance-styles");
    await rowFor("Ballet").click();
    await expect(page.locator("h1").first()).toHaveText("Ballet");
    await expect(page.getByText(/Choose a photo before showing this style/)).toBeVisible();
    await page.getByRole("switch").click();
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(page.getByText("Write a short summary before showing this style")).toBeVisible();
    const ballet = await db.query(`SELECT "websiteVisible" FROM "DanceProgram" WHERE name = 'Ballet'`);
    expect(ballet.rows[0].websiteVisible).toBe(false);
  });

  test("a style needs a photo when it has no built-in one", async () => {
    await page.goto("/content/dance-styles");
    await rowFor("Ballet").click();
    await field(page, "summary").fill(`${TAG} summary`);
    await field(page, "description").fill(`${TAG} description`);
    await page.getByRole("switch").click();
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(page.getByText("Choose a photo before showing this style on the website.")).toBeVisible();
  });

  test("reordering changes the order on the Training page", async ({ browser }) => {
    await page.goto("/content/dance-styles");
    await page.getByRole("button", { name: "Move Bollywood earlier" }).click();
    await expect(page.locator("tbody tr td:first-child").first()).toHaveText("Bollywood");
    const visitor = await browser.newPage();
    expect(await trainingStyleNames(visitor)).toEqual(["Bollywood", "Bharatanatyam"]);
    await visitor.close();
  });
});

test.describe("Registration guide display", () => {
  test("Full shows the guide next to the agreement", async ({ browser }) => {
    await setGuideDisplay("FULL");
    const visitor = await browser.newPage();
    await visitor.goto("/register");
    await expect(visitor.locator("#registration-policy-title")).toBeVisible();
    await expect(visitor.locator("details")).toHaveCount(0);
    await visitor.close();
  });

  test("Collapsed keeps the guide behind a button that opens it", async ({ browser }) => {
    await setGuideDisplay("COLLAPSED");
    const visitor = await browser.newPage();
    await visitor.goto("/register");
    const summary = visitor.getByText("Read the class guide");
    await expect(summary).toBeVisible();
    await expect(visitor.locator("#registration-policy-title")).toBeHidden();
    await summary.click();
    await expect(visitor.locator("#registration-policy-title")).toBeVisible();
    await expect(visitor.getByText(/Open the class guide to review it/)).toBeVisible();
    await visitor.close();
  });

  test("Hidden leaves the guide's text off the page entirely but keeps the agreement", async ({ browser }) => {
    await setGuideDisplay("HIDDEN");
    const visitor = await browser.newPage();
    const response = await visitor.goto("/register");
    const html = (await response?.text()) ?? "";
    expect(html).not.toContain("registration-policy-title");
    expect(html).not.toContain(policyFirstHeading);
    await expect(visitor.getByText("Please confirm your choices to complete registration.")).toBeVisible();
    expect(policyFirstHeading.length).toBeGreaterThan(40);
    await expect(visitor.locator("#studioPolicyAgreement")).toBeAttached();
    await visitor.close();
  });
});
