export interface achievementsSection {
  hackathons: {
    title: string;
    event: string;
    year: string;
    description: string;
    certificateUrl?: string;
  }[];
  certifications: {
    title: string;
    issuer: string;
    year: string;
    description: string;
    certificateUrl?: string;
  }[];
}
import { ExternalLink } from "lucide-react";

export default function Achievements({
  achievementsContent,
}: {
  achievementsContent: achievementsSection;
}) {
  const items = achievementsContent.hackathons.map((h) => ({
    badge: h.title,
    heading: h.event,
    year: h.year,
    description: h.description,
    certificateUrl: h.certificateUrl,
  }));

  const featured = items[0];
  const remaining = items.slice(1);

  return (
    <section
      id="achievements"
      className="relative section-padding snap-start"
    >
      <div className="site-container">
        {/* Section Header */}
        <div className="mb-8 animate-in slide-in-from-bottom-8 fade-in duration-1000">
          <p className="text-label text-brand mb-2">04</p>
          <h2 className="text-section-title font-extrabold tracking-tight text-foreground">
            Achievements
          </h2>
        </div>

        {/* Achievements Grid (open top-bordered columns, no card boxes) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, idx) => (
            <article
              key={idx}
              className="flex flex-col border-t-2 border-border hover:border-brand transition-colors pt-4"
            >
              <div className="flex items-baseline justify-between gap-2 mb-2">
                <span className="text-label uppercase font-semibold tracking-wider text-brand">
                  {item.badge}
                </span>
                <span className="text-label text-muted-foreground tabular-nums">
                  {item.year}
                </span>
              </div>

              <h3 className="text-card-title font-bold tracking-tight text-foreground mb-2">
                {item.heading}
              </h3>

              <p className="text-body text-muted-foreground mb-4">
                {item.description}
              </p>

              {item.certificateUrl && item.certificateUrl !== "#" && item.certificateUrl !== "/#" ? (
                <div className="mt-auto">
                  <a
                    href={item.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-label font-medium text-brand hover:opacity-80 transition-opacity nav-link-underline whitespace-nowrap"
                  >
                    Certificate
                  </a>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
