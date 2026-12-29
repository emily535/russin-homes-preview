import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ExploreLinks } from "@/components/ExploreLinks";
import { FinalCTA } from "@/components/FinalCTA";
import { HomesiteFilters } from "@/components/HomesiteFilters";
import { SectionHeader } from "@/components/SectionHeader";
import { pageMetadata } from "@/data/metadata";
import { assets, locations } from "@/data/site";
import { Breadcrumb } from "@/components/Breadcrumb";
export const metadata: Metadata = pageMetadata(
  "Homes for Sale & Presale Opportunities | Russin Homes",
  "Compare two move-in ready Russin Homes and four presale homesites in Youngsville and Wake Forest, plus a recently closed home in East Woods of Patterson.",
  "/opportunities",
);
export default function OpportunitiesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Current Opportunities"
        title="Homes and homesites to explore."
        copy="Two move-in ready homes in Youngsville, plus presale homesites in Youngsville and Wake Forest."
        imageSrc={assets.exteriorOne}
        imageAlt="Russin Homes residence in Youngsville"
      />
      <div className="crumb-wrap">
        <Breadcrumb
          visuallyHidden
          items={[{ label: "Home", href: "/" }, { label: "Opportunities" }]}
        />
      </div>
      <section className="section">
        <SectionHeader
          eyebrow="Current Opportunities"
          support="Homes and homesites to explore."
          emphasis="label"
        />
        <HomesiteFilters />
      </section>
      <section className="opportunity-groups section">
        <article>
          <h2>Come home to Hidden Lake.</h2>
          <p>
            Two stunning presale opportunities. One beautiful community. And the opportunity to make
            your dream home a reality.
          </p>
        </article>
        <article>
          <h2>Thompson Mill</h2>
          <p>Two exceptional homes. Created with a purpose. Designed for life.</p>
        </article>
      </section>
      <ExploreLinks
        eyebrow="Where we build"
        heading="See each community up close."
        links={[
          {
            href: "/communities/hidden-lake",
            label: "Hidden Lake, Youngsville",
            detail: "Gated lake community. Two presale homesites.",
          },
          ...Object.entries(locations).map(([slug, loc]) => ({
            href: `/locations/${slug}`,
            label: `Custom homes in ${loc.name}`,
            detail: loc.eyebrow,
          })),
        ]}
      />
      <FinalCTA />
    </main>
  );
}
