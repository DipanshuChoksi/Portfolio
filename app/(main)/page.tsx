import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Education from "@/components/sections/education";
import Experience from "@/components/sections/experience";
import Achievements from "@/components/sections/achievements";
import Certifications from "@/components/sections/certifications";
import Projects from "@/components/sections/projects";
import Skills from "@/components/sections/skills";
import {
  aboutContent,
  achievementsContent,
  educationContent,
  experienceContent,
  heroContent,
  projectContent,
  skillContent,
} from "@/consts";

import { Reveal } from "@/components/shared/reveal";

export default function Home() {
  return (
    <main className="flex-1 Home overflow-x-hidden">
      <Hero heroContent={heroContent} />
      <Reveal direction="left" className="border-t border-border/60">
        <About aboutContent={aboutContent} />
      </Reveal>
      <Reveal direction="right" className="border-t border-border/60">
        <Experience experienceContent={experienceContent} />
      </Reveal>
      <Reveal direction="left" className="border-t border-border/60">
        <Projects projectsContent={projectContent} />
      </Reveal>
      <Reveal direction="right" className="border-t border-border/60">
        <Achievements achievementsContent={achievementsContent} />
      </Reveal>
      <Reveal direction="left" className="border-t border-border/60">
        <Skills skillsContent={skillContent} />
      </Reveal>
      <Reveal direction="right" className="border-t border-border/60">
        <section className="relative section-padding">
          <div className="site-container grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Education educationContent={educationContent} />
            <Certifications certifications={achievementsContent.certifications} />
          </div>
        </section>
      </Reveal>
    </main>
  );
}
