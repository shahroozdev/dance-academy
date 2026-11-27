import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  requireContentUser: vi.fn(),
  requireContentOwner: vi.fn(),
  findMany: vi.fn(),
  upsert: vi.fn(),
  recordContentAudit: vi.fn(),
  revalidatePublicSite: vi.fn(),
  revalidateWholePublicSite: vi.fn(),
}));

vi.mock("@/actions/content-access", () => ({
  requireContentUser: mocks.requireContentUser,
  requireContentOwner: mocks.requireContentOwner,
}));
vi.mock("@/actions/content-service", () => ({
  recordContentAudit: mocks.recordContentAudit,
  revalidatePublicSite: mocks.revalidatePublicSite,
  revalidateWholePublicSite: mocks.revalidateWholePublicSite,
}));
vi.mock("@/lib/db", () => ({ db: { pageContent: { findMany: mocks.findMany, upsert: mocks.upsert } } }));

import { getContentPage, getContentPages, updatePageContent } from "@/actions/content-pages";
import { pageHeroProps, readPageContent, toLines, toParagraphs } from "@/lib/page-content";
import { DEFAULT_PAGE_CONTENT } from "@/lib/page-content-defaults";

const owner = { id: "owner-1", name: "Varsha", role: "OWNER" };
const hero = { eyebrow: "About us", heading: "A shared\nJourney", lead: "" };

beforeEach(() => {
  vi.resetAllMocks();
  mocks.requireContentUser.mockResolvedValue(owner);
  mocks.requireContentOwner.mockResolvedValue(owner);
});

describe("page text", () => {
  it("lists every page with the original wording when nothing is saved", async () => {
    mocks.findMany.mockResolvedValue([]);
    const pages = await getContentPages();
    expect(pages).toHaveLength(10);
    expect(pages[0]).toMatchObject({ key: "home", path: "/", isSaved: false, content: DEFAULT_PAGE_CONTENT.home });
    expect(pages.find((page) => page.key === "about")?.headingPreview).toBe("A shared Journey in dance");
    expect(pages.find((page) => page.key === "ananta")?.headingPreview).toBe("Set by each festival");
  });

  it("refreshes every festival year's page when the Ananta text is saved", async () => {
    await updatePageContent("ananta", DEFAULT_PAGE_CONTENT.ananta);
    expect(mocks.revalidateWholePublicSite).toHaveBeenCalled();
    expect(mocks.revalidatePublicSite).not.toHaveBeenCalled();
  });

  it("still opens when the page text table is not on this database yet", async () => {
    mocks.findMany.mockRejectedValue(new Error("relation does not exist"));
    await expect(getContentPage("training")).resolves.toMatchObject({ isSaved: false, defaults: DEFAULT_PAGE_CONTENT.training });
  });

  it("returns nothing for a page that cannot be edited", async () => {
    await expect(getContentPage("home-secret")).resolves.toBeNull();
    expect(mocks.findMany).not.toHaveBeenCalled();
  });

  it("saves, records, and refreshes only that page", async () => {
    await updatePageContent("contact", { hero });
    expect(mocks.upsert).toHaveBeenCalledWith(
      expect.objectContaining({ where: { pageKey: "contact" }, update: { content: { hero }, updatedByName: "Varsha" } }),
    );
    expect(mocks.recordContentAudit).toHaveBeenCalledWith(owner, expect.objectContaining({ entityType: "page", entityId: "contact" }));
    expect(mocks.revalidatePublicSite).toHaveBeenCalledWith(["/contact"]);
  });

  it("refuses an empty heading and anyone who is not a Content Owner", async () => {
    await expect(updatePageContent("contact", { hero: { ...hero, heading: "  " } })).rejects.toThrow();
    mocks.requireContentOwner.mockRejectedValue(new Error("Only a Content Owner can do this."));
    await expect(updatePageContent("contact", { hero })).rejects.toThrow();
    expect(mocks.upsert).not.toHaveBeenCalled();
  });

  it("checks a page against its own fields", async () => {
    const about = { ...DEFAULT_PAGE_CONTENT.about, pillars: { heading: "Pillars", items: ["One", "Two", "Three"] } };
    await expect(updatePageContent("about", about)).rejects.toThrow();
    await expect(updatePageContent("about", { hero })).rejects.toThrow();
    await updatePageContent("about", DEFAULT_PAGE_CONTENT.about);
    expect(mocks.upsert).toHaveBeenCalledTimes(1);
  });
});

describe("reading saved page text", () => {
  it("falls back to the original wording for a missing or broken section", () => {
    expect(readPageContent("contact", null)).toEqual(DEFAULT_PAGE_CONTENT.contact);
    expect(readPageContent("contact", { hero: { heading: "" } })).toEqual(DEFAULT_PAGE_CONTENT.contact);
    expect(readPageContent("contact", { hero })).toEqual({ hero });
  });

  it("keeps the original wording for sections saved before they existed", () => {
    expect(readPageContent("about", { hero })).toEqual({ ...DEFAULT_PAGE_CONTENT.about, hero });
  });

  it("lists one tile per non-empty line", () => {
    expect(toLines(" Festivals \n\nInterviews\n")).toEqual(["Festivals", "Interviews"]);
  });

  it("splits text into paragraphs at blank lines", () => {
    expect(toParagraphs("First line\nstill first\n\n  \nSecond\n")).toEqual(["First line\nstill first", "Second"]);
  });

  it("turns each heading line into its own line and hides an empty introduction", () => {
    expect(pageHeroProps(hero)).toEqual({
      eyebrow: "About us",
      heading: [
        { text: "A shared", breakAfter: true },
        { text: "Journey", breakAfter: false },
      ],
      lead: undefined,
    });
  });
});
