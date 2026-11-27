import { z } from "zod";

import { CONTENT_ENTITIES } from "@/types/content";
import { EDITABLE_PAGE_KEYS, type EditablePageKey, type PageContentMap } from "@/types/page-content";
import { HERO_THEME_KEYS } from "@/types/site-appearance";

// Validation for everything the Content Portal saves. Form fields are plain strings (an empty
// string means "not provided"), so the same schema drives the form and the server action.

const text = (label: string, max: number) => z.string().trim().min(1, `${label} is required`).max(max);
const optionalText = (max: number) => z.string().trim().max(max);

export const linkSchema = z
  .string()
  .trim()
  .max(2000)
  .refine((value) => /^https?:\/\/\S+$/i.test(value), "Enter a full link starting with https://");
const optionalLinkSchema = linkSchema.or(z.literal(""));

const assetIdSchema = z.string().trim().min(1, "Choose a file from the Media Library").max(200);

const dateInput = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date");
const optionalDateInput = dateInput.or(z.literal(""));

export const contentEntitySchema = z.enum(CONTENT_ENTITIES);
export const contentStatusSchema = z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]);
export const mediaKindSchema = z.enum(["IMAGE", "VIDEO", "DOCUMENT"]);

// ---------- Festivals ----------

export const FESTIVAL_MEDIA_ROLES = ["POSTER", "GALLERY", "VIDEO", "SPONSOR"] as const;

export const festivalSchema = z.object({
  year: z.string().regex(/^\d{4}$/, "Enter a four-digit year"),
  label: text("Edition label", 120),
  eventDate: dateInput,
  startTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Enter a time such as 15:00"),
  venueName: text("Venue name", 200),
  venueTown: text("Town", 120),
  venueRegion: text("State", 60),
  venueStreet: optionalText(200),
  venuePostalCode: optionalText(20),
  summary: text("Summary", 2000),
  ticketUrl: optionalLinkSchema,
  artists: z
    .array(
      z.object({
        name: text("Artist name", 200),
        artForm: text("Art form", 120),
        biography: optionalText(5000),
        photoId: z.string(),
      }),
    )
    .max(40),
  media: z
    .array(
      z.object({
        assetId: assetIdSchema,
        role: z.enum(FESTIVAL_MEDIA_ROLES),
        caption: optionalText(300),
        linkUrl: optionalLinkSchema,
      }),
    )
    .max(80),
});
export type FestivalInput = z.infer<typeof festivalSchema>;

// ---------- Performances ----------

export const performanceSchema = z.object({
  title: text("Title", 200),
  slug: z
    .string()
    .trim()
    .max(80)
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens")
    .or(z.literal("")),
  eventDate: optionalDateInput,
  venue: optionalText(200),
  summary: text("Summary", 600),
  description: optionalText(10000),
  coverId: z.string(),
  videoUrl: optionalLinkSchema,
  externalUrl: optionalLinkSchema,
  media: z.array(z.object({ assetId: assetIdSchema, caption: optionalText(300) })).max(80),
});
export type PerformanceInput = z.infer<typeof performanceSchema>;

// ---------- Press & media ----------

export const PRESS_ITEM_KINDS = ["COVERAGE", "INTERVIEW", "FEATURE", "VIDEO", "APPEARANCE"] as const;

export const pressItemSchema = z.object({
  title: text("Title", 300),
  outlet: optionalText(200),
  kind: z.enum(PRESS_ITEM_KINDS),
  publishedOn: optionalDateInput,
  excerpt: optionalText(2000),
  externalUrl: optionalLinkSchema,
  imageId: z.string(),
  documentId: z.string(),
});
export type PressItemInput = z.infer<typeof pressItemSchema>;

// ---------- Job openings ----------

export const jobOpeningSchema = z.object({
  title: text("Position title", 200),
  location: optionalText(200),
  employmentType: optionalText(100),
  description: text("Description", 10000),
  applyUrl: optionalLinkSchema,
});
export type JobOpeningInput = z.infer<typeof jobOpeningSchema>;

// ---------- Media library ----------

const focalPercent = z
  .string()
  .regex(/^\d{1,3}$/, "Enter a number from 0 to 100")
  .refine((value) => Number(value) <= 100, "Enter a number from 0 to 100");

export const mediaDetailsSchema = z.object({
  title: text("Title", 200),
  altText: optionalText(400),
  attribution: optionalText(200),
  focalX: focalPercent,
  focalY: focalPercent,
});
export type MediaDetailsInput = z.infer<typeof mediaDetailsSchema>;

export const mediaLinkSchema = z.object({
  kind: z.enum(["VIDEO", "DOCUMENT"]),
  title: text("Title", 200),
  url: linkSchema,
});
export type MediaLinkInput = z.infer<typeof mediaLinkSchema>;

/** What the browser reports after sending a file straight to Cloudinary. */
export const mediaUploadReceiptSchema = z.object({
  kind: z.enum(["IMAGE", "VIDEO"]),
  publicId: z.string().min(1).max(300),
  version: z.number().int().positive(),
  signature: z.string().regex(/^[a-f0-9]{40}$/),
  format: z.string().regex(/^[a-z0-9]{2,5}$/),
  bytes: z.number().int().positive(),
  title: text("Title", 200),
  altText: optionalText(400),
});
export type MediaUploadReceiptInput = z.infer<typeof mediaUploadReceiptSchema>;

export const uploadKindSchema = z.enum(["IMAGE", "VIDEO"]);

