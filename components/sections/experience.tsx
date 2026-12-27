interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  summary: string;
  highlights: string[];
  tags?: string[];
}

interface ExperienceSection {
  title: string;
  description: string;
  items: ExperienceItem[];
}

export default function Experience({
  experienceContent,
}: {
  experienceContent: ExperienceSection;
}) {
  return (
    <section
      id="experience"
      className="relative section-padding snap-start"
    >
      <div className="site-container">
        {/* Section Header */}
        <div className="mb-8">
          <p className="text-label text-brand mb-2">02</p>
          <h2 className="text-section-title font-extrabold tracking-tight text-foreground">
            {experienceContent.title || "Experience"}
          </h2>
        </div>

        {/* Experience Timeline */}
        <div className="relative border-l border-border pl-6 space-y-8">
          {experienceContent.items.map((item) => (
            <article
              key={`${item.company}-${item.duration}`}
              className="relative"
            >
              <span
                className="absolute -left-[29px] top-2 h-2.5 w-2.5 rounded-full bg-brand ring-4 ring-background"
                aria-hidden="true"
              />

              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <p className="text-label font-semibold text-brand uppercase tracking-wider">
                  {item.company}
                </p>
                <span className="text-label text-muted-foreground tabular-nums">
                  {item.duration}
                </span>
              </div>

              <h3 className="text-card-title font-bold tracking-tight text-foreground mb-2">
                {item.role}
              </h3>

              <p className="text-body text-muted-foreground mb-4">
                {item.summary}
              </p>

              <ul className="list-disc pl-5 space-y-2 mb-4 max-w-prose marker:text-brand">
                {item.highlights.map((point, idx) => (
                  <li
                    key={idx}
                    className="text-body text-muted-foreground"
                  >
                    {point}
                  </li>
                ))}
              </ul>

              {item.tags && item.tags.length > 0 && (
                <p className="text-label text-muted-foreground">
                  {item.tags.join(" · ")}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
