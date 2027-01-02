import { ArrowUpRight } from "lucide-react";
import { mapsDirections, type LocalGuideData, type PlaceGroup } from "@/data/local-guides";

export function LocalStory({ guide }: { guide: LocalGuideData }) {
  return (
    <section className="story section local-story" id="living-here">
      <div>
        <p className="eyebrow">Life in {guide.name}</p>
        <h2>{guide.story.heading}</h2>
      </div>
      <div>
        {guide.story.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p className="local-jump">
          <a className="text-link" href="#places">
            Places nearby
          </a>
          <a className="text-link" href="#commute">
            The commute
          </a>
          <a className="text-link" href="#schools">
            Schools
          </a>
        </p>
      </div>
    </section>
  );
}

function PlaceList({ group, origin }: { group: PlaceGroup; origin: string }) {
  return (
    <div className="place-group">
      <h3>{group.heading}</h3>
      {group.intro && <p className="place-intro">{group.intro}</p>}
      <ul className="place-list">
        {group.places.map((place) => (
          <li key={place.placeId}>
            <a
              href={mapsDirections(group.origin ?? origin, place)}
              target="_blank"
              rel="noreferrer"
            >
              <span className="place-name">
                {place.name} <ArrowUpRight aria-hidden="true" size={16} />
              </span>
              <span className="place-note">{place.note}</span>
              <span className="place-time">{place.time}</span>
              <span className="sr-only">Opens directions in Google Maps</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function LocalGuide({ guide }: { guide: LocalGuideData }) {
  return (
    <>
      <section className="section section-rule local-section" id="places">
        <div className="section-heading">
          <p className="eyebrow">Around {guide.name}</p>
          <h2>{guide.placesHeading}</h2>
          <p>
            Tap any place to open Google Maps with the drive from {guide.originLabel} right now. The
            times here are with clear roads.
          </p>
        </div>
        {guide.groups.map((group) => (
          <PlaceList key={group.heading} group={group} origin={guide.origin} />
        ))}
      </section>
      <section className="section section-rule local-section" id="commute">
        <div className="section-heading">
          <p className="eyebrow">Getting to work</p>
          <h2>{guide.commute.heading}</h2>
          <p>{guide.commute.intro}</p>
        </div>
        <div className="compare-wrap">
          <table className="compare-table commute-table">
            <thead>
              <tr>
                <th scope="col">To</th>
                <th scope="col">Clear roads</th>
                <th scope="col">Weekday, 7:30 a.m.</th>
              </tr>
            </thead>
            <tbody>
              {guide.commute.rows.map((row) => (
                <tr key={row.name}>
                  <th scope="row">
                    <a href={mapsDirections(guide.origin, row)} target="_blank" rel="noreferrer">
                      {row.name}
                      <span className="sr-only"> Opens directions in Google Maps</span>
                    </a>
                  </th>
                  <td>{row.clear}</td>
                  <td>{row.morning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="compare-note">
          Google Maps estimates from {guide.originLabel}, checked January 2027. Tap a destination
          for the time right now.{guide.commute.note ? ` ${guide.commute.note}` : ""}
        </p>
      </section>
      <section className="section section-rule local-section" id="schools">
        <div className="section-heading">
          <p className="eyebrow">Schools</p>
          <h2>{guide.schools.heading}</h2>
          <p>{guide.schools.intro}</p>
        </div>
        {guide.schools.groups.map((group) => (
          <PlaceList key={group.heading} group={group} origin={guide.origin} />
        ))}
        <p className="local-lookup">
          <a
            className="text-link"
            href={guide.schools.lookup.href}
            target="_blank"
            rel="noreferrer"
          >
            {guide.schools.lookup.label} <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </p>
      </section>
    </>
  );
}
