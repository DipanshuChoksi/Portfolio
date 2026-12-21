import { achievementsSection } from "@/interfaces";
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
      className="relative min-h-svh md:h-screen flex flex-col justify-start md:justify-center items-center bg-background/50 snap-start px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-0"
    >
      <div className="mx-auto max-w-6xl w-full">
        {/* Section Header */}
        <div className="mb-6 sm:mb-8 animate-in slide-in-from-bottom-8 fade-in duration-1000">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2 text-transparent bg-clip-text bg-linear-to-r from-primary to-primary/80 inline-block">
            Achievements
          </h2>
          <div className="h-1 w-16 bg-primary rounded-full mb-2"></div>
          <p className="text-muted-foreground text-xs sm:text-sm">
            Competitions, challenges, and milestones.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="flex flex-col gap-4 sm:gap-5">
          {/* Featured Card */}
          {featured && (
            <div className="rounded-xl border border-[#242424] bg-card/60 backdrop-blur-md p-5 sm:p-6 transition-colors duration-200 motion-reduce:transition-none hover:border-[#414141] flex flex-col justify-between relative overflow-hidden group">
              <div>
                <div className="flex items-center justify-between gap-4 mb-2.5">
                  <div className="flex items-center gap-2">
                    {/* <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground/90 bg-muted/60 px-2 py-0.5 rounded-sm border border-[#242424]">
                      FEATURED
                    </span> */}
                    <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground/90 bg-muted/60 px-2 py-0.5 rounded-sm border border-[#242424]">
                      {featured.badge}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {featured.year}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground mb-2">
                  {featured.heading}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl mb-4">
                  {featured.description}
                </p>
              </div>

              {featured.certificateUrl && featured.certificateUrl !== "#" && featured.certificateUrl !== "/#" ? (
                <div className="mt-auto pt-3 border-t border-[#242424]/60">
                  <a
                    href={featured.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground/80 hover:text-foreground transition-colors nav-link-underline"
                  >
                    View Certificate
                  </a>
                </div>
              ) : (
                <div className="mt-auto" />
              )}
            </div>
          )}

          {/* Secondary Cards Grid (3 Columns on Desktop to fit on one screen) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
            {remaining.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[#242424] bg-card/40 backdrop-blur-md p-5 sm:p-6 transition-colors duration-200 motion-reduce:transition-none hover:border-[#414141] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground/90 bg-muted/60 px-2 py-0.5 rounded-sm border border-[#242424]">
                      {item.badge}
                    </span>
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {item.year}
                    </span>
                  </div>

                  <h4 className="text-sm sm:text-base font-bold text-foreground mb-1.5 line-clamp-1">
                    {item.heading}
                  </h4>

                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3 mb-3">
                    {item.description}
                  </p>
                </div>

                {item.certificateUrl && item.certificateUrl !== "#" && item.certificateUrl !== "/#" ? (
                  <div className="mt-auto pt-3 border-t border-[#242424]/60">
                    <a
                      href={item.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground/80 hover:text-foreground transition-colors nav-link-underline"
                    >
                      View Certificate
                    </a>
                  </div>
                ) : (
                  <div className="mt-auto" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
