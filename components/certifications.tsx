import { achievementsSection } from "@/interfaces";
import { ExternalLink } from "lucide-react";

export default function Certifications({
  certifications,
}: {
  certifications: achievementsSection["certifications"];
}) {
  return (
    <section
      id="certifications"
      className="relative min-h-svh md:h-screen flex flex-col justify-start md:justify-center items-center bg-background/50 snap-start px-4 sm:px-6 lg:px-8 py-20 md:py-0"
    >
      <div className="mx-auto max-w-6xl w-full">
        {/* Section Header */}
        <div className="mb-6 sm:mb-8 animate-in slide-in-from-bottom-8 fade-in duration-1000">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2 text-transparent bg-clip-text bg-linear-to-r from-primary to-primary/80 inline-block">
            Certifications & Learning
          </h2>
          <div className="h-1 w-16 bg-primary rounded-full mb-2"></div>
          <p className="text-muted-foreground text-xs sm:text-sm">
            Courses, technical specializations, and credentials.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {certifications.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-[#242424] bg-card/50 backdrop-blur-md p-5 sm:p-6 transition-colors duration-200 motion-reduce:transition-none hover:border-[#414141] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground/90 bg-muted/60 px-2 py-0.5 rounded-sm border border-[#242424]">
                    {item.issuer}
                  </span>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {item.year}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-foreground mb-2">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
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
                    View Credential
                  </a>
                </div>
              ) : (
                <div className="mt-auto" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
