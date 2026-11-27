import Image from "next/image";

import { getPublicHeroThemes, getPublicPageContent, getPublicSiteMedia } from "@/actions/public-content";
import { Link } from "@/components/Link";
import { CtaLink } from "@/components/public/cta-link";
import { JsonLd } from "@/components/public/json-ld";
import { PageHero } from "@/components/public/page-hero";
import { PageSection } from "@/components/public/page-section";
import { Paragraphs } from "@/components/public/paragraphs";
import { SectionHeading } from "@/components/public/section-heading";
import { pageHeroProps, toHeadingParts } from "@/lib/page-content";
import { ABOUT_PILLARS } from "@/lib/public-site";
import { breadcrumbJsonLd, jsonLdGraph, pageMetadata } from "@/lib/seo";

import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  title: "About Us — Our Story & Vision",
  description:
    "The story and vision of Malhaar Dance Company, an Indian dance company founded by sisters Sreevidhya Vijayan and Varsha Vijayan in the Chicagoland area.",
  path: "/about",
});

const BODY_CLASS = "font-public text-base leading-relaxed text-muted-foreground lg:text-lg";

export default async function AboutPage() {
  const [{ founders }, heroThemes, pageContent] = await Promise.all([getPublicSiteMedia(), getPublicHeroThemes(), getPublicPageContent("about")]);

  return (
    <>
      <JsonLd data={jsonLdGraph(breadcrumbJsonLd([{ name: "About", path: "/about" }]))} />
      <PageHero theme={heroThemes.about} {...pageHeroProps(pageContent.hero)} />

      <PageSection>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-full shadow-xl">
            <Image
              src={founders.src}
              alt={founders.alt}
              fill
              sizes="(min-width: 1024px) 28rem, 80vw"
              className="object-cover"
              style={{ objectPosition: founders.position }}
            />
          </div>
          <div className="flex flex-col gap-6">
            <SectionHeading parts={toHeadingParts(pageContent.story.heading)} />
            <Paragraphs text={pageContent.story.text} className={BODY_CLASS} />
          </div>
        </div>
      </PageSection>

      <PageSection tone="tint">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <SectionHeading parts={toHeadingParts(pageContent.vision.heading)} />
          <Paragraphs text={pageContent.vision.text} className={BODY_CLASS} />
        </div>
      </PageSection>

      <PageSection>
        <div className="flex flex-col items-center gap-10">
          <SectionHeading className="text-center" parts={toHeadingParts(pageContent.pillars.heading)} />
          <ul className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* The tiles' titles are editable; each keeps linking to its own page. */}
            {ABOUT_PILLARS.map((pillar, index) => (
              <li key={pillar.href}>
                <Link
                  href={pillar.href}
                  className="flex h-full items-center justify-center border border-primary/30 bg-card px-6 py-10 text-center font-public text-lg font-light tracking-wide text-foreground uppercase transition-colors hover:border-primary hover:text-primary"
                >
                  {pageContent.pillars.items[index]}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap justify-center gap-3">
            <CtaLink href="/instructors">Meet the Founders</CtaLink>
            <CtaLink href="/training" variant="outline">
              Explore Training
            </CtaLink>
          </div>
        </div>
      </PageSection>
    </>
  );
}
