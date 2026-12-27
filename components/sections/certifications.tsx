import type { achievementsSection } from "./achievements";
import { ExternalLink } from "lucide-react";

export default function Certifications({
  certifications,
}: {
  certifications: achievementsSection["certifications"];
}) {
  return (
    <div id="certifications" className="snap-start">
      {/* Section Header */}
      <div className="mb-8 animate-in slide-in-from-bottom-8 fade-in duration-1000">
        <p className="text-label text-brand mb-2">07</p>
        <h2 className="text-section-title font-extrabold tracking-tight text-foreground">
          Certifications
        </h2>
      </div>

      {/* Certifications Rows */}
      <div className="divide-y divide-border/70 border-y border-border/70">
        {certifications.map((item, idx) => (
          <article key={idx} className="py-6">
            <div className="flex items-baseline justify-between gap-2 mb-2">
              <span className="text-label uppercase font-semibold tracking-wider text-brand">
                {item.issuer}
              </span>
              <span className="text-label text-muted-foreground tabular-nums">
                {item.year}
              </span>
            </div>

            <h3 className="text-card-title font-bold text-foreground mb-2">
              {item.title}
            </h3>
            <p className="text-body text-muted-foreground mb-2">
              {item.description}
            </p>

            {item.certificateUrl && item.certificateUrl !== "#" && item.certificateUrl !== "/#" ? (
              <a
                href={item.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-label font-medium text-brand hover:opacity-80 transition-opacity nav-link-underline whitespace-nowrap"
              >
                Credential
              </a>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  );
}
