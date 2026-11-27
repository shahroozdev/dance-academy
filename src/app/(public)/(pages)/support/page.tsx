import { getPublicHeroThemes, getPublicPageContent } from "@/actions/public-content";
import { CtaLink } from "@/components/public/cta-link";
import { JsonLd } from "@/components/public/json-ld";
import { PageHero } from "@/components/public/page-hero";
import { PageSection } from "@/components/public/page-section";
import { Paragraphs } from "@/components/public/paragraphs";
import { SectionHeading } from "@/components/public/section-heading";
import { pageHeroProps, toHeadingParts } from "@/lib/page-content";
import { inquiryHref } from "@/lib/public-site";
import { breadcrumbJsonLd, jsonLdGraph, pageMetadata } from "@/lib/seo";

import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  title: "Support, Sponsorship & Partnerships",
  description:
    "Support Malhaar Dance Company through sponsorship, festival sponsorship, partnerships, collaborations, community support, or volunteering.",
  path: "/support",
});

export default async function SupportPage() {
  const [heroThemes, pageContent] = await Promise.all([getPublicHeroThemes(), getPublicPageContent("support")]);
  return (
    <>
      <JsonLd data={jsonLdGraph(breadcrumbJsonLd([{ name: "Support", path: "/support" }]))} />
      <PageHero theme={heroThemes.support} {...pageHeroProps(pageContent.hero)} />

      <PageSection>
        <div className="flex flex-col items-center gap-10">
          <div className="flex max-w-3xl flex-col gap-4 text-center">
            <Paragraphs text={pageContent.body.text} className="font-public text-base leading-relaxed text-muted-foreground lg:text-lg" />
          </div>
          <CtaLink href={inquiryHref("Sponsorship")}>Contact Malhaar</CtaLink>
        </div>
      </PageSection>

      <PageSection tone="tint">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <SectionHeading parts={toHeadingParts(pageContent.involved.heading)} />
          <Paragraphs text={pageContent.involved.text} className="font-public text-base leading-relaxed text-muted-foreground lg:text-lg" />
          <CtaLink href={inquiryHref("Sponsorship")}>Contact Malhaar</CtaLink>
        </div>
      </PageSection>
    </>
  );
}
