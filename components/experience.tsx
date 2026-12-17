import { Briefcase } from "lucide-react";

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
        <div className="mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2 text-transparent bg-clip-text bg-linear-to-r from-primary to-primary/80 inline-block">
            {experienceContent.title || "Experience"}
          </h2>
          <div className="h-1 w-16 bg-primary rounded-full mb-2"></div>
          <p className="text-muted-foreground text-xs sm:text-sm">
            {experienceContent.description}
          </p>
        </div>

        {/* Experience Cards */}
        <div className="space-y-6">
          {experienceContent.items.map((item) => (
            <div
              key={`${item.company}-${item.duration}`}
              className="rounded-2xl border border-[#242424] bg-card/50 backdrop-blur-md p-6 sm:p-8 transition-colors duration-200 motion-reduce:transition-none hover:border-[#414141]"
            >
              {/* Top Row: Role, Company & Duration */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-foreground tracking-tight">
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium text-primary/90">
                      {item.company}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center self-start sm:self-auto rounded-full border border-border/50 bg-muted/70 px-3 py-1 text-xs font-medium text-muted-foreground">
                  {item.duration}
                </span>
              </div>

              {/* Summary */}
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                {item.summary}
              </p>

              {/* Bullet Highlights */}
              <ul className="space-y-2.5 mb-5">
                {item.highlights.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/90 leading-relaxed"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/80" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Tags */}
              {item.tags && item.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2 border-t border-border/30">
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
