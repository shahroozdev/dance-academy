import { TRAINING_PROGRAMS } from "@/lib/public-site";
import { trainingSlot } from "@/lib/site-media";
import type { PublicDanceStyle, PublicImage, PublicSiteMedia } from "@/types/content";

// The website's dance styles are Studio Admin's dance programs, presented through the Content
// Portal's Dance Styles screen. The four styles that shipped with the site (TRAINING_PROGRAMS) are
// the fallback while no program is shown on the website, the wording a matching program starts
// with, and — through their Website Settings photo places — the photo of a matching program that
// has none of its own.

type BuiltInStyle = (typeof TRAINING_PROGRAMS)[number];

const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");

/** The built-in style a program stands for, matched by name ("Bollywood" matches "Bollywood / Cinematic"). */
export function findBuiltInStyle(programName: string): BuiltInStyle | undefined {
  const name = normalize(programName);
  if (!name) return undefined;
  // A shortened name only counts once it is long enough not to match by accident (e.g. "B").
  return TRAINING_PROGRAMS.find(
    (style) =>
      [style.name, style.interest].some((value) => normalize(value) === name) ||
      (name.length >= 4 && normalize(style.name).startsWith(name)),
  );
}

/** The Website Settings photo of the built-in style matching this program, if there is one. */
export function builtInStylePhoto(programName: string, siteMedia: PublicSiteMedia): PublicImage | null {
  const builtIn = findBuiltInStyle(programName);
  return (builtIn && siteMedia[trainingSlot(builtIn.name)]) || null;
}

/** The wording a program's Dance Style starts with: the built-in style's, when its name matches one. */
export function builtInStyleText(programName: string) {
  const builtIn = findBuiltInStyle(programName);
  return {
    summary: builtIn?.summary ?? "",
    description: builtIn?.description ?? "",
    audience: builtIn && "audience" in builtIn ? builtIn.audience : "",
  };
}

/** What the website shows while no program is shown on the website. */
export const builtInDanceStyles = (siteMedia: PublicSiteMedia): PublicDanceStyle[] =>
  TRAINING_PROGRAMS.map((style) => ({
    name: style.name,
    summary: style.summary,
    description: style.description,
    audience: "audience" in style ? style.audience : null,
    photo: siteMedia[trainingSlot(style.name)],
  }));

type ProgramForWebsite = {
  name: string;
  websiteSummary: string | null;
  websiteDescription: string | null;
  websiteAudience: string | null;
  websitePhoto: PublicImage | null;
};

/** A program as a website style, or null when it lacks the text or photo the pages need. */
export function toPublicDanceStyle(program: ProgramForWebsite, siteMedia: PublicSiteMedia): PublicDanceStyle | null {
  const photo = program.websitePhoto ?? builtInStylePhoto(program.name, siteMedia);
  if (!photo || !program.websiteSummary || !program.websiteDescription) return null;
  return {
    name: program.name,
    summary: program.websiteSummary,
    description: program.websiteDescription,
    audience: program.websiteAudience || null,
    photo,
  };
}
