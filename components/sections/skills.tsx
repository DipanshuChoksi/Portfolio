export interface skillsSection {
  title?: string;
  tagline?: string;
  description: string;
  skills_items: {
    category: string;
    subtitle?: string;
    icon?: string;
    skills: string[];
  }[];
  principles?: string[];
}

export default function Skills({ skillsContent }: { skillsContent: skillsSection }) {
  return (
    <section
      id="skills"
      className="relative section-padding snap-start"
    >
      <div className="site-container">
        {/* Section Header */}
        <div className="mb-8 animate-in slide-in-from-bottom-8 fade-in duration-1000">
          <p className="text-label text-brand mb-2">05</p>
          <h2 className="text-section-title font-extrabold tracking-tight text-foreground">
            {skillsContent.title || "Skills & Technologies"}
          </h2>
        </div>

        {/* Skills Rows */}
        <div className="divide-y divide-border/70 border-y border-border/70">
          {skillsContent.skills_items.map((item) => (
            <div
              key={item.category}
              className="grid gap-4 py-6 md:grid-cols-[minmax(14rem,0.35fr)_minmax(0,1fr)] md:items-baseline md:gap-8"
            >
              <div>
                <h3 className="text-card-title font-bold text-foreground tracking-tight">
                  {item.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-2 text-body text-foreground/90">
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="hover:text-brand transition-colors cursor-default"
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
