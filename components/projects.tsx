"use client";

import { projectSection } from "@/interfaces";
import { Layers } from "lucide-react";
import { toast } from "sonner";

export default function Projects({ projectsContent }: { projectsContent: projectSection }) {
  const allProjects = projectsContent.projects;
  const featured = allProjects[0];
  const secondary = allProjects.slice(1);

  return (
    <section
      id="projects"
      className="relative min-h-screen flex flex-col justify-center items-center bg-background/50 snap-start px-4 sm:px-6 lg:px-8 py-20"
    >
      <div className="mx-auto max-w-6xl w-full">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-8 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2 text-transparent bg-clip-text bg-linear-to-r from-primary to-primary/80 inline-block">
              Projects
            </h2>
            <div className="h-1 w-16 bg-primary rounded-full mb-2"></div>
            <p className="text-muted-foreground text-xs sm:text-sm">
              A selection of things I've designed, built, and learned from.
            </p>
          </div>

          {/* <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors group self-start sm:self-auto"
          >
            <span>View All Projects</span>
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link> */}
        </div>

        {/* Bento Grid Layout */}
        <div className="space-y-4">
          {/* Featured Project Card */}
          {featured && (
            <div className="rounded-2xl border border-[#242424] bg-card/50 backdrop-blur-md p-4 sm:p-6 transition-colors duration-200 motion-reduce:transition-none hover:border-[#414141] flex flex-col relative overflow-hidden group">
              {/* Visual Preview */}
              <div className="relative w-[calc(100%+2rem)] -mx-4 -mt-4 sm:w-full sm:mx-0 sm:mt-0 aspect-21/9 max-h-75 rounded-t-2xl sm:rounded-xl overflow-hidden bg-muted/40 border-b sm:border border-[#242424]/60 mb-4 flex items-center justify-center">
                {featured.image && featured.image !== "/placeholder.svg" ? (
                  <img
                    src={
                      "/projects/project1.png"
                    }
                    // featured.image.startsWith("http")
                    //   ? `/api/image?url=${encodeURIComponent(featured.image)}`
                    //   : featured.image
                    alt={featured.title}
                    className="w-full h-full object-cover transition-transform duration-200 motion-reduce:transition-none group-hover:scale-[1.01]"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-muted-foreground/60">
                    <Layers size={28} className="stroke-1 opacity-70" />
                    <span className="text-xs font-medium tracking-wide">Project preview / screenshot</span>
                  </div>
                )}
              </div>

              {/* Header: Title + Featured Badge */}
              <div className="flex items-center justify-between gap-3 mb-2">
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                  {featured.title}
                </h3>
                {/* <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground/90 bg-muted/60 px-2 py-0.5 rounded-sm border border-[#242424]">
                  Featured
                </span> */}
              </div>

              {/* Description (What it does) */}
              <p className="text-sm text-muted-foreground leading-relaxed mb-3 max-w-3xl">
                {featured.description || featured.problem}
              </p>

              {/* 3. Engineering Decisions / Highlight */}
              {/* {featured.engineering && (
                <p className="text-xs sm:text-[13px] text-muted-foreground/90 leading-relaxed mb-4 max-w-3xl">
                  <span className="font-semibold text-foreground/90">Engineering: </span>
                  {featured.engineering}
                </p>
              )} */}

              {/* Tags & Inspection Links (Bottom action row) */}
              <div className="flex flex-wrap items-center justify-between gap-4 mt-auto pt-3 border-t border-[#242424]/60">
                <div className="flex flex-wrap gap-1.5">
                  {featured.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 text-[11px] rounded-full bg-muted/70 text-foreground border border-border/40 font-medium transition-colors hover:border-foreground/60 cursor-default"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* 4. Inspection Links */}
                <div className="flex items-center gap-4 text-xs font-medium">
                  {featured.links.live && featured.links.live !== "/#" ? (
                    <a
                      href={featured.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-foreground/80 hover:text-foreground transition-colors duration-200 nav-link-underline"
                    >
                      Live Demo
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => toast.info("Live demo will soon be available for this project.")}
                      className="inline-flex items-center gap-1.5 text-foreground/80 hover:text-foreground transition-colors duration-200 nav-link-underline cursor-pointer"
                    >
                      Live Demo
                    </button>
                  )}
                  {featured.links.github ? (
                    <a
                      href={featured.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors duration-200 nav-link-underline"
                    >
                      Source Code
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => toast.info("Source code is private or not available for this project.")}
                      className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors duration-200 nav-link-underline cursor-pointer"
                    >
                      Source Code
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Secondary 2-Column Cards Grid (16-20px gap, 24px padding, 16:9 preview) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {secondary.map((proj, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[#242424] bg-card/40 backdrop-blur-md p-4 sm:p-6 transition-colors duration-200 motion-reduce:transition-none hover:border-[#414141] flex flex-col justify-between group"
              >
                <div>
                  {/* Compact Preview Window (16:9 aspect ratio) */}
                  <div className="relative w-[calc(100%+2rem)] -mx-4 -mt-4 sm:w-full sm:mx-0 sm:mt-0 aspect-16/9 rounded-t-2xl sm:rounded-xl overflow-hidden bg-muted/40 border-b sm:border border-[#242424]/60 mb-4 flex items-center justify-center">
                    {proj.image && proj.image !== "/placeholder.svg" ? (
                      <img
                        src={
                          proj.image.startsWith("http")
                            ? `/api/image?url=${encodeURIComponent(proj.image)}`
                            : proj.image
                        }
                        alt={proj.title}
                        className="w-full h-full object-cover transition-transform duration-200 motion-reduce:transition-none group-hover:scale-[1.01]"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex items-center gap-1.5 text-muted-foreground/60 text-xs">
                        <Layers size={20} className="stroke-1 opacity-70" />
                      </div>
                    )}
                  </div>

                  {/* 1. What did you build? */}
                  <h4 className="text-base sm:text-lg font-bold text-foreground mb-1.5">
                    {proj.title}
                  </h4>

                  {/* Description (What it does) */}
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-2.5">
                    {proj.description || proj.problem}
                  </p>

                  {/* 3. Engineering Decisions */}
                  {/* {proj.engineering && (
                    <p className="text-xs text-muted-foreground/90 leading-relaxed mb-3">
                      <span className="font-semibold text-foreground/90">Engineering: </span>
                      {proj.engineering}
                    </p>
                  )} */}
                </div>

                {/* Footer: Tags & Inspection (Bottom action row aligned via mt-auto) */}
                <div className="mt-auto pt-3 border-t border-[#242424]/60 flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex flex-wrap gap-1">
                    {proj.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-xs rounded-full bg-muted/70 text-muted-foreground border border-border/40 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* 4. Can I inspect it? Independent clickable links */}
                  <div className="flex items-center gap-3 text-xs font-medium">
                    {proj.links.live && proj.links.live !== "/#" ? (
                      <a
                        href={proj.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-foreground/80 hover:text-foreground transition-colors duration-200 nav-link-underline"
                      >
                        Explore project
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => toast.info("Live demo is not available for this project yet.")}
                        className="inline-flex items-center gap-1 text-foreground/80 hover:text-foreground transition-colors duration-200 nav-link-underline cursor-pointer"
                      >
                        Explore project
                      </button>
                    )}
                    {proj.links.github ? (
                      <a
                        href={proj.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors duration-200 nav-link-underline"
                      >
                        Source
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => toast.info("Source code is private or not available for this project.")}
                        className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors duration-200 nav-link-underline cursor-pointer"
                      >
                        Source
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
