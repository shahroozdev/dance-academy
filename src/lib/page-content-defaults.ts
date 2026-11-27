import {
  ABOUT_INTRO,
  ABOUT_PILLARS,
  ABOUT_STORY,
  ABOUT_VISION,
  ANANTA_FUTURE,
  ANANTA_INTRO,
  CAREERS_INTRO,
  PERFORMANCE_KINDS,
  PERFORMANCES_INTRO,
  PRESS_INTRO,
  PRESS_KINDS,
  SITE_LOCATION_LINE,
  SITE_LOCATIONS,
  SITE_NAME,
  SUPPORT_INTRO,
  TRAINING_AVAILABILITY,
  TRAINING_INTRO,
} from "@/lib/public-site";
import type { PageContentMap } from "@/types/page-content";

// The wording that ships with the site, shown until a Content Owner saves their own. Headings use
// a new line where the website breaks the line; text uses a blank line between paragraphs.

const CONTACT_LEAD = "Interested in joining Malhaar, booking a performance, or supporting our work?";

export const DEFAULT_PAGE_CONTENT: PageContentMap = {
  home: {
    hero: { eyebrow: `${SITE_NAME} · ${SITE_LOCATION_LINE}`, heading: "Rooted in Tradition,\nalive in Expression" },
    about: {
      heading: "A shared Journey in dance,\nfrom Oman to Chicago",
      text: `${ABOUT_STORY[2]}\n\nFounded by sisters Sreevidhya Vijayan and Varsha Vijayan, whose shared journey in dance began at a young age in Oman.`,
    },
    training: {
      heading: "Dance Training at Malhaar",
      text: "Our training develops strong foundations, musicality, expression, discipline, stage confidence, and an understanding of the art form.",
    },
    instructors: { heading: "Meet the Founders & instructors", text: "" },
    performances: { heading: "From training to the Stage", text: PERFORMANCES_INTRO[0] },
    ananta: { heading: "Malhaar\nAnanta\nArts Festival", text: ANANTA_INTRO[0] },
    press: {
      heading: "Malhaar in the Press & media",
      text: `${SITE_NAME}’s journey continues to grow through performances, collaborations, cultural initiatives, and engagement with the wider arts community.`,
    },
    support: { heading: "Help keep the Arts thriving", text: SUPPORT_INTRO[0] },
    careers: { heading: "Join our Team", text: CAREERS_INTRO },
    contact: { heading: "Get in Touch", text: `${CONTACT_LEAD} Send us a message.` },
  },
  about: {
    hero: { eyebrow: "About Malhaar Dance Company", heading: "A shared Journey in dance", lead: ABOUT_INTRO },
    story: { heading: "Our Story", text: ABOUT_STORY.join("\n\n") },
    vision: { heading: "Our Vision", text: ABOUT_VISION },
    pillars: { heading: "What Malhaar brings together", items: ABOUT_PILLARS.map((pillar) => pillar.title) },
  },
  training: {
    hero: { eyebrow: "Dance Training", heading: "More than Choreography", lead: TRAINING_INTRO },
    join: { heading: `Join us in ${SITE_LOCATIONS.join(" & ")}`, text: TRAINING_AVAILABILITY },
  },
  instructors: {
    hero: {
      eyebrow: "Instructors & Artistic Team",
      heading: "Meet the Founders & instructors",
      lead: "Malhaar is led by two sisters whose training and performance experience spans Indian classical, contemporary, and cinematic dance.",
    },
  },
  performances: {
    hero: { eyebrow: "Performances", heading: "From training to the Stage", lead: PERFORMANCES_INTRO[0] },
    intro: { text: PERFORMANCES_INTRO[1] },
    kinds: { items: PERFORMANCE_KINDS.join("\n") },
    invite: {
      heading: "Invite Malhaar to perform",
      text: "For performance bookings, cultural programs, and collaborations, send us a message.",
    },
  },
  ananta: {
    intro: { text: ANANTA_INTRO[0] },
    about: { heading: "About the Festival", text: ANANTA_INTRO.slice(1).join("\n\n") },
    highlights: { heading: "Festival Highlights" },
    artists: { heading: "Featured Artists" },
    sponsors: {
      heading: "Sponsors & Supporters",
      text: "Help bring distinguished artists and live music to our community by supporting the festival.",
    },
    contact: { heading: "Festival Contact", text: "For questions about the festival, artists, or media, write to us." },
    future: { heading: "More than a single event", text: ANANTA_FUTURE },
  },
  press: {
    hero: { eyebrow: "Press & Media", heading: "Malhaar in the Press & media", lead: PRESS_INTRO },
    kinds: { items: PRESS_KINDS.join("\n") },
    inquiries: { heading: "Media & press Inquiries", text: "" },
  },
  support: {
    hero: { eyebrow: "Support Malhaar", heading: "Help keep the Arts thriving", lead: SUPPORT_INTRO[0] },
    body: { text: SUPPORT_INTRO[1] },
    involved: { heading: "Get Involved", text: "" },
  },
  careers: {
    hero: { eyebrow: "Careers", heading: "Join our Team", lead: CAREERS_INTRO },
    noOpenings: { text: "There are no open positions right now. You are welcome to send a general application below." },
    apply: { heading: "Apply to Malhaar", text: "" },
  },
  contact: {
    hero: {
      eyebrow: "Contact Malhaar Dance Company",
      heading: "Get in Touch",
      lead: `${CONTACT_LEAD} Send us a message and we will reply by email.`,
    },
  },
};
