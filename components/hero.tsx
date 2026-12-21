import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import { heroSection } from "@/interfaces";
import { TypewriterRole } from "@/components/typewriter-role";
import { HeroSpotlight } from "@/components/hero-spotlight";

export default function Hero({ heroContent }: { heroContent: heroSection }) {
  return (
    <section
      id="hero"
      className="group/hero relative min-h-[calc(100svh-3.5rem)] md:h-[calc(100vh-3.5rem)] flex flex-col justify-center items-center snap-start px-4 sm:px-6 lg:px-8 md:py-0 overflow-hidden"
    >
      <HeroSpotlight />
      <div className="mx-auto max-w-6xl w-full -mt-10 md:-mt-16">
        <div className="flex flex-col md:grid md:grid-cols-2 gap-3 sm:gap-8 md:gap-16 items-center justify-center">
          {/* Avatar */}
          <div className="flex items-center justify-center md:justify-end order-first md:order-last animate-in slide-in-from-top-6 md:slide-in-from-right-8 fade-in duration-1000 delay-150 fill-mode-both">
            <div className="relative flex items-center justify-center h-37 w-37 sm:h-52 sm:w-52 md:h-80 md:w-80 lg:h-96 lg:w-96 rounded-3xl border border-border bg-secondary p-1.5 shadow-lg shadow-primary/10 sm:p-2.5 md:p-3.5">
              <Image
                src={heroContent.image_path}
                alt="Portrait of Dipanshu Choksi"
                className="h-full w-full rounded-2xl border border-border/60 object-cover object-center"
                height={400}
                width={400}
                priority
              />
            </div>
          </div>

          {/* Hero Text & Actions */}
          <div className="flex flex-col justify-center items-center md:items-start text-center md:text-left animate-in slide-in-from-bottom-6 fade-in duration-1000">
            <h1 className="font-serif text-[2.5rem] font-medium leading-[1.05] tracking-tight text-pretty sm:text-5xl md:text-6xl lg:text-7xl">
              {heroContent.name}
            </h1>
            <p className="mt-3 mb-3 min-h-7 border-l-2 border-primary pl-3 text-lg font-semibold text-primary sm:mb-4 sm:min-h-9 sm:text-xl md:text-2xl">
              <TypewriterRole role={heroContent.role} />
            </p>
            <p className="mb-6 sm:mb-7 max-w-md text-[16px] sm:text-[17px] text-muted-foreground leading-[1.6]">
              {heroContent.description}
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4">
              <a
                href="/Resume_Dipanshu_Choksi.pdf"
                download="Resume_Dipanshu_Choksi.pdf"
                className="inline-flex items-center justify-center rounded-full text-sm font-semibold transition-all h-12 px-6 whitespace-nowrap active:scale-[0.97] active:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background bg-primary text-primary-foreground shadow-md hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5"
              >
                Resume
              </a>
              {heroContent.call_to_action.map((item) => (
                <Link
                  key={item.name}
                  href={item.url}
                  className="inline-flex items-center justify-center rounded-full text-sm font-semibold transition-all h-12 px-6 whitespace-nowrap active:scale-[0.97] active:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background border border-input bg-background hover:bg-accent/10 hover:text-primary hover:border-primary/50"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* <p className="mt-5 text-xs sm:text-sm text-muted-foreground/80 tracking-wide">
              Winner HackITM Hackathon
            </p> */}
          </div>
        </div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex items-center justify-center">
        <Link
          href="/#experience"
          aria-label="Scroll down"
          className="group inline-flex items-center text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-neutral-400 hover:text-foreground transition-all duration-300 animate-bounce focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full px-3 py-1.5"
        >
          <span className="group-hover:text-primary transition-colors">Scroll down</span>
        </Link>
      </div>
    </section>
  );
}
