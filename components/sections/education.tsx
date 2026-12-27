export interface educationSection {
  description: string;
  history: {
    school: string;
    degree: string;
    period: string;
    description?: string;
  }[];
}

export default function Education({ educationContent }: { educationContent: educationSection }) {
  return (
    <div id="education" className="snap-start">
      {/* Section Header */}
      <div className="mb-8 animate-in slide-in-from-bottom-8 fade-in duration-1000">
        <p className="text-label text-brand mb-2">06</p>
        <h2 className="text-section-title font-extrabold tracking-tight text-foreground">
          Education
        </h2>
      </div>

      <div className="divide-y divide-border/70 border-y border-border/70">
        {educationContent.history.map((education, index) => (
          <article key={index} className="py-6">
            <span className="text-label text-muted-foreground tabular-nums">
              {education.period}
            </span>
            <h3 className="text-card-title font-bold text-foreground mt-2">
              {education.degree}
            </h3>
            <p className="text-body text-muted-foreground mt-1">
              {education.school}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
