import { getPublicHeroThemes, getPublicPageContent, getPublicProfiles } from "@/actions/public-content";
import { CtaLink } from "@/components/public/cta-link";
import { InstructorCards } from "@/components/public/instructor-cards";
import { JsonLd } from "@/components/public/json-ld";
import { PageHero } from "@/components/public/page-hero";
import { PageSection } from "@/components/public/page-section";
import { SectionHeading } from "@/components/public/section-heading";
import { pageHeroProps } from "@/lib/page-content";
import { breadcrumbJsonLd, instructorsJsonLd, jsonLdGraph, pageMetadata } from "@/lib/seo";

import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  title: "Instructors — Sreevidhya Vijayan & Varsha Vijayan",
  description:
    "Meet Sreevidhya Vijayan and Varsha Vijayan, co-founders and instructors of Malhaar Dance Company, trained in Bharatanatyam, Mohiniyattam, Kuchipudi, and cinematic dance.",
  path: "/instructors",
});

export default async function InstructorsPage() {
  const [profiles, heroThemes, pageContent] = await Promise.all([getPublicProfiles(), getPublicHeroThemes(), getPublicPageContent("instructors")]);

  return (
    <>
      <JsonLd
        data={jsonLdGraph(
          breadcrumbJsonLd([{ name: "Instructors", path: "/instructors" }]),
          ...instructorsJsonLd(profiles),
        )}
      />
      <PageHero theme={heroThemes.instructors} {...pageHeroProps(pageContent.hero)} />

      {profiles.length > 0 && (
        <PageSection>
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-10">
            <SectionHeading
              className="text-center"
              parts={[
                { text: "Our" },
                { text: "Founders" },
              ]}
            />
            <InstructorCards instructors={profiles} />
          </div>
        </PageSection>
      )}

      <PageSection tone="tint">
        <div className="flex flex-wrap justify-center gap-3">
          <CtaLink href="/training">Explore Training</CtaLink>
          <CtaLink href="/register" variant="outline">
            Register for Classes
          </CtaLink>
        </div>
      </PageSection>
    </>
  );
}
