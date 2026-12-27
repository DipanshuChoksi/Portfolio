"use client";

import { Menu, Moon, Sun, LogIn, LogOut, FileText } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetClose } from "@/components/ui/sheet";
import Link from "next/link";
import { usePathname } from "next/navigation";
import useIntersectionObserver from "@/hooks/useIntersectionOberver";

export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: {
    label: string;
    href: string;
    description?: string;
  }[];
}

interface MobileNavProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  navLinks: NavItem[];
}

export function MobileNav({ isOpen, onOpenChange, navLinks }: MobileNavProps) {
  const { activeSection, setActiveSection } = useIntersectionObserver();
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Menu Button - Only visible on small screens */}
      <button
        onClick={() => onOpenChange(true)}
        className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
        aria-label="Toggle menu"
      >
        <Menu className="h-6 w-6" />
      </button>

      {/* Mobile Navigation Sheet */}
      <Sheet open={isOpen} onOpenChange={onOpenChange}>
        <SheetContent
          side="right"
          className="w-75 sm:w-87.5 flex flex-col overflow-y-scroll bg-neutral-200/95 dark:bg-muted/95 backdrop-blur-xl"
        >
          <SheetHeader>
            <SheetTitle className="text-2xl text-left">Menu</SheetTitle>
          </SheetHeader>
          <div className="flex flex-col justify-between py-6">
            <nav className="flex flex-col space-y-1">
              {navLinks.map((item, idx) => {
                if (item.children && item.children.length > 0) {
                  return (
                    <div key={item.label || idx} className="py-2">
                      <div className="px-4 py-2 text-base font-semibold text-foreground">
                        {item.label}
                      </div>
                      <div className="flex flex-col border-l border-border/60 ml-4 pl-2 mt-1 space-y-1">
                        {item.children.map((child) => {
                          let isActive = false;
                          if (child.href.startsWith("/#") || child.href === "/") {
                            if (pathname === "/") {
                              isActive = child.label.toLowerCase() === activeSection;
                            }
                          } else {
                            if (pathname !== "/" && pathname.startsWith(child.href)) {
                              isActive = true;
                            }
                          }

                          return (
                            <SheetClose asChild key={child.href}>
                              <Link
                                href={child.href}
                                className={`flex items-center rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                                  isActive
                                    ? "text-primary"
                                    : "text-foreground"
                                }`}
                                onClick={() => setActiveSection(child.label.toLowerCase())}
                              >
                                <span className={`nav-link-underline w-fit ${isActive ? "active" : ""}`}>
                                  {child.label}
                                </span>
                              </Link>
                            </SheetClose>
                          );
                        })}
                      </div>
                    </div>
                  );
                }

                if (!item.href) return null;

                let isActive = false;
                if (item.href.startsWith("/#") || item.href === "/") {
                  if (pathname === "/") {
                    isActive = item.label.toLowerCase() === activeSection;
                  }
                } else {
                  if (pathname !== "/" && pathname.startsWith(item.href)) {
                    isActive = true;
                  }
                }

                return (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      className={`flex items-center rounded-lg px-4 py-3 text-base font-semibold transition-colors ${
                        isActive ? "text-primary" : "text-foreground"
                      }`}
                      onClick={() => setActiveSection(item.label.toLowerCase())}
                    >
                      <span className={`nav-link-underline w-fit ${isActive ? "active" : ""}`}>
                        {item.label}
                      </span>
                    </Link>
                  </SheetClose>
                );
              })}
            </nav>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
