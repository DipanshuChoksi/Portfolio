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
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 snap-start"
    >
      <div className="mx-auto max-w-6xl w-full">
        {/* Section Header */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2 text-transparent bg-clip-text bg-linear-to-r from-primary to-primary/80 inline-block">
            {experienceContent.title || "Experience"}
          </h2>
          <div className="h-1 w-16 bg-primary rounded-full mb-2"></div>
          <p className="text-muted-foreground text-xs sm:text-sm">
            {experienceContent.description}
          </p>
        </div>

        {/* Experience Cards */}
        <div className="flex flex-col gap-4 sm:gap-5">
          {experienceContent.items.map((item) => (
            <div
              key={`${item.company}-${item.duration}`}
              className="rounded-xl border border-[#242424] bg-card/60 backdrop-blur-md p-5 sm:p-6 transition-colors duration-200 motion-reduce:transition-none hover:border-[#414141] flex flex-col justify-between"
            >
              <div>
                {/* Top Row: Company Badge & Duration */}
                <div className="flex items-center justify-between gap-4 mb-2.5">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground/90 bg-muted/60 px-2 py-0.5 rounded-sm border border-[#242424]">
                    {item.company}
                  </span>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {item.duration}
                  </span>
                </div>

                {/* Role */}
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground mb-2">
                  {item.role}
                </h3>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                  {item.summary}
                </p>

                {/* Highlights */}
                <div className="space-y-2 mb-4">
                  {item.highlights.map((point, idx) => (
                    <p
                      key={idx}
                      className="text-xs sm:text-sm text-muted-foreground leading-relaxed"
                    >
                      {point}
                    </p>
                  ))}
                </div>
              </div>

              {/* Tech Tags */}
              {item.tags && item.tags.length > 0 && (
                <div className="mt-auto pt-3 border-t border-[#242424]/60 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 text-[11px] rounded-full bg-muted/70 text-foreground border border-border/40 font-medium transition-colors hover:border-foreground/60 cursor-default"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
