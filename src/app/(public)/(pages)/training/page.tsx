import Image from "next/image";

import { getPublicDanceStyles, getPublicHeroThemes, getPublicPageContent } from "@/actions/public-content";
import { CtaLink } from "@/components/public/cta-link";
import { JsonLd } from "@/components/public/json-ld";
import { PageHero } from "@/components/public/page-hero";
import { PageSection } from "@/components/public/page-section";
import { Paragraphs } from "@/components/public/paragraphs";
import { SectionHeading } from "@/components/public/section-heading";
import { pageHeroProps, toHeadingParts } from "@/lib/page-content";
import { breadcrumbJsonLd, jsonLdGraph, pageMetadata, trainingJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  title: "Bharatanatyam, Mohiniyattam & Bollywood Dance Training",
  description:
    "Bharatanatyam, Mohiniyattam, and Bollywood/Cinematic dance training at Malhaar Dance Company in Wood Dale and Elgin, Illinois. Contact us for current class availability, levels, and schedules.",
  path: "/training",
});

const BODY_CLASS = "font-public text-base leading-relaxed text-muted-foreground lg:text-lg";

export default async function TrainingPage() {
  const [styles, heroThemes, pageContent] = await Promise.all([
    getPublicDanceStyles(),
    getPublicHeroThemes(),
    getPublicPageContent("training"),
  ]);

  return (
    <>
      <JsonLd data={jsonLdGraph(breadcrumbJsonLd([{ name: "Training", path: "/training" }]), trainingJsonLd(styles))} />
      <PageHero theme={heroThemes.training} {...pageHeroProps(pageContent.hero)} />

      {styles.map((style, index) => (
        <PageSection key={style.name} tone={index % 2 === 0 ? "plain" : "tint"}>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            {/* Alternate the photo side so the styles read as a rhythm, not a list. */}
            <div className={cn("relative aspect-4/3 overflow-hidden shadow-xl", index % 2 === 1 && "lg:order-last")}>
              <Image
                src={style.photo.src}
                alt={style.photo.alt}
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
                style={{ objectPosition: style.photo.position }}
              />
            </div>
            <div className="flex flex-col items-start gap-6">
              <h2 className="font-display text-3xl text-foreground italic sm:text-4xl">
                {style.name}
              </h2>
              {style.audience && (
                <p className="font-condensed text-sm tracking-widest text-primary uppercase">{style.audience}</p>
              )}
              <Paragraphs text={style.description} className={BODY_CLASS} />
              <CtaLink href="/register">Register for {style.name}</CtaLink>
            </div>
          </div>
        </PageSection>
      ))}

      <PageSection tone="tint">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <SectionHeading parts={toHeadingParts(pageContent.join.heading)} />
          <Paragraphs text={pageContent.join.text} className={BODY_CLASS} />
          <CtaLink href="/register">Register for Classes</CtaLink>
        </div>
      </PageSection>
    </>
  );
}
