import Hero from "@/components/hero";
import About from "@/components/about";
import Education from "@/components/education";
import Experience from "@/components/experience";
import Achievements from "@/components/achievements";
import Certifications from "@/components/certifications";
import Projects from "@/components/projects";
import Skills from "@/components/skills";
import {
  aboutContent,
  achievementsContent,
  educationContent,
  experienceContent,
  heroContent,
  projectContent,
  skillContent,
} from "@/consts";

import { SnapEnforcer } from "@/components/snap-enforcer";
import { Reveal } from "@/components/reveal";

export default function Home() {
  return (
    <main className="flex-1 Home overflow-x-hidden">
      <SnapEnforcer />
      <Hero heroContent={heroContent} />
      <Reveal direction="left" className="bg-neutral-200/70 dark:bg-muted/60">
        <Experience experienceContent={experienceContent} />
      </Reveal>
      <Reveal direction="right">
        <Projects projectsContent={projectContent} />
      </Reveal>
      <Reveal direction="left" className="bg-neutral-200/70 dark:bg-muted/60">
        <Achievements achievementsContent={achievementsContent} />
      </Reveal>
      <Reveal direction="right">
        <Skills skillsContent={skillContent} />
      </Reveal>
      <Reveal direction="left" className="bg-neutral-200/70 dark:bg-muted/60">
        <About aboutContent={aboutContent} />
      </Reveal>
      <Reveal direction="right">
        <Education educationContent={educationContent} />
      </Reveal>
      <Reveal direction="left" className="bg-neutral-200/70 dark:bg-muted/60">
        <Certifications certifications={achievementsContent.certifications} />
      </Reveal>
    </main>
  );
}
