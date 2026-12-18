import { educationSection } from "@/interfaces";

export default function Education({ educationContent }: { educationContent: educationSection }) {
  return (
    <section
      id="education"
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 snap-start"
    >
      <div className="mx-auto max-w-6xl w-full">
        {/* Section Header */}
        <div className="mb-6 sm:mb-8 animate-in slide-in-from-bottom-8 fade-in duration-1000">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2 text-transparent bg-clip-text bg-linear-to-r from-primary to-primary/80 inline-block">
            Education
          </h2>
          <div className="h-1 w-16 bg-primary rounded-full mb-2"></div>
          <p className="text-muted-foreground text-xs sm:text-sm">
            {educationContent.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {educationContent.history.map((education, index) => (
            <div
              key={index}
              className="rounded-xl border border-[#242424] bg-card/50 backdrop-blur-md p-6 transition-colors duration-200 motion-reduce:transition-none hover:border-[#414141] flex flex-col justify-between"
            >
              {/* Animated decorative accent line that appears on hover */}
              <div className="absolute top-0 left-0 w-1.5 h-full bg-linear-to-b from-primary to-accent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>

              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="space-y-1.5">
                  <h3 className="text-base sm:text-lg font-bold text-foreground leading-snug">{education.degree}</h3>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                    {education.school}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground tabular-nums whitespace-nowrap">
                  {education.period}
                </span>
              </div>

              {/* {education.description && (
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-2.5">
                  {education.description}
                </p>
              )} */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