export const mediaListSchema = z.object({ kind: mediaKindSchema.optional(), search: z.string().max(200).optional() }).strict();

// ---------- Public profiles ----------

export const profileSchema = z.object({
  name: text("Name", 200),
  title: text("Title", 200),
  summary: text("Short summary", 600),
  biography: text("Biography", 10000),
  /** One specialization per line or separated by commas. */
  specializations: optionalText(600),
  photoId: z.string(),
  isVisible: z.boolean(),
});
export type ProfileInput = z.infer<typeof profileSchema>;

// ---------- Dance styles (Studio Admin's programs, as shown on the website) ----------

export const danceStyleSchema = z
  .object({
    summary: optionalText(400),
    description: optionalText(4000),
    audience: optionalText(60),
    photoId: z.string(),
    isVisible: z.boolean(),
  })
  .superRefine((style, ctx) => {
    if (!style.isVisible) return;
    if (!style.summary) ctx.addIssue({ code: "custom", path: ["summary"], message: "Write a short summary before showing this style" });
    if (!style.description) {
      ctx.addIssue({ code: "custom", path: ["description"], message: "Write the Training page text before showing this style" });
    }
  });
export type DanceStyleInput = z.infer<typeof danceStyleSchema>;

// ---------- Website settings ----------

const heroThemeSchema = z.enum(HERO_THEME_KEYS);
export const heroThemesSchema = z.object({
  about: heroThemeSchema,
  training: heroThemeSchema,
  instructors: heroThemeSchema,
  performances: heroThemeSchema,
  festival: heroThemeSchema,
  press: heroThemeSchema,
  support: heroThemeSchema,
  careers: heroThemeSchema,
  contact: heroThemeSchema,
});

export const websiteSettingsSchema = z.object({
  contactEmail: z.email("Enter a valid email address").trim().toLowerCase(),
  contactPhone: text("Phone number", 40),
  whatsappUrl: optionalLinkSchema,
  facebookUrl: optionalLinkSchema,
  instagramUrl: optionalLinkSchema,
  seoDescription: text("Search description", 320),
  homeIntro: text("Home page introduction", 600),
  heroThemes: heroThemesSchema,
});
export type WebsiteSettingsInput = z.infer<typeof websiteSettingsSchema>;

// ---------- Page text ----------

export const editablePageKeySchema = z.enum(EDITABLE_PAGE_KEYS);

const pageHeroTextSchema = z.object({
  eyebrow: text("Small label", 120),
  heading: text("Heading", 200),
  lead: optionalText(800),
});
const textSectionSchema = z.object({ heading: text("Heading", 200), text: optionalText(3000) });
const heroOnlySchema = z.object({ hero: pageHeroTextSchema });
const textOnlySchema = z.object({ text: optionalText(3000) });
const headingOnlySchema = z.object({ heading: text("Heading", 200) });
const lineListSchema = z.object({ items: optionalText(1000) });

/** One schema per editable page; each top-level key is a section that is checked and defaulted on its own. */
export const PAGE_CONTENT_SCHEMAS = {
  home: z.object({
    hero: pageHeroTextSchema.omit({ lead: true }),
    about: textSectionSchema,
    training: textSectionSchema,
    instructors: textSectionSchema,
    performances: textSectionSchema,
    ananta: textSectionSchema,
    press: textSectionSchema,
    support: textSectionSchema,
    careers: textSectionSchema,
    contact: textSectionSchema,
  }),
  about: z.object({
    hero: pageHeroTextSchema,
    story: textSectionSchema,
    vision: textSectionSchema,
    pillars: z.object({ heading: text("Heading", 200), items: z.array(text("Tile title", 80)).length(4) }),
  }),
  training: z.object({ hero: pageHeroTextSchema, join: textSectionSchema }),
  instructors: heroOnlySchema,
  performances: z.object({ hero: pageHeroTextSchema, intro: textOnlySchema, kinds: lineListSchema, invite: textSectionSchema }),
  ananta: z.object({
    intro: textOnlySchema,
    about: textSectionSchema,
    highlights: headingOnlySchema,
    artists: headingOnlySchema,
    sponsors: textSectionSchema,
    contact: textSectionSchema,
    future: textSectionSchema,
  }),
  press: z.object({ hero: pageHeroTextSchema, kinds: lineListSchema, inquiries: textSectionSchema }),
  support: z.object({ hero: pageHeroTextSchema, body: textOnlySchema, involved: textSectionSchema }),
  careers: z.object({ hero: pageHeroTextSchema, noOpenings: textOnlySchema, apply: textSectionSchema }),
  contact: heroOnlySchema,
} satisfies { [K in EditablePageKey]: z.ZodType<PageContentMap[K]> };

// ---------- Content users ----------

const passwordSchema = z.string().min(10, "Use at least 10 characters").max(200);
const contentRoleSchema = z.enum(["OWNER", "EDITOR"]);

export const contentUserCreateSchema = z.object({
  name: text("Name", 200),
  email: z.email("Enter a valid email address").trim().toLowerCase(),
  role: contentRoleSchema,
  password: passwordSchema,
});
export type ContentUserCreateInput = z.infer<typeof contentUserCreateSchema>;

export const contentUserUpdateSchema = z.object({
  name: text("Name", 200),
  role: contentRoleSchema,
  isActive: z.boolean(),
});
export type ContentUserUpdateInput = z.infer<typeof contentUserUpdateSchema>;

export const contentPasswordSchema = z.object({ password: passwordSchema });
export type ContentPasswordInput = z.infer<typeof contentPasswordSchema>;
