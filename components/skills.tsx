import { skillsSection } from "@/interfaces";
import { Server, Database, Layers, Terminal } from "lucide-react";

export default function Skills({ skillsContent }: { skillsContent: skillsSection }) {
  const getCategoryIcon = (iconName?: string) => {
    switch (iconName) {
      case "server":
        return <Server className="h-5 w-5 text-foreground/80 shrink-0" />;
      case "database":
        return <Database className="h-5 w-5 text-foreground/80 shrink-0" />;
      case "layers":
        return <Layers className="h-5 w-5 text-foreground/80 shrink-0" />;
      case "terminal":
        return <Terminal className="h-5 w-5 text-foreground/80 shrink-0" />;
      default:
        return null;
    }
  };

  return (
    <section
      id="skills"
      className="relative min-h-screen py-16 sm:py-24 flex flex-col justify-center items-center bg-background/50 snap-start px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl w-full">
        {/* Section Header */}
        <div className="mb-6 sm:mb-8 animate-in slide-in-from-bottom-8 fade-in duration-1000">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2 text-transparent bg-clip-text bg-linear-to-r from-primary to-primary/80 inline-block">
            {skillsContent.title || "Skills & Technologies"}
          </h2>
          <div className="h-1 w-16 bg-primary rounded-full mb-2"></div>
          <p className="text-muted-foreground text-xs sm:text-sm">
            {skillsContent.description}
          </p>
        </div>

        {/* 2x2 Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {skillsContent.skills_items.map((item) => (
            <div
              key={item.category}
              className="rounded-xl border border-[#242424] bg-card/40 backdrop-blur-md p-5 sm:p-6 transition-colors duration-200 motion-reduce:transition-none hover:border-[#414141] flex flex-col justify-between"
            >
              <div>
                {/* Category Header with Icon & Title */}
                <div className="flex items-center gap-2.5 mb-1.5">
                  {/* {getCategoryIcon(item.icon)} */}
                  <h3 className="text-lg font-bold text-foreground tracking-tight">
                    {item.category}
                  </h3>
                </div>

                {/* Subtitle */}
                {item.subtitle && (
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-5">
                    {item.subtitle}
                  </p>
                )}
              </div>

              {/* Skill Badges */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-full border border-border/40 bg-muted/70 px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-foreground/60 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
