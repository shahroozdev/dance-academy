import type { EditablePageKey, PageEditorSection } from "@/types/page-content";

// What each page's editing screen in the Content Portal shows, in page order. Field names match the
// page's schema in PAGE_CONTENT_SCHEMAS.

const HEADING_HINT = "In a heading, each new line starts a new line on the website.";
const PARAGRAPH_HINT = "Leave a blank line to start a new paragraph.";
const TEXT_HINT = `In the text: ${PARAGRAPH_HINT.toLowerCase()} Empty text shows the heading alone.`;

const heroSection: PageEditorSection = {
  title: "Top of the page",
  description: `${HEADING_HINT} Leave the introduction empty to hide it.`,
  fields: [
    { name: "hero.eyebrow", label: "Small label above the heading", required: true },
    { name: "hero.heading", label: "Heading", multiline: true, required: true },
    { name: "hero.lead", label: "Introduction", multiline: true },
  ],
};

const textSection = (key: string, title: string): PageEditorSection => ({
  title,
  description: `${HEADING_HINT} ${TEXT_HINT}`,
  fields: [
    { name: `${key}.heading`, label: "Heading", multiline: true, required: true },
    { name: `${key}.text`, label: "Text", multiline: true },
  ],
});

const textOnlySection = (key: string, title: string, label: string): PageEditorSection => ({
  title,
  description: `${PARAGRAPH_HINT} Leave it empty to hide it.`,
  fields: [{ name: `${key}.text`, label, multiline: true }],
});

const headingOnlySection = (key: string, title: string): PageEditorSection => ({
  title,
  description: HEADING_HINT,
  fields: [{ name: `${key}.heading`, label: "Heading", multiline: true, required: true }],
});

const listSection = (key: string, title: string): PageEditorSection => ({
  title,
  description: "One per line; each line is shown as its own tile. Leave it empty to hide the tiles.",
  fields: [{ name: `${key}.items`, label: "Tiles", multiline: true }],
});

const HERO_ONLY = [heroSection];

export const PAGE_EDITOR_SECTIONS: Record<EditablePageKey, PageEditorSection[]> = {
  home: [
    {
      title: "Top of the page",
      description: `${HEADING_HINT} The introduction under this heading is changed in Website Settings.`,
      fields: [
        { name: "hero.eyebrow", label: "Small label above the heading", required: true },
        { name: "hero.heading", label: "Heading", multiline: true, required: true },
      ],
    },
    textSection("about", "About Malhaar"),
    textSection("training", "Training"),
    textSection("instructors", "Instructors"),
    textSection("performances", "Performances"),
    {
      ...textSection("ananta", "Ananta Arts Festival"),
      description: `${HEADING_HINT} The latest festival's year is added under the heading. ${TEXT_HINT}`,
    },
    textSection("press", "Press & Media"),
    textSection("support", "Support"),
    { ...textSection("careers", "Careers"), title: "Careers (shown only while a job opening is published)" },
    textSection("contact", "Contact"),
  ],
  about: [
    heroSection,
    textSection("story", "Our Story"),
    textSection("vision", "Our Vision"),
    {
      title: "What Malhaar brings together",
      description: `${HEADING_HINT} Each tile keeps linking to the same page.`,
      fields: [
        { name: "pillars.heading", label: "Heading", multiline: true, required: true },
        { name: "pillars.items.0", label: "Tile 1 (links to Training)", required: true },
        { name: "pillars.items.1", label: "Tile 2 (links to Performances)", required: true },
        { name: "pillars.items.2", label: "Tile 3 (links to Ananta Festival)", required: true },
        { name: "pillars.items.3", label: "Tile 4 (links to Support)", required: true },
      ],
    },
  ],
  training: [heroSection, textSection("join", "Closing section")],
  instructors: HERO_ONLY,
  performances: [
    heroSection,
    textOnlySection("intro", "Introduction under the top of the page", "Text"),
    listSection("kinds", "Kinds of performances"),
    textSection("invite", "Invite Malhaar to perform"),
  ],
  ananta: [
    {
      ...textOnlySection("intro", "Top of every festival year's page", "Introduction"),
      description: `The heading, dates, venue, and artists come from each festival in Festivals. ${PARAGRAPH_HINT}`,
    },
    textSection("about", "About the Festival"),
    headingOnlySection("highlights", "Festival Highlights (shown when a festival has posters, photos, or videos)"),
    headingOnlySection("artists", "Featured Artists"),
    textSection("sponsors", "Sponsors box"),
    textSection("contact", "Festival contact box"),
    textSection("future", "Closing section"),
  ],
  press: [heroSection, listSection("kinds", "Kinds of coverage (also on the home page)"), textSection("inquiries", "Media inquiries")],
  support: [heroSection, textOnlySection("body", "Introduction under the top of the page", "Text"), textSection("involved", "Get Involved")],
  careers: [
    heroSection,
    textOnlySection("noOpenings", "Message when no position is open", "Message"),
    textSection("apply", "Application form"),
  ],
  contact: HERO_ONLY,
};
