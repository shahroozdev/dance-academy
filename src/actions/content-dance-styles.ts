"use server";

import { requireContentUser } from "@/actions/content-access";
import { assertAssetKinds, recordContentAudit, revalidatePublicSite } from "@/actions/content-service";
import { danceStyleSchema, type DanceStyleInput } from "@/actions/content.schema";
import { idSchema } from "@/actions/validation.schema";
import { builtInStyleText, findBuiltInStyle } from "@/lib/dance-styles";
import { db } from "@/lib/db";
import type { ContentActor } from "@/types/content";

// Dance styles are Studio Admin's dance programs. Their name and whether they are offered stay in
// Studio Admin; this screen only decides how each one appears on the website.

const STYLE_PATHS = ["/training", "/contact"];
const STYLE_ORDER = [{ websiteSortOrder: "asc" as const }, { name: "asc" as const }];

export async function getContentDanceStyles() {
  await requireContentUser();
  const programs = await db.danceProgram.findMany({
    orderBy: STYLE_ORDER,
    select: {
      id: true,
      name: true,
      isActive: true,
      websiteVisible: true,
      websiteSummary: true,
      websitePhotoId: true,
      updatedAt: true,
    },
  });
  return programs.map(({ websiteSummary, websitePhotoId, ...program }) => ({
    ...program,
    hasDetails: !!websiteSummary,
    hasPhoto: !!websitePhotoId || !!findBuiltInStyle(program.name),
  }));
}

/**
 * One program's website details as form values. A program not yet described starts with the
 * wording of the built-in style it matches (`isPrefilled`), which is only saved when the user saves.
 */
export async function getContentDanceStyleById(id: string) {
  await requireContentUser();
  const program = await db.danceProgram.findUniqueOrThrow({
    where: { id: idSchema.parse(id) },
    select: {
      id: true,
      name: true,
      isActive: true,
      websiteVisible: true,
      websiteSummary: true,
      websiteDescription: true,
      websiteAudience: true,
      websitePhotoId: true,
    },
  });
  const builtIn = builtInStyleText(program.name);
  const isPrefilled = program.websiteSummary === null && program.websiteDescription === null && !!builtIn.summary;
  const values: DanceStyleInput = {
    summary: program.websiteSummary ?? builtIn.summary,
    description: program.websiteDescription ?? builtIn.description,
    audience: program.websiteAudience ?? builtIn.audience,
    photoId: program.websitePhotoId ?? "",
    isVisible: program.websiteVisible,
  };
  return {
    id: program.id,
    name: program.name,
    isActive: program.isActive,
    isVisible: program.websiteVisible,
    isPrefilled,
    hasBuiltInPhoto: !!findBuiltInStyle(program.name),
    values,
  };
}

/** Showing a style on the website is a publishing decision, so it is the owner's alone. */
function assertVisibilityAllowed(user: ContentActor, wasVisible: boolean, willBeVisible: boolean) {
  if (user.role !== "OWNER" && (wasVisible || willBeVisible)) {
    throw new Error("Only a Content Owner can change a dance style that is shown on the website.");
  }
}

export async function updateDanceStyle(id: string, data: DanceStyleInput) {
  const user = await requireContentUser();
  id = idSchema.parse(id);
  data = danceStyleSchema.parse(data);

  const existing = await db.danceProgram.findUniqueOrThrow({ where: { id }, select: { name: true, websiteVisible: true } });
  assertVisibilityAllowed(user, existing.websiteVisible, data.isVisible);
  if (data.isVisible && !data.photoId && !findBuiltInStyle(existing.name)) {
    throw new Error("Choose a photo before showing this style on the website.");
  }
  await assertAssetKinds(data.photoId ? [{ assetId: data.photoId, kind: "IMAGE", label: "The style photo" }] : []);

  await db.danceProgram.update({
    where: { id },
    data: {
      websiteSummary: data.summary,
      websiteDescription: data.description,
      websiteAudience: data.audience || null,
      websitePhotoId: data.photoId || null,
      websiteVisible: data.isVisible,
    },
  });
  await recordContentAudit(user, {
    action: "updated",
    entityType: "danceStyle",
    entityId: id,
    summary: `Updated the ${existing.name} dance style (${data.isVisible ? "shown on" : "hidden from"} the website).`,
  });
  if (existing.websiteVisible || data.isVisible) revalidatePublicSite(STYLE_PATHS);
  return { id };
}

/** Moves a style one place earlier or later in the order shown on the website. */
export async function moveDanceStyle(id: string, direction: "up" | "down") {
  const user = await requireContentUser();
  if (user.role !== "OWNER") throw new Error("Only a Content Owner can reorder dance styles.");
  id = idSchema.parse(id);

  const programs = await db.danceProgram.findMany({ orderBy: STYLE_ORDER, select: { id: true } });
  const from = programs.findIndex((program) => program.id === id);
  const to = direction === "up" ? from - 1 : from + 1;
  if (from < 0 || to < 0 || to >= programs.length) return { id };

  [programs[from], programs[to]] = [programs[to], programs[from]];
  await db.$transaction(
    programs.map((program, websiteSortOrder) =>
      db.danceProgram.update({ where: { id: program.id }, data: { websiteSortOrder } }),
    ),
  );
  revalidatePublicSite(STYLE_PATHS);
  return { id };
}
