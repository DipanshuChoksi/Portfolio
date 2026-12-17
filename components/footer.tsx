import Link from "next/link";
import { socialsArr, navLinks } from "@/consts";
import { ArrowUpRight } from "lucide-react";
import type { NavItem } from "@/interfaces";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Flatten navigation links for quick access
  const quickLinks: NavItem[] = navLinks.flatMap((item) =>
    item.children && item.children.length > 0 ? item.children : [item]
  );

  return (
    <footer className="w-full border-t border-[#242424] bg-card/30 backdrop-blur-md relative overflow-hidden py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-[#242424]/60">
          {/* Brand & Bio column */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <Link
                href="/"
                className="group inline-block text-lg font-medium md:text-xl whitespace-nowrap transition-all duration-300 hover:scale-105"
              >
                <span className="text-primary group-hover:text-accent transition-colors">{"< "}</span>
                <span className="text-foreground tracking-tight">dipanshu</span>
                <span className="text-primary group-hover:text-accent transition-colors">choksi</span>
                <span className="text-primary group-hover:text-accent transition-colors">{" />"}</span>
              </Link>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-sm">
                Software engineer focused on high-performance backend systems, clean architecture, and intuitive user experiences.
              </p>
            </div>

            {/* <div className="mt-6 flex items-center gap-2">
              <span className="text-xs font-medium text-muted-foreground">
                Available for engineering roles & collaborations
              </span>
            </div> */}
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4">
            <h4 className="text-base font-extrabold tracking-tight text-transparent bg-clip-text bg-linear-to-r from-primary to-primary/80 inline-block mb-1.5">
              Navigation
            </h4>
            <div className="h-0.5 w-8 bg-primary rounded-full mb-4"></div>
            <ul className="grid grid-cols-2 gap-2.5 text-sm">
              {quickLinks.slice(0, 8).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href ?? "/"}
                    className="nav-link-underline text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1 group py-0.5"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Socials */}
          <div className="md:col-span-3">
            <h4 className="text-base font-extrabold tracking-tight text-transparent bg-clip-text bg-linear-to-r from-primary to-primary/80 inline-block mb-1.5">
              Connect
            </h4>
            <div className="h-0.5 w-8 bg-primary rounded-full mb-4"></div>
            <ul className="space-y-2.5 text-sm">
              {socialsArr.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-link-underline group inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <span>{social.name}</span>
                    {/* <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" /> */}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="mailto:dipanshuchoksi@gmail.com"
                  className="nav-link-underline group inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <span>Email</span>
                  {/* <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" /> */}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {currentYear} Dipanshu Choksi. All rights reserved.</p>

          <div className="flex items-center gap-1.5">
            <span>Built with precision & passion</span>
            <span className="text-primary animate-pulse">❤</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
