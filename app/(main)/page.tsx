import Hero from "@/components/public/hero";
import About from "@/components/public/about";
import Education from "@/components/public/education";
import Achievements from "@/components/public/achievements";
import Certifications from "@/components/public/certifications";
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

import connectDB from "@/lib/connectDB";
import Project from "@/models/Project";
import { project, projectSection } from "@/interfaces";

export default async function Home() {
  await connectDB();
  const dbProjects = await Project.find({}).sort({ createdAt: -1 }).lean();

  const formattedDbProjects = dbProjects.map((p: any) => ({
    title: p.title,
    description: p.description,
    problem: p.problem,
    engineering: p.engineering,
    image: p.image,
    tags: p.tags,
    slug: p.slug,
    links: p.links,
    status: p.status,
  }));

  // Combine DB projects and static projects, preventing duplicate titles
  const existingTitles = new Set(formattedDbProjects.map((p) => p.title.toLowerCase().trim()));
  const mergedProjects = [
    ...formattedDbProjects,
    ...projectContent.projects.filter(
      (p) => !existingTitles.has(p.title.toLowerCase().trim())
    ),
  ];

  const projectSection: projectSection = {
    description: "A selection of things I've designed, built, and learned from.",
    projects: mergedProjects,
  };
  return (
    <main className="flex-1 Home">
      <SnapEnforcer />
      <Hero heroContent={heroContent} />
      <About aboutContent={aboutContent} />
      <Achievements achievementsContent={achievementsContent} />
      <Certifications certifications={achievementsContent.certifications} />
      <Projects projectsContent={projectSection} />
      <Skills skillsContent={skillContent} />
      <Education educationContent={educationContent} />
      <div className="hidden md:block fixed z-50 bottom-6 right-6">
        <a
          href="/api/resume"
          download
          className="group relative flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-secondary/80 backdrop-blur-xl border border-white/10 text-sm font-medium text-foreground transition-all duration-500 hover:bg-primary/10 hover:border-primary/30 hover:scale-105 shadow-2xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-linear-to-r from-primary/0 via-primary/10 to-primary/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          <span className="relative z-10 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Find My Resume
          </span>
        </a>
      </div>
    </main>
  );
}
