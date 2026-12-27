"use client";

export interface project {
  title: string;
  description: string;
  problem?: string;
  engineering?: string;
  image: string;
  tags: string[];
  slug?: string;
  links: {
    github: string;
    live: string;
  };
  status: "Active" | "WIP";
}

export interface projectSection {
  description: string;
  projects: project[];
}
import { Layers } from "lucide-react";

export default function Projects({ projectsContent }: { projectsContent: projectSection }) {
  const [featured, ...secondary] = projectsContent.projects;

  return (
    <section id="projects" className="relative section-padding snap-start">
      <div className="site-container">
        <div className="mb-8">
          <p className="text-label text-brand mb-2">03</p>
          <h2 className="text-section-title font-extrabold tracking-tight text-foreground">
            Projects
          </h2>
        </div>

        {featured ? (
          <article className="grid overflow-hidden rounded-xl border border-border/70 bg-card/40 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center">
            <div className="relative overflow-hidden bg-muted/30 p-4">
              {featured.image && featured.image !== "/images/placeholder.svg" ? (
                <img
                  src={featured.image}
                  alt={`${featured.title} project preview`}
                  className="aspect-video w-full rounded-lg object-contain bg-background/60"
                  loading="lazy"
                />
              ) : (
                <div className="flex aspect-video w-full items-center justify-center text-muted-foreground/60">
                  <Layers size={32} className="stroke-1" aria-hidden="true" />
                  <span className="sr-only">Project preview unavailable</span>
                </div>
              )}
            </div>

            <div className="flex flex-col p-6">
              <div className="mb-4">
                <p className="mb-2 text-label font-semibold uppercase tracking-[0.16em] text-brand">
                  Featured project
                </p>
                <h3 className="text-section-title font-bold tracking-tight text-foreground">
                  {featured.title}
                </h3>
              </div>

              <div className="space-y-4">
                <p className="text-body text-muted-foreground">{featured.description}</p>

                {featured.engineering && (
                  <p className="text-body text-muted-foreground">
                    {featured.engineering}
                  </p>
                )}
              </div>

              <div className="mt-6 border-t border-border/70 pt-4">
                <p className="mb-4 text-label text-muted-foreground">
                  {featured.tags.join(" · ")}
                </p>

                <div className="flex flex-wrap items-center gap-6 text-label font-medium">
                  {featured.links.live &&
                    featured.links.live !== "#" &&
                    featured.links.live !== "/#" && (
                      <a
                        href={featured.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand nav-link-underline"
                      >
                        Live demo
                      </a>
                    )}
                  {featured.links.github &&
                    featured.links.github !== "#" &&
                    featured.links.github !== "/#" && (
                      <a
                        href={featured.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground nav-link-underline hover:text-brand"
                      >
                        Source code
                      </a>
                    )}
                </div>
              </div>
            </div>
          </article>
        ) : (
          <p className="rounded-xl border border-border/70 p-6 text-sm text-muted-foreground">
            Projects will appear here.
          </p>
        )}

        {secondary.length > 0 && (
          <div className="mt-6 divide-y divide-border/70 border-y border-border/70">
            {secondary.map((project) => (
              <article
                key={project.title}
                className="grid gap-4 py-6 sm:grid-cols-[minmax(10rem,0.45fr)_minmax(0,1fr)_auto] sm:items-start sm:gap-6"
              >
                <h3 className="text-card-title font-bold text-foreground">{project.title}</h3>
                <p className="text-body text-muted-foreground">
                  {project.description || project.problem}
                </p>
                <div className="flex gap-4 text-label font-medium">
                  {project.links.live &&
                    project.links.live !== "#" &&
                    project.links.live !== "/#" && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground nav-link-underline"
                      >
                        Explore
                      </a>
                    )}
                  {project.links.github &&
                    project.links.github !== "#" &&
                    project.links.github !== "/#" && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground nav-link-underline hover:text-foreground"
                      >
                        Source
                      </a>
                    )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
