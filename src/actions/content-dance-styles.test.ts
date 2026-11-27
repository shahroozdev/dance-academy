import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  requireContentUser: vi.fn(),
  findMany: vi.fn(),
  findUniqueOrThrow: vi.fn(),
  update: vi.fn(),
  transaction: vi.fn(),
  assertAssetKinds: vi.fn(),
  recordContentAudit: vi.fn(),
  revalidatePublicSite: vi.fn(),
}));

vi.mock("@/actions/content-access", () => ({ requireContentUser: mocks.requireContentUser }));
vi.mock("@/actions/content-service", () => ({
  assertAssetKinds: mocks.assertAssetKinds,
  recordContentAudit: mocks.recordContentAudit,
  revalidatePublicSite: mocks.revalidatePublicSite,
}));
vi.mock("@/lib/db", () => ({
  db: {
    danceProgram: { findMany: mocks.findMany, findUniqueOrThrow: mocks.findUniqueOrThrow, update: mocks.update },
    $transaction: mocks.transaction,
  },
}));

import { getContentDanceStyleById, moveDanceStyle, updateDanceStyle } from "@/actions/content-dance-styles";
import { builtInDanceStyles, findBuiltInStyle, toPublicDanceStyle } from "@/lib/dance-styles";

const owner = { id: "owner-1", name: "Varsha", role: "OWNER" };
const editor = { id: "editor-1", name: "Asha", role: "EDITOR" };
const id = "cjld2cjxh0000qzrmn831i7rn";
const shown = { summary: "Short.", description: "Long.", audience: "", photoId: "", isVisible: true };
const blankProgram = {
  id,
  name: "Bollywood",
  isActive: true,
  websiteVisible: false,
  websiteSummary: null,
  websiteDescription: null,
  websiteAudience: null,
  websitePhotoId: null,
};

beforeEach(() => {
  vi.resetAllMocks();
  mocks.requireContentUser.mockResolvedValue(owner);
});

describe("dance styles in the Content Portal", () => {
  it("starts a program matching a built-in style with the website's current wording", async () => {
    mocks.findUniqueOrThrow.mockResolvedValue(blankProgram);
    const style = await getContentDanceStyleById(id);
    expect(style).toMatchObject({ isPrefilled: true, hasBuiltInPhoto: true, values: { isVisible: false } });
    expect(style.values.summary).toContain("Indian cinema");
  });

  it("starts a new program with empty text and no fallback photo", async () => {
    mocks.findUniqueOrThrow.mockResolvedValue({ ...blankProgram, name: "Kathak" });
    await expect(getContentDanceStyleById(id)).resolves.toMatchObject({
      isPrefilled: false,
      hasBuiltInPhoto: false,
      values: { summary: "", description: "" },
    });
  });

  it("saves a shown style and refreshes the pages that list styles", async () => {
    mocks.findUniqueOrThrow.mockResolvedValue({ name: "Bollywood", websiteVisible: false });
    await updateDanceStyle(id, shown);
    expect(mocks.update).toHaveBeenCalledWith({
      where: { id },
      data: { websiteSummary: "Short.", websiteDescription: "Long.", websiteAudience: null, websitePhotoId: null, websiteVisible: true },
    });
    expect(mocks.revalidatePublicSite).toHaveBeenCalledWith(["/training", "/contact"]);
  });

  it("needs text before a style is shown, and a photo when there is no built-in one", async () => {
    mocks.findUniqueOrThrow.mockResolvedValue({ name: "Kathak", websiteVisible: false });
    await expect(updateDanceStyle(id, { ...shown, summary: "" })).rejects.toThrow();
    await expect(updateDanceStyle(id, shown)).rejects.toThrow("Choose a photo");
    expect(mocks.update).not.toHaveBeenCalled();
  });

  it("lets an editor prepare a hidden style but not show one or reorder", async () => {
    mocks.requireContentUser.mockResolvedValue(editor);
    mocks.findUniqueOrThrow.mockResolvedValue({ name: "Bollywood", websiteVisible: false });
    await updateDanceStyle(id, { ...shown, isVisible: false });
    expect(mocks.revalidatePublicSite).not.toHaveBeenCalled();
    await expect(updateDanceStyle(id, shown)).rejects.toThrow("Only a Content Owner");
    await expect(moveDanceStyle(id, "up")).rejects.toThrow("Only a Content Owner");
  });
});

describe("dance styles on the website", () => {
  const siteMedia = Object.fromEntries(
    builtInDanceStyles({}).map((style) => [`training-${style.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`, { src: `/${style.name}.jpg`, alt: style.name }]),
  );

  it("matches programs to the built-in styles by name", () => {
    expect(findBuiltInStyle("bollywood")?.name).toBe("Bollywood / Cinematic");
    expect(findBuiltInStyle("Semi-Classical")?.name).toBe("Semi Classical");
    expect(findBuiltInStyle("Kathak")).toBeUndefined();
    expect(findBuiltInStyle("")).toBeUndefined();
    expect(findBuiltInStyle("Bo")).toBeUndefined();
  });

  it("uses the built-in photo when a matching program has none, and leaves out incomplete programs", () => {
    const program = { name: "Bharatanatyam", websiteSummary: "S", websiteDescription: "D", websiteAudience: "", websitePhoto: null };
    expect(toPublicDanceStyle(program, siteMedia)).toMatchObject({ photo: { src: "/Bharatanatyam.jpg" }, audience: null });
    expect(toPublicDanceStyle({ ...program, name: "Kathak" }, siteMedia)).toBeNull();
    expect(toPublicDanceStyle({ ...program, websiteSummary: null }, siteMedia)).toBeNull();
  });
});
