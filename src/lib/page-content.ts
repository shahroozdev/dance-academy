import { PAGE_CONTENT_SCHEMAS } from "@/actions/content.schema";
import type { HeadingPart } from "@/components/public/section-heading";
import { DEFAULT_PAGE_CONTENT } from "@/lib/page-content-defaults";
import type { EditablePageKey, PageContentMap, PageHeroText } from "@/types/page-content";

export const EDITABLE_PAGES: Record<EditablePageKey, { label: string; path: string }> = {
  home: { label: "Home", path: "/" },
  about: { label: "About", path: "/about" },
  training: { label: "Training", path: "/training" },
  instructors: { label: "Instructors", path: "/instructors" },
  performances: { label: "Performances", path: "/performances" },
  ananta: { label: "Ananta Festival", path: "/ananta" },
  press: { label: "Press & Media", path: "/press" },
  support: { label: "Support", path: "/support" },
  careers: { label: "Careers", path: "/careers" },
  contact: { label: "Contact", path: "/contact" },
};

/**
 * Saved page wording merged over the defaults one section at a time, so a section that is missing
 * or no longer valid (e.g. saved before that section existed) falls back without losing the rest.
 */
export function readPageContent<K extends EditablePageKey>(key: K, stored: unknown): PageContentMap[K] {
  const saved = stored && typeof stored === "object" && !Array.isArray(stored) ? (stored as Record<string, unknown>) : {};
  const shape: Record<string, { safeParse: (value: unknown) => { success: boolean; data?: unknown } }> =
    PAGE_CONTENT_SCHEMAS[key].shape;
  const defaults = DEFAULT_PAGE_CONTENT[key] as Record<string, unknown>;
  return Object.fromEntries(
    Object.entries(shape).map(([section, schema]) => {
      const parsed = schema.safeParse(saved[section]);
      return [section, parsed.success ? parsed.data : defaults[section]];
    }),
  ) as PageContentMap[K];
}

/** A heading field's text as `SectionHeading` parts: each line becomes its own line on the website. */
export function toHeadingParts(heading: string): HeadingPart[] {
  const lines = heading
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  return lines.map((text, index) => ({ text, breakAfter: index < lines.length - 1 }));
}

/** A text field's paragraphs: a blank line starts a new one. */
export const toParagraphs = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

/** A one-per-line list field's items. */
export const toLines = (items: string) =>
  items
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

/** `PageHero` props from saved hero text. */
export function pageHeroProps({ eyebrow, heading, lead }: PageHeroText) {
  return { eyebrow, heading: toHeadingParts(heading), lead: lead || undefined };
}
