import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ExploreLinks } from "@/components/ExploreLinks";
import { FinalCTA } from "@/components/FinalCTA";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { StructuredData } from "@/components/StructuredData";
import { pageMetadata } from "@/data/metadata";
import { projects } from "@/data/site";

export const metadata: Metadata = pageMetadata(
  "Hidden Lake Homes and Homesites in Youngsville, NC | Russin Homes",
  "Build a custom home in Hidden Lake, a gated community on a private 75-acre lake in Youngsville, NC. Two Russin Homes presale homesites. Current plans from $1,750,000.",
  "/communities/hidden-lake",
);

const homesiteSlugs = ["315-hidden-lake-drive", "163-forest-bridge-road"];

const comparison: [string, string, string][] = [
  ["Address", "315 Hidden Lake Drive", "163 Forest Bridge Road"],
  ["Homesite", "About 3.21 acres, water view", "About 1.36 acres, waterfront"],
  [
    "Current plan",
    "4 bedrooms, 4.5 baths, about 4,876 sq ft",
    "Ranch with basement, 5 bedrooms, 6 baths, 3,278 to 5,395 sq ft",
  ],
  ["Garage", "3-car", "3-car"],
  ["Pool-ready", "Yes", "Yes"],
  ["See it first", "Renderings", "Renderings and a 360 virtual walkthrough"],
];

const faq = [
  {
    q: "Where is Hidden Lake?",
    a: "Hidden Lake is a gated community in Youngsville, North Carolina, north of Wake Forest.",
  },
  {
    q: "How big is the lake?",
    a: "The community is built around a private 75-acre lake.",
  },
  {
    q: "What amenities does Hidden Lake have?",
    a: "Residents share a private clubhouse, a boathouse, a dock, and kayaks.",
  },
  {
    q: "Are there waterfront homesites available?",
    a: "Yes. Russin Homes has Homesite 75 at 163 Forest Bridge Road, about 1.36 acres on the water. Homesite 22 at 315 Hidden Lake Drive is about 3.21 acres with a water view.",
  },
  {
    q: "How much does it cost to build in Hidden Lake with Russin Homes?",
    a: "Current presale plans start at $1,750,000. Pricing is subject to change based on specifications and finished square footage.",
  },
  {
    q: "Can I change the plan?",
    a: "Yes. Construction has not started on either homesite, so you can talk through the plan with Jeremy before anything is built.",
  },
  {
    q: "Can I see a home before it is built?",
    a: "163 Forest Bridge Road has a 360 virtual walkthrough of the proposed design on its page. You can also tour a finished Russin Homes home in Youngsville to see the quality in person.",
  },
  {
    q: "How long does a new build take?",
    a: "A new Russin Homes build typically takes 6 to 12 months once construction starts, depending on the size of the floor plan.",
  },
];

export default function HiddenLakePage() {
  const homesites = homesiteSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p) => p !== undefined);
  const heroImage = projects.find((p) => p.slug === "163-forest-bridge-road")!.heroImage!;
  return (
    <main>
      <PageHero
        eyebrow="Hidden Lake · Youngsville, NC"
        title="Custom homes on a private lake in Youngsville."
        copy="Hidden Lake is a gated community in Youngsville, North Carolina, built around a private 75-acre lake. Russin Homes has two presale homesites there: Homesite 22, about 3.21 acres with a water view, and Homesite 75, about 1.36 acres on the water. Current plans start at $1,750,000."
        imageSrc={heroImage}
        imageAlt="Rendering of a proposed Russin Homes design for Homesite 75 in Hidden Lake, Youngsville"
      />
      <div className="crumb-wrap">
        <Breadcrumb
          visuallyHidden
          items={[{ label: "Home", href: "/" }, { label: "Hidden Lake" }]}
        />
      </div>
      <section className="story section">
        <div>
          <p className="eyebrow">The community</p>
          <h2>What it&apos;s like to live in Hidden Lake.</h2>
        </div>
        <div>
          <p>
            Hidden Lake is a gated neighborhood of custom single-family homes in Youngsville, set
            among wooded homesites and rolling terrain. The community is centered on a private
            75-acre lake, and some homesites run as large as six acres.
          </p>
          <p>
            Residents share a private clubhouse, a boathouse, a dock, and kayaks, so getting out on
            the water is part of everyday life rather than a weekend drive.
          </p>
          <p>
            Homes in Hidden Lake are built one at a time by a small group of custom builders. Russin
            Homes is one of them.
          </p>
        </div>
      </section>
      <section className="section section-rule">
        <div className="section-heading">
          <p className="eyebrow">Russin Homes in Hidden Lake</p>
          <h2>Two homesites. Two ways to live on the lake.</h2>
        </div>
        <div className="project-grid two">
          {homesites.map((homesite) => (
            <ProjectCard key={homesite.slug} project={homesite} />
          ))}
        </div>
        <div className="compare-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">Detail</span>
                </th>
                <th scope="col">Homesite 22</th>
                <th scope="col">Homesite 75</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(([label, first, second]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{first}</td>
                  <td>{second}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="compare-note">
          Current presale plans start at $1,750,000. Pricing is subject to change based on
          specifications and finished square footage.
        </p>
        <div className="button-row">
          <Link className="button button-dark" href="/opportunities/315-hidden-lake-drive">
            See 315 Hidden Lake Drive
          </Link>
          <Link className="text-link" href="/opportunities/163-forest-bridge-road">
            See 163 Forest Bridge Road <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>
      <section className="story section section-rule">
        <div>
          <p className="eyebrow">Why a presale</p>
          <h2>Talk through the plan before anything is built.</h2>
        </div>
        <div>
          <p>
            Both Hidden Lake homesites are presales. The homesite and a proposed plan are in place,
            but construction has not started. That means you can sit down with Jeremy and talk
            through the plan, the finishes, and how much of the home you want finished before work
            begins.
          </p>
          <p>
            Jeremy Russin has built homes in the Triangle since 2004 and is directly involved in
            every Russin Homes build. Russin Homes has been recognized at the Parade of Homes in
            2020, 2022, 2024, 2025, and 2026.
          </p>
          <Link className="text-link" href="/about">
            Read about Jeremy <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>
      <section className="section section-rule faq-section">
        <div className="section-heading">
          <p className="eyebrow">Hidden Lake FAQ</p>
          <h2>Questions buyers ask.</h2>
        </div>
        <div className="faq-list">
          {faq.map((item) => (
            <article key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </article>
          ))}
        </div>
        <div className="button-row">
          <Link className="button button-dark" href="/private-tour">
            Request a private conversation
          </Link>
        </div>
      </section>
      {/* BreadcrumbList JSON-LD comes from the Breadcrumb component above. */}
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
      <ExploreLinks
        eyebrow="Also in Youngsville"
        heading="More ways to buy a Russin home."
        links={[
          {
            href: "/locations/youngsville",
            label: "Custom homes in Youngsville",
            detail: "Move-in ready homes in Silverleaf and presale homesites in Hidden Lake.",
          },
          {
            href: "/portfolio/1123-dovefield-lane",
            label: "Sitting Pretty, 2026 Parade Bronze",
            detail: "Finished and move-in ready in Silverleaf.",
          },
          {
            href: "/opportunities",
            label: "Every home and homesite available now",
            detail: "Compare move-in ready homes and presales side by side.",
          },
          {
            href: "/locations/wake-forest",
            label: "Custom homes in Wake Forest",
            detail: "Acre homesites with no HOA on Thompson Mill Road.",
          },
        ]}
      />
      <FinalCTA />
    </main>
  );
}
