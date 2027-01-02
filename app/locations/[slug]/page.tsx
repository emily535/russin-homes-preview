import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ExploreLinks } from "@/components/ExploreLinks";
import { FinalCTA } from "@/components/FinalCTA";
import { LocalGuide, LocalStory } from "@/components/LocalGuide";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { StructuredData } from "@/components/StructuredData";
import { localGuides } from "@/data/local-guides";
import { pageMetadata } from "@/data/metadata";
import { assets, locations, projects } from "@/data/site";

type LocationSlug = keyof typeof locations;
export function generateStaticParams() {
  return Object.keys(locations).map((slug) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = locations[slug as LocationSlug];
  if (!location) return {};
  return pageMetadata(
    location.seoTitle ?? `Custom Home Builder in ${location.name}, NC | Russin Homes`,
    location.seoDescription ??
      `Explore Russin Homes custom building in ${location.name}, North Carolina, with direct builder involvement from Jeremy Russin.`,
    `/locations/${slug}`,
  );
}
export default async function LocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const location = locations[slug as LocationSlug];
  if (!location) notFound();
  const guide = localGuides[slug as LocationSlug];
  const local = projects.filter(
    (project) =>
      project.city?.toLowerCase().startsWith(location.name.toLowerCase()) &&
      project.category !== "presale" &&
      project.published !== false,
  );
  const localHomesites = projects.filter(
    (project) =>
      project.category === "presale" &&
      project.city?.toLowerCase().startsWith(location.name.toLowerCase()),
  );
  return (
    <main>
      <PageHero
        eyebrow={location.eyebrow}
        title={location.title}
        copy={location.copy}
        imageSrc={location.image}
        imageAlt={`Russin Homes project serving ${location.name}, North Carolina`}
      />
      <div className="crumb-wrap">
        <Breadcrumb
          visuallyHidden
          items={[{ label: "Home", href: "/" }, { label: location.name }]}
        />
      </div>
      <LocalStory guide={guide} />
      <section className="story section section-rule">
        <div>
          <p className="eyebrow">Building in {location.name}</p>
          <h2>{location.storyHeading ?? "A focused approach to place and project."}</h2>
        </div>
        <div>
          <p>{location.detail}</p>
          {location.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="button-row">
            <Link className="button button-dark" href="/opportunities">
              Explore opportunities
            </Link>
            <Link className="text-link" href="/contact">
              Discuss a potential build <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          {slug === "youngsville" && (
            <div className="button-row">
              <Link className="text-link" href="/communities/hidden-lake">
                Explore Hidden Lake <ArrowRight aria-hidden="true" size={16} />
              </Link>
              <Link className="text-link" href="/private-tour">
                Book a private tour <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </div>
          )}
          {slug === "wake-forest" && (
            <div className="button-row">
              <Link className="text-link" href="/opportunities/7613-thompson-mill-road">
                See the Thompson Mill homesites <ArrowRight aria-hidden="true" size={16} />
              </Link>
              <Link className="text-link" href="/private-tour">
                Book a private tour <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </div>
          )}
        </div>
      </section>
      {local.length ? (
        <section className="section section-rule">
          <div className="section-heading">
            <p className="eyebrow">Projects in {location.name}</p>
            <h2>Current and selected work.</h2>
          </div>
          <div className="project-grid">
            {local.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </section>
      ) : (
        <section className="photo-break">
          <div className="photo-break-image">
            <Image
              src={assets.interiorOne}
              alt={`Interior detail from a Russin Homes project serving ${location.name}`}
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="eyebrow">Considering {location.name}?</p>
            <h2>Bring us the site, the questions, and the timing.</h2>
            <Link className="text-link" href="/contact">
              Start the conversation <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </section>
      )}
      {localHomesites.length === 0 && (
        // No inventory in this town yet, so point buyers to what can be built on now.
        <section className="section section-rule">
          <div className="section-heading">
            <p className="eyebrow">Current homesites nearby</p>
            <h2>Ready to build now in Wake Forest and Youngsville.</h2>
          </div>
          <div className="project-grid two">
            {projects
              .filter((p) => p.category === "presale" && p.published !== false)
              .map((homesite) => (
                <ProjectCard key={homesite.slug} project={homesite} />
              ))}
          </div>
        </section>
      )}
      {localHomesites.length > 0 && (
        <section className="section section-rule">
          <div className="section-heading">
            <p className="eyebrow">Presale opportunities</p>
            <h2>{location.name} homesites to discuss.</h2>
          </div>
          <div className="project-grid two">
            {localHomesites.map((homesite) => (
              <ProjectCard key={homesite.slug} project={homesite} />
            ))}
          </div>
        </section>
      )}
      <LocalGuide guide={guide} />
      {location.faq && location.faq.length > 0 && (
        <section className="section section-rule faq-section">
          <div className="section-heading">
            <p className="eyebrow">{location.name} FAQ</p>
            <h2>Questions buyers ask.</h2>
          </div>
          <div className="faq-list">
            {location.faq.map((item) => (
              <article key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </article>
            ))}
          </div>
          <StructuredData
            data={{
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: location.faq.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            }}
          />
        </section>
      )}
      <ExploreLinks
        eyebrow="Also from Russin Homes"
        heading="Explore nearby."
        links={[
          ...Object.entries(locations)
            .filter(([s]) => s !== slug)
            .map(([s, loc]) => ({
              href: `/locations/${s}`,
              label: `Custom homes in ${loc.name}`,
              detail: loc.eyebrow,
            })),
          ...(slug !== "youngsville"
            ? [
                {
                  href: "/communities/hidden-lake",
                  label: "Hidden Lake, Youngsville",
                  detail: "Presale homesites on a private 75-acre lake.",
                },
              ]
            : []),
          {
            href: "/opportunities",
            label: "Homes and homesites available now",
            detail: "Move-in ready homes and presale homesites in one place.",
          },
          ...(slug === "youngsville"
            ? [
                {
                  href: "/parade-of-homes",
                  label: "2026 Parade of Homes",
                  detail: "Bronze winner Sitting Pretty, in Silverleaf.",
                },
              ]
            : []),
        ]}
      />
      <FinalCTA />
    </main>
  );
}
