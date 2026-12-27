import { aboutSection } from "@/interfaces";

const highlightPhrases = [
  "scalable applications",
  "backend engineering",
  "understanding",
  "two production products",
  "part of software users never see"
  // "performance optimization",
];

function formatText(text: string) {
  return text.split("\n").map((line, lineIndex) => {
    const tokens = [...highlightPhrases, "get in touch"];
    const regex = new RegExp(`(${tokens.join("|")})`, "gi");
    const parts = line.split(regex);

    return (
      <span key={lineIndex} className="block mb-4 last:mb-0">
        {parts.map((part, i) => {
          if (part.toLowerCase() === "get in touch") {
            return (
              <a
                key={i}
                href="/connect"
                className="nav-link-underline inline-block text-brand hover:opacity-80 transition-opacity"
              >
                {part}
              </a>
            );
          }
          if (highlightPhrases.some((p) => p.toLowerCase() === part.toLowerCase())) {
            return (
              <span key={i} className="text-foreground/90 font-normal">
                {part}
              </span>
            );
          }
          return part;
        })}
      </span>
    );
  });
}

export default function About({ aboutContent }: { aboutContent: aboutSection }) {
  return (
    <section
      id="about"
      className="relative section-padding snap-start"
    >
      <div className="site-container">
        <div className="mb-8 animate-in slide-in-from-bottom-8 fade-in duration-1000">
          <p className="text-label text-brand mb-2">01</p>
          <h2 className="text-section-title font-extrabold tracking-tight text-foreground">
            About Me
          </h2>
        </div>

        <div className="max-w-prose flex flex-col gap-6 text-body text-muted-foreground">
          {aboutContent.map((para, idx) => (
            <div key={idx}>
              {formatText(para)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
