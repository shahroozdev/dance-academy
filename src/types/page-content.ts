/** The public pages whose wording a Content Owner can edit in the portal's Page Text section. */
export const EDITABLE_PAGE_KEYS = [
  "home",
  "about",
  "training",
  "instructors",
  "performances",
  "ananta",
  "press",
  "support",
  "careers",
  "contact",
] as const;
export type EditablePageKey = (typeof EDITABLE_PAGE_KEYS)[number];

/**
 * The opening band of an inner page. In every heading field each line starts a new line on the
 * website; in every text field a blank line starts a new paragraph.
 */
export type PageHeroText = { eyebrow: string; heading: string; lead: string };

/** A heading with the text under it. An empty `text` shows the heading alone. */
export type TextSection = { heading: string; text: string };
/** Text with no heading of its own. Empty text shows nothing. */
export type TextOnly = { text: string };
export type HeadingOnly = { heading: string };
/** A list of short labels (e.g. tiles), one per line. */
export type LineList = { items: string };

type HeroOnly = { hero: PageHeroText };

/** Everything editable on each page. Each top-level key is a section, read and defaulted on its own. */
export type PageContentMap = {
  home: {
    hero: Omit<PageHeroText, "lead">;
    about: TextSection;
    training: TextSection;
    instructors: TextSection;
    performances: TextSection;
    ananta: TextSection;
    press: TextSection;
    support: TextSection;
    careers: TextSection;
    contact: TextSection;
  };
  about: HeroOnly & { story: TextSection; vision: TextSection; pillars: { heading: string; items: string[] } };
  training: HeroOnly & { join: TextSection };
  instructors: HeroOnly;
  performances: HeroOnly & { intro: TextOnly; kinds: LineList; invite: TextSection };
  /** Each festival year's page. Its heading and dates come from the festival itself. */
  ananta: {
    intro: TextOnly;
    about: TextSection;
    highlights: HeadingOnly;
    artists: HeadingOnly;
    sponsors: TextSection;
    contact: TextSection;
    future: TextSection;
  };
  press: HeroOnly & { kinds: LineList; inquiries: TextSection };
  support: HeroOnly & { body: TextOnly; involved: TextSection };
  careers: HeroOnly & { noOpenings: TextOnly; apply: TextSection };
  contact: HeroOnly;
};
export type PageContent<K extends EditablePageKey = EditablePageKey> = PageContentMap[K];

/** One group of fields on a page's editing screen. `name` is the field's path in that page's content. */
export type PageEditorSection = {
  title: string;
  description?: string;
  fields: { name: string; label: string; multiline?: boolean; required?: boolean }[];
};

export type ContentPageSummary = {
  key: EditablePageKey;
  label: string;
  path: string;
  /** The page's main heading, for the list. */
  headingPreview: string;
  content: PageContent;
  isSaved: boolean;
  updatedAt: Date | null;
  updatedByName: string | null;
};

export type ContentPageDetail = ContentPageSummary & { defaults: PageContent };
