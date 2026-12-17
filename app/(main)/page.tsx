import Hero from "@/components/hero";
import About from "@/components/about";
import Education from "@/components/education";
import Achievements from "@/components/achievements";
import Certifications from "@/components/certifications";
import Projects from "@/components/projects";
import Skills from "@/components/skills";
import {
  aboutContent,
  achievementsContent,
  educationContent,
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
        <Projects projectsContent={projectContent} />
      </Reveal>
      <Reveal direction="right">
        <Achievements achievementsContent={achievementsContent} />
      </Reveal>
      <Reveal direction="left" className="bg-neutral-200/70 dark:bg-muted/60">
        <Skills skillsContent={skillContent} />
      </Reveal>
      <Reveal direction="right">
        <About aboutContent={aboutContent} />
      </Reveal>
      <Reveal direction="left" className="bg-neutral-200/70 dark:bg-muted/60">
        <Education educationContent={educationContent} />
      </Reveal>
      <Reveal direction="right">
        <Certifications certifications={achievementsContent.certifications} />
      </Reveal>
    </main>
  );
}
