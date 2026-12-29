import Link from "next/link";
import { ArrowRight } from "lucide-react";
export type ExploreLink = { href: string; label: string; detail?: string };
export function ExploreLinks({
  eyebrow,
  heading,
  links,
}: {
  eyebrow: string;
  heading: string;
  links: ExploreLink[];
}) {
  if (!links.length) return null;
  return (
    <section className="section section-rule explore-links">
      <div className="section-heading">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{heading}</h2>
      </div>
      <ul className="explore-list">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href}>
              <span className="explore-label">
                {link.label} <ArrowRight aria-hidden="true" size={16} />
              </span>
              {link.detail && <span className="explore-detail">{link.detail}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
