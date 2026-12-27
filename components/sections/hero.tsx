import Link from "next/link";
import Image from "next/image";
import type { ForwardRefExoticComponent, RefAttributes } from "react";
import type { LucideProps } from "lucide-react";
import { TypewriterRole } from "@/components/shared/typewriter-role";

export interface heroSection {
  name: string;
  role: string;
  image_path: string;
  description: string;
  call_to_action: {
    name: string;
    url: string;
    icon: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>;
  }[];
}

export default function Hero({ heroContent }: { heroContent: heroSection }) {
  return (
    <section
      id="hero"
      className="group/hero relative min-h-[calc(100svh-3.5rem)] flex flex-col justify-center items-center snap-start section-padding overflow-hidden"
    >
      {/* <HeroSpotlight /> */}
      <div className="site-container">
        <div className="flex flex-col md:grid md:grid-cols-2 gap-8 md:gap-16 items-center justify-center">
          {/* Avatar */}
          <div className="flex items-center justify-center md:justify-end order-first md:order-last animate-in slide-in-from-top-6 md:slide-in-from-right-8 fade-in duration-1000 delay-150 fill-mode-both">
            <div className="relative flex items-center justify-center h-48 w-48 sm:h-56 sm:w-56 md:h-80 md:w-80 lg:h-96 lg:w-96 rounded-full bg-linear-to-br from-primary/5 to-accent/5 p-1.5 sm:p-2.5 md:p-3.5 shadow-sm md:shadow-md shadow-primary/3">
              <Image
                src={heroContent.image_path}
                alt="Portrait of Dipanshu Choksi"
                className="object-cover object-center h-full w-full rounded-full border border-border/40 sm:border-2"
                height={400}
                width={400}
                priority
              />
            </div>
          </div>

          {/* Hero Text & Actions */}
          <div className="flex flex-col justify-center items-center md:items-start text-center md:text-left animate-in slide-in-from-bottom-6 fade-in duration-1000">
            <h1 className="text-hero-title font-extrabold tracking-tight">
              {heroContent.name}
            </h1>
            <p className="mt-3 mb-4 text-card-title font-semibold text-brand min-h-8">
              <TypewriterRole role={heroContent.role} />
            </p>
            <p className="mb-8 max-w-md text-body text-muted-foreground">
              {heroContent.description}
            </p>

            <div className="flex w-full md:w-auto flex-col md:flex-row items-center md:justify-start gap-4 md:gap-6">
              <a
                href="/documents/Resume_Dipanshu_Choksi.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full md:w-auto inline-flex items-center justify-center rounded-md text-label font-semibold transition-all h-12 px-6 whitespace-nowrap active:scale-[0.97] active:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background bg-primary text-primary-foreground hover:bg-brand hover:text-background"
              >
                Resume
              </a>
              <div className="flex items-center justify-center gap-6">
                {heroContent.call_to_action.map((item) => (
                  <Link
                    key={item.name}
                    href={item.url}
                    className="nav-link-underline text-label font-medium text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* <p className="mt-5 text-xs sm:text-sm text-muted-foreground/80 tracking-wide">
              Winner HackITM Hackathon
            </p> */}
          </div>
        </div>
      </div>
    </section>
  );
}
