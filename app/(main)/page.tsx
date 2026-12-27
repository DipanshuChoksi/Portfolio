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

import { Reveal } from "@/components/reveal";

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
