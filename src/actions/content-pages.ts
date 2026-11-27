"use server";

import { requireContentOwner, requireContentUser } from "@/actions/content-access";
import { recordContentAudit, revalidatePublicSite, revalidateWholePublicSite } from "@/actions/content-service";
import { editablePageKeySchema, PAGE_CONTENT_SCHEMAS } from "@/actions/content.schema";
import { db } from "@/lib/db";
import { EDITABLE_PAGES, readPageContent } from "@/lib/page-content";
import { DEFAULT_PAGE_CONTENT } from "@/lib/page-content-defaults";
import {
  EDITABLE_PAGE_KEYS,
  type ContentPageDetail,
  type ContentPageSummary,
  type EditablePageKey,
  type PageContent,
} from "@/types/page-content";

type SavedPage = {
  pageKey: string;
  content: unknown;
  updatedAt: Date;
  updatedByName: string | null;
};

function toSummary(key: EditablePageKey, saved: SavedPage | undefined): ContentPageSummary {
  const content = saved ? readPageContent(key, saved.content) : DEFAULT_PAGE_CONTENT[key];
  return {
    key,
    ...EDITABLE_PAGES[key],
    // Each festival year's page takes its heading from the festival itself.
    headingPreview: "hero" in content ? content.hero.heading.replace(/\s*\n\s*/g, " ") : "Set by each festival",
    content,
    isSaved: !!saved,
    updatedAt: saved?.updatedAt ?? null,
    updatedByName: saved?.updatedByName ?? null,
  };
}

/** Saved rows, or none while the additive migration has not reached this database (the portal still opens). */
async function readSavedPages(where?: { pageKey: EditablePageKey }): Promise<SavedPage[]> {
  try {
    return await db.pageContent.findMany({ where });
  } catch {
    return [];
  }
}

/** Every editable public page with its current wording. */
export async function getContentPages(): Promise<ContentPageSummary[]> {
  await requireContentUser();
  const saved = await readSavedPages();
  return EDITABLE_PAGE_KEYS.map((key) => toSummary(key, saved.find((page) => page.pageKey === key)));
}

/** One page's current wording plus the original wording (for "Restore original wording"). */
export async function getContentPage(key: string): Promise<ContentPageDetail | null> {
  await requireContentUser();
  const parsed = editablePageKeySchema.safeParse(key);
  if (!parsed.success) return null;
  const [saved] = await readSavedPages({ pageKey: parsed.data });
  return { ...toSummary(parsed.data, saved), defaults: DEFAULT_PAGE_CONTENT[parsed.data] };
}

/** Saves a page's wording; it goes live straight away, so only a Content Owner may do it. */
export async function updatePageContent(key: EditablePageKey, data: PageContent) {
  const user = await requireContentOwner();
  const pageKey = editablePageKeySchema.parse(key);
  const content = PAGE_CONTENT_SCHEMAS[pageKey].parse(data);

  await db.pageContent.upsert({
    where: { pageKey },
    create: { pageKey, content, updatedByName: user.name },
    update: { content, updatedByName: user.name },
  });
  await recordContentAudit(user, {
    action: "updated",
    entityType: "page",
    entityId: pageKey,
    summary: `Updated the ${EDITABLE_PAGES[pageKey].label} page text.`,
  });
  // The Ananta text is on every festival year's page (/ananta/<year>), so refresh them all.
  if (pageKey === "ananta") revalidateWholePublicSite();
  else revalidatePublicSite([EDITABLE_PAGES[pageKey].path]);
  return { saved: true };
}
