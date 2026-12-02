import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { contactDetails } from "@/lib/portfolio-content";
import { cn } from "@/lib/utils";

const navigation = [
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/skills", label: "Skills" },
  { to: "/achievements", label: "Achievements" },
  { to: "/workshops", label: "Workshops" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center justify-between gap-5">
          <Link to="/" className="group inline-flex min-w-0 flex-col" aria-label="A. Alex Paul home">
            <span className="font-display text-sm font-bold tracking-normal text-foreground">A. ALEX PAUL</span>
            <span className="text-[0.65rem] font-semibold uppercase tracking-normal text-muted-foreground">
              Electrical & Electronics
            </span>
          </Link>
          <Button asChild size="sm" className="shrink-0 lg:hidden">
            <Link to="/contact">Let’s talk <ArrowUpRight aria-hidden="true" /></Link>
          </Button>
        </div>
        <nav aria-label="Main navigation" className="portfolio-scroll-nav -mx-2 flex gap-1 overflow-x-auto lg:mx-0 lg:justify-center">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn("portfolio-nav-link", pathname === item.to && "is-active")}
              aria-current={pathname === item.to ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Button asChild size="sm" className="hidden shrink-0 lg:inline-flex">
          <Link to="/contact">Let’s talk <ArrowUpRight aria-hidden="true" /></Link>
        </Button>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-sm font-bold text-foreground">A. ALEX PAUL</p>
          <p className="mt-1 text-xs text-muted-foreground">Electrical & Electronics Engineering · CHRIST University</p>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild variant="outline" size="icon" aria-label="LinkedIn profile">
            <a href={contactDetails.linkedin} target="_blank" rel="noreferrer" aria-label="Open LinkedIn profile">
              <Linkedin aria-hidden="true" />
            </a>
          </Button>
          <Button asChild variant="outline" size="icon" aria-label="GitHub profile">
            <a href={contactDetails.github} target="_blank" rel="noreferrer" aria-label="Open GitHub profile">
              <Github aria-hidden="true" />
            </a>
          </Button>
          <span className="ml-3 text-xs text-muted-foreground">© {new Date().getFullYear()} A. Alex Paul</span>
        </div>
      </div>
    </footer>
  );
}