import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Atom,
  Award,
  BatteryCharging,
  BookOpen,
  Building2,
  Calendar,
  CircuitBoard,
  Cloud,
  Code2,
  Cpu,
  Download,
  ExternalLink,
  Gauge,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  Linkedin,
  Mail,
  MapPin,
  Maximize2,
  Network,
  Phone,
  Plane,
  Radio,
  Sparkles,
  Trophy,
  Video,
  Waves,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  achievementItems,
  certificateRecords,
  contactDetails,
  portfolioProjects,
  skillGroups,
  workshops,
} from "@/lib/portfolio-content";

function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-electric">
        <span className="h-px w-8 bg-electric" aria-hidden="true" /> {eyebrow}
      </p>
      <h1 className="font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl">{title}</h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">{description}</p>
    </div>
  );
}

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="mb-3 text-xs font-bold uppercase tracking-[0.08em] text-electric">{children}</p>
  );
}

const HERO_PORTRAITS = [
  {
    src: "/1776977765089.png",
    alt: "A. Alex Paul standing beside an electric vehicle",
    objectPosition: "object-[72%_center]",
  },
  {
    src: "/WhatsApp Image 2026-12-12 at 8.58.16 AM.jpeg",
    alt: "A. Alex Paul portrait",
    objectPosition: "object-center",
  },
  {
    src: "/WhatsApp Image 2026-12-12 at 8.58.19 AM.jpeg",
    alt: "A. Alex Paul portrait",
    objectPosition: "object-center",
  },
] as const;

export function HomePage() {
  const [scrollOffset, setScrollOffset] = useState(0);
  const [activePortraitIndex, setActivePortraitIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollOffset(Math.min(window.scrollY, 320));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActivePortraitIndex((prev) => (prev + 1) % HERO_PORTRAITS.length);
    }, 4000);
    return () => window.clearInterval(interval);
  }, []);

  const pillars = [
    {
      number: "01",
      label: "ENGINEERING FOCUS",
      title: "Electrical Systems & Embedded Technologies",
    },
    {
      number: "02",
      label: "RESEARCH INTERESTS",
      title: "Integrated Photonic Chips & Nanophotonics and Metamaterials.",
    },
    {
      number: "03",
      label: "CURRENT EXPLORATION",
      title: "Energy Systems & Emerging Technologies",
    },
  ] as const;

  return (
    <main className="overflow-x-clip">
      {/* 1. SIGNATURE EDITORIAL HERO */}
      <section className="portfolio-hero-surface relative border-b border-border/60">
        {/* Fine architectural grid & atmospheric lighting with subtle parallax */}
        <div className="portfolio-editorial-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -left-32 -top-28 size-[34rem] rounded-full bg-electric/12 blur-3xl transition-transform duration-300 ease-out"
          style={{ transform: `translate3d(0, ${scrollOffset * 0.14}px, 0)` }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 right-[-6rem] size-[32rem] rounded-full bg-violet/14 blur-3xl transition-transform duration-300 ease-out"
          style={{ transform: `translate3d(0, ${-scrollOffset * 0.1}px, 0)` }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-[1.22fr_0.78fr] lg:gap-16">
            {/* Asymmetrical Left Editorial Column */}
            <div className="portfolio-enter min-w-0">
              <div className="mb-8 flex items-center gap-3">
                <span className="h-px w-10 bg-electric" aria-hidden="true" />
                <p className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-electric">
                  Electrical &amp; Electronics Engineering · Bengaluru
                </p>
              </div>

              <h1 className="font-display font-semibold tracking-[-0.035em] text-foreground">
                <span className="block text-2xl font-medium tracking-[-0.01em] text-foreground/75 sm:text-3xl">
                  A.
                </span>
                <span className="mt-1 block text-[clamp(3.35rem,7.2vw,6.5rem)] leading-[0.94] bg-gradient-to-br from-electric via-electric to-violet bg-clip-text text-transparent">
                  ALEX PAUL
                </span>
              </h1>

              <p className="mt-8 max-w-xl text-lg font-medium leading-relaxed text-foreground/85 sm:text-xl">
                B.Tech Electrical &amp; Electronics Engineering student at CHRIST University, Kengeri,
                with strong interests in Physics and Chemistry. Experienced in Physics laboratory
                experiments involving laser optics, refraction, spectrum analysis and experimental
                determination of Planck’s constant, alongside embedded systems, EV battery
                intelligence, energy systems and photonics.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-full px-7 text-sm font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <Link to="/projects">
                    Explore My Work <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-12 rounded-full border-border/90 bg-background/65 px-7 text-sm font-semibold backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-electric/40"
                >
                  <a href="/CV_A_ALEX_PAUL.pdf" download="CV_A_ALEX_PAUL.pdf">
                    <Download aria-hidden="true" /> Download CV
                  </a>
                </Button>
                <Button
                  asChild
                  variant="link"
                  className="h-12 px-2 text-sm font-semibold text-foreground/80 hover:text-electric"
                >
                  <Link to="/about">
                    More About Me <ArrowUpRight aria-hidden="true" />
                  </Link>
                </Button>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border/70 pt-6 text-xs font-medium tracking-wide text-muted-foreground">
                <span>CHRIST (Deemed to be University)</span>
                <span className="h-1 w-1 rounded-full bg-electric/50" aria-hidden="true" />
                <span>Kengeri Campus, Bengaluru</span>
              </div>
            </div>

            {/* Asymmetrical Right Editorial Portrait */}
            <div className="portfolio-image-reveal relative mx-auto w-full max-w-[27rem] lg:ml-auto">
              <div
                className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-electric/20 via-violet/15 to-transparent blur-2xl"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-electric/25 bg-card/80 p-1.5 shadow-[0_32px_80px_-28px_oklch(0.32_0.08_255/0.35)] backdrop-blur-sm">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.35rem] bg-card">
                  {HERO_PORTRAITS.map((portrait, idx) => (
                    <img
                      key={portrait.src}
                      src={portrait.src}
                      alt={portrait.alt}
                      aria-hidden={idx !== activePortraitIndex}
                      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[2000ms] ease-in-out ${portrait.objectPosition} ${
                        idx === activePortraitIndex ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ))}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-foreground/65 via-foreground/15 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between gap-3 rounded-xl border border-white/20 bg-foreground/30 px-4 py-2.5 text-primary-foreground backdrop-blur-md">
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-semibold tracking-tight">
                        A. Alex Paul
                      </p>
                      <p className="truncate text-[0.7rem] text-primary-foreground/80">
                        Electrical &amp; Electronics Engineering
                      </p>
                    </div>
                    <span className="shrink-0 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-primary-foreground/90">
                      Bengaluru
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL NUMBERED DISCIPLINE STRIP */}
      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12">
        <div className="grid gap-8 sm:grid-cols-3 sm:gap-0">
          {pillars.map((pillar, idx) => (
            <div
              key={pillar.number}
              className={`portfolio-enter ${
                idx > 0 ? "border-t border-border/70 pt-6 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0" : ""
              } ${idx < pillars.length - 1 ? "sm:pr-8" : ""}`}
              style={{ animationDelay: `${idx * 80}ms` }}
            >
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-electric">
                {pillar.number} — {pillar.label}
              </p>
              <p className="mt-2.5 font-display text-lg font-semibold leading-snug text-foreground sm:text-xl">
                {pillar.title}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ACADEMIC HIGHLIGHTS & PROJECT EXPERIENCE */}
      <section className="mx-auto max-w-7xl px-5 pb-12 sm:px-8 sm:pb-16">
        <div className="grid gap-6 border-t border-border/70 pt-8 sm:pt-10 md:grid-cols-2">
          <div className="portfolio-enter rounded-xl border border-electric/20 bg-electric/[0.03] px-6 py-5 backdrop-blur-sm">
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-electric">
              Academic Highlights
            </p>
            <p className="mt-2.5 font-display text-base font-medium leading-relaxed text-foreground sm:text-lg">
              Top 10 in Class · Average Semester GPA: 3.39/4.00 (Semesters 1–5)
            </p>
          </div>

          <div
            className="portfolio-enter rounded-xl border border-electric/20 bg-electric/[0.03] px-6 py-5 backdrop-blur-sm"
            style={{ animationDelay: "80ms" }}
          >
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-electric">
              Project Experience
            </p>
            <p className="mt-2.5 font-display text-base font-medium leading-relaxed text-foreground sm:text-lg">
              6 Engineering &amp; Research Projects · Physics &amp; Experimental Optics · EV Battery
              Intelligence · Embedded Systems · Wireless Power Transfer
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export function AboutPage() {
  const semesters = [
    { label: "Semester 1", value: "3.56/4.0" },
    { label: "Semester 2", value: "3.20/4.0" },
    { label: "Semester 3", value: "3.39/4.0" },
    { label: "Semester 4", value: "3.26/4.0" },
    { label: "Semester 5", value: "3.52/4.0" },
    { label: "Semester 6", value: "Ongoing" },
  ] as const;

  const professionalTimeline = [
    {
      role: "FLAMESONE – FOUNDER & CEO",
      period: "2026",
      description:
        "Founded a technology initiative focused on engineering, artificial intelligence and innovative digital products.",
      website: "https://flamesone.com",
    },
    {
      role: "FLAMESONE – RESEARCH INTERN",
      period: "April–July 2026 | 4 Months",
      description:
        "Researched an embedded electrical safety system that automatically detects short circuits, triggers protective shutdowns and sends real-time alerts directly to a mobile phone.",
    },
  ] as const;

  const campusEngagement = [
    {
      role: "CAPS CLUB – MEDIA, PR & DESIGN",
      meta: "CHRIST University, Kengeri | 2025–2026",
      description: "Contributed to media production, public relations and creative design.",
    },
    {
      role: "UNIVERSITY VOLUNTEER",
      meta: "CHRIST University, Kengeri | 2025–2026",
      description:
        "Supported university activities through volunteering, media coverage and creative design.",
    },
  ] as const;

  const creativeDisciplines = [
    "Live Streaming",
    "Video Editing",
    "Graphic Design",
    "Website Development (since 2026)",
    "Multiple Websites Built",
  ] as const;

  const socialImpactItems = [
    {
      icon: BookOpen,
      text: "Contributed as part of a four-member team to CSA Club donations at CHRIST University, supporting underprivileged students with educational supplies and books.",
    },
    {
      icon: HeartHandshake,
      text: "Independently provided food and financial assistance for medicines to people living on the streets.",
    },
    {
      icon: Sparkles,
      text: "Distributed books, sketch pens and colouring materials to children.",
    },
  ] as const;

  const languages = ["English", "Kannada", "Hindi", "Telugu"] as const;

  return (
    <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      {/* 1. ABOUT HERO – PERSONAL INTRODUCTION */}
      <section className="portfolio-enter portfolio-hero-surface relative overflow-hidden rounded-2xl border border-electric/15 p-7 sm:p-10 lg:p-12">
        <div
          className="pointer-events-none absolute -left-20 -top-20 size-72 rounded-full bg-electric/12 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 right-10 size-72 rounded-full bg-violet/12 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <div className="min-w-0">
            <p className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-electric">
              <span className="h-px w-8 bg-electric" aria-hidden="true" /> ABOUT ME
            </p>
            <h1 className="font-display text-3xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
              Engineering with curiosity.{" "}
              <span className="bg-gradient-to-r from-electric to-violet bg-clip-text text-transparent">
                Building with purpose.
              </span>
            </h1>
            <div className="mt-6 space-y-4 text-base leading-7 text-foreground/80">
              <p className="break-words">
                I am A. Alex Paul, an Electrical and Electronics Engineering student at CHRIST
                (Deemed to be University), Bengaluru. My interests span Physics, Chemistry, embedded
                systems, battery intelligence, electric vehicle technologies, electrical safety,
                wireless power transfer, optics, photonics, advanced materials and emerging
                engineering solutions.
              </p>
              <p className="text-muted-foreground">
                Beyond engineering, I have experience in entrepreneurship, creative production,
                university activities and community service.
              </p>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[22rem] lg:ml-auto">
            <div className="portfolio-photo-frame rounded-xl p-1">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(var(--radius)+2px)] bg-card">
                <img
                  src="/1776977765089.png"
                  alt="A. Alex Paul"
                  className="h-full w-full object-cover object-[72%_center]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/80 via-foreground/25 to-transparent p-5 pt-16 text-primary-foreground">
                  <p className="font-display text-lg font-semibold">A. Alex Paul</p>
                  <p className="mt-0.5 text-xs text-primary-foreground/80">
                    Electrical &amp; Electronics Engineering
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EDUCATION & ACADEMIC JOURNEY */}
      <section className="portfolio-enter mt-16 border-t border-border pt-12">
        <div className="grid gap-8 lg:grid-cols-[0.38fr_0.62fr] lg:gap-12">
          <div>
            <SectionLabel>Education &amp; Academic Journey</SectionLabel>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Academic Foundation
            </h2>
          </div>

          <div className="relative border-l border-electric/25 pl-6 sm:pl-8">
            <span
              className="absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-electric ring-4 ring-background"
              aria-hidden="true"
            />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-semibold text-foreground">
                B.Tech – Electrical and Electronics Engineering
              </h3>
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-electric">
                2024–2028 (Expected)
              </span>
            </div>
            <p className="mt-1.5 text-sm text-muted-foreground">
              CHRIST (Deemed to be University), Kengeri Campus, Bengaluru.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {semesters.map((sem) => (
                <div
                  key={sem.label}
                  className="rounded-lg border border-border/80 bg-card/70 px-3.5 py-2.5 backdrop-blur-sm transition-colors hover:border-electric/30"
                >
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                    {sem.label}
                  </p>
                  <p
                    className={`mt-0.5 font-display text-sm font-semibold ${
                      sem.value === "Ongoing" ? "text-electric" : "text-foreground"
                    }`}
                  >
                    {sem.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-lg border border-electric/20 bg-electric/[0.03] px-4 py-3.5 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <Atom className="size-4 shrink-0 text-electric" aria-hidden="true" />
                <h4 className="font-display text-sm font-semibold tracking-tight text-foreground">
                  Physics &amp; Experimental Laboratory
                </h4>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Hands-on laboratory experience in laser optics, refraction, spectrum analysis,
                atoms and molecules, and experimental determination of Planck’s constant.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PROFESSIONAL EXPERIENCE & ENTREPRENEURSHIP */}
      <section className="portfolio-enter mt-16 border-t border-border pt-12">
        <div className="grid gap-8 lg:grid-cols-[0.38fr_0.62fr] lg:gap-12">
          <div>
            <SectionLabel>Experience &amp; Entrepreneurship</SectionLabel>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Building &amp; Researching
            </h2>
          </div>

          <div className="relative space-y-10 border-l border-electric/25 pl-6 sm:pl-8">
            {professionalTimeline.map((item) => (
              <article key={item.role} className="relative">
                <span
                  className="absolute -left-[29px] top-1.5 size-2.5 rounded-full bg-electric ring-4 ring-background sm:-left-[37px]"
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                    {item.role}
                  </h3>
                  <span className="text-xs font-semibold uppercase tracking-[0.08em] text-electric">
                    {item.period}
                  </span>
                </div>
                <p className="mt-2.5 max-w-2xl text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>
                {"website" in item ? (
                  <a
                    href={item.website}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-electric transition-opacity hover:opacity-80"
                  >
                    {item.website} <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LEADERSHIP & CAMPUS ENGAGEMENT */}
      <section className="portfolio-enter mt-16 border-t border-border pt-12">
        <div className="grid gap-8 lg:grid-cols-[0.38fr_0.62fr] lg:gap-12">
          <div>
            <SectionLabel>Leadership &amp; Campus Engagement</SectionLabel>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              University Involvement
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {campusEngagement.map((item) => (
              <article
                key={item.role}
                className="border-t-2 border-electric/30 pt-4 transition-colors hover:border-electric"
              >
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.08em] text-electric">
                  {item.meta}
                </p>
                <h3 className="mt-2 font-display text-base font-semibold text-foreground">
                  {item.role}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CREATIVE & TECHNICAL EXPERIENCE */}
      <section className="portfolio-enter portfolio-glow-surface mt-16 overflow-hidden rounded-2xl border border-electric/20 p-7 sm:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-[0.45fr_0.55fr]">
          <div>
            <SectionLabel>Creative &amp; Technical Experience</SectionLabel>
            <p className="font-display text-5xl font-semibold tracking-tight sm:text-6xl">
              <span className="bg-gradient-to-r from-electric to-violet bg-clip-text text-transparent">
                8+ YEARS
              </span>
            </p>
            <p className="mt-2 font-display text-sm font-semibold uppercase tracking-[0.12em] text-foreground/80">
              OF CREATIVE EXPERIENCE
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {creativeDisciplines.map((discipline) => (
              <span
                key={discipline}
                className="rounded-full border border-electric/20 bg-background/80 px-4 py-2 text-sm font-medium text-foreground backdrop-blur-sm transition-colors hover:border-electric/45"
              >
                {discipline}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SOCIAL IMPACT & COMMUNITY SERVICE */}
      <section className="portfolio-enter mt-16 border-t border-border pt-12">
        <div className="grid gap-8 lg:grid-cols-[0.38fr_0.62fr] lg:gap-12">
          <div>
            <SectionLabel>Social Impact &amp; Community Service</SectionLabel>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Technology, Creativity &amp; Giving Back
            </h2>
          </div>

          <div className="divide-y divide-border/80">
            {socialImpactItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.text} className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
                  <div className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-electric/15 to-violet/10 text-electric">
                    <Icon className="size-4" aria-hidden="true" />
                  </div>
                  <p className="text-sm leading-6 text-muted-foreground">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. ONGOING SERVICE-LEARNING PROJECT */}
      <section className="portfolio-card portfolio-enter portfolio-glow-surface relative mt-14 overflow-hidden rounded-2xl border border-electric/25 p-7 sm:p-9">
        <div className="portfolio-accent-strip absolute inset-x-0 top-0 h-0.5 opacity-90" aria-hidden="true" />
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-electric/20 to-violet/15 text-electric">
              <Building2 className="size-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">
                Service-Learning Project
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-3">
                <h2 className="font-display text-xl font-semibold text-foreground sm:text-2xl">
                  NGO ELECTRICAL AUTOMATION
                </h2>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-electric/30 bg-electric/10 px-3 py-0.5 text-[0.68rem] font-bold uppercase tracking-[0.08em] text-electric">
                  <span className="h-1.5 w-1.5 rounded-full bg-electric" aria-hidden="true" />
                  ONGOING
                </span>
              </div>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">
                Working on supporting NGOs with limited electrical infrastructure by exploring and
                implementing automation solutions to improve their electrical systems and
                operational needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. LANGUAGES */}
      <section className="portfolio-enter mt-14 border-t border-border pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs font-bold uppercase tracking-[0.1em] text-electric">Languages</p>
          <p className="font-display text-base font-medium tracking-wide text-foreground sm:text-lg">
            {languages.join(" · ")}
          </p>
        </div>
      </section>
    </main>
  );
}

function ProjectSlideshow({
  images,
  alt,
  intervalMs = 5000,
}: {
  images: readonly { src: string; position?: string }[];
  alt: string;
  intervalMs?: number;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [images.length, intervalMs]);

  return (
    <div className="relative h-full w-full">
      {images.map((item, idx) => (
        <img
          key={item.src}
          src={item.src}
          alt={alt}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out group-hover:scale-[1.03] ${
            item.position ?? "object-center"
          } ${idx === activeIndex ? "opacity-100" : "opacity-0"}`}
        />
      ))}
    </div>
  );
}

export function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<(typeof portfolioProjects)[number] | null>(
    null,
  );
  const projectIcons = [Atom, Sparkles, Plane, BatteryCharging, Gauge, Zap, Radio] as const;

  const renderProjectVisual = (
    project: (typeof portfolioProjects)[number],
    index: number,
    className = "aspect-[16/10]",
  ) => {
    const Icon = projectIcons[index] ?? Cpu;
    const hasVisual = Boolean(project.image || project.images?.length);
    return (
      <div
        className={`project-image-space relative overflow-hidden ${className}`}
        aria-hidden={!hasVisual}
      >
        {project.images?.length ? (
          <ProjectSlideshow
            images={project.images}
            alt={project.title}
            intervalMs={project.slideshowIntervalMs ?? 5000}
          />
        ) : project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
              project.imagePosition ?? "object-center"
            }`}
          />
        ) : (
          <div className="portfolio-glow-surface flex h-full w-full flex-col items-center justify-center gap-3 p-6">
            <div className="inline-flex size-12 items-center justify-center rounded-xl border border-electric/20 bg-gradient-to-br from-electric/15 to-violet/15 text-electric shadow-sm">
              <Icon className="size-6" aria-hidden="true" />
            </div>
            <span className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">
              Project {project.index}
            </span>
          </div>
        )}
      </div>
    );
  };

  return (
    <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <section className="portfolio-enter portfolio-hero-surface relative overflow-hidden rounded-2xl border border-electric/15 p-7 sm:p-10">
        <div
          className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-electric/12 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-20 left-1/3 size-56 rounded-full bg-violet/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative max-w-3xl">
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-electric">
            <span className="h-px w-8 bg-electric" aria-hidden="true" /> Selected projects
          </p>
          <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
            Ideas explored through <span className="text-electric">engineering.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
            Academic and engineering work across experimental physics, embedded systems, electric
            mobility and energy.
          </p>
        </div>
      </section>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {portfolioProjects.map((project, index) => {
          const Icon = projectIcons[index] ?? Cpu;
          return (
            <article
              key={project.title}
              className="portfolio-card portfolio-enter group relative flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-electric/15 bg-card"
              style={{ animationDelay: `${index * 65}ms` }}
            >
              <div
                className="portfolio-accent-strip absolute inset-x-0 top-0 z-10 h-0.5 opacity-80"
                aria-hidden="true"
              />
              {renderProjectVisual(project, index)}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2">
                    <span className="inline-flex size-7 items-center justify-center rounded-md bg-gradient-to-br from-electric/15 to-violet/10 text-electric">
                      <Icon className="size-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.08em] text-electric">
                      Project {project.index}
                    </span>
                  </div>
                  {project.status ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-electric/25 bg-electric/10 px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-[0.06em] text-electric">
                      <span className="h-1.5 w-1.5 rounded-full bg-electric" aria-hidden="true" />
                      {project.status}
                    </span>
                  ) : null}
                </div>

                <h2 className="font-display text-lg font-semibold leading-snug text-foreground">
                  {project.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-foreground/80">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-electric/15 bg-background/80 px-2 py-1 text-[0.68rem] font-medium text-secondary-foreground"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <Button
                  variant="link"
                  className="mt-auto w-fit px-0 pt-5 text-foreground hover:text-electric"
                  onClick={() => setSelectedProject(project)}
                >
                  View Details <ArrowUpRight aria-hidden="true" />
                </Button>
              </div>
            </article>
          );
        })}
      </div>

      <Dialog
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        <DialogContent className="flex max-h-[90vh] flex-col gap-0 overflow-hidden p-0 sm:max-w-2xl">
          {selectedProject ? (
            <div className="overflow-y-auto">
              {renderProjectVisual(
                selectedProject,
                portfolioProjects.indexOf(selectedProject),
                "h-52 w-full border-b border-border sm:h-64",
              )}
              <div className="p-6 sm:p-7">
                <DialogHeader>
                  <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold uppercase tracking-[0.08em] text-electric">
                    <span>Project {selectedProject.index}</span>
                    <span className="text-border" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-muted-foreground">{selectedProject.timeline}</span>
                    {selectedProject.status ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-electric/25 bg-electric/10 px-2.5 py-0.5 text-[0.65rem] font-bold text-electric">
                        <span className="h-1.5 w-1.5 rounded-full bg-electric" aria-hidden="true" />
                        {selectedProject.status}
                      </span>
                    ) : null}
                  </div>
                  <DialogTitle className="pt-1 pr-7 font-display text-2xl leading-tight text-foreground">
                    {selectedProject.title}
                  </DialogTitle>
                  <DialogDescription className="pt-2 text-sm leading-7 text-foreground/85">
                    {selectedProject.description}
                  </DialogDescription>
                </DialogHeader>

                <div className="mt-6 space-y-5 border-t border-border pt-5">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-electric">
                      Project Objectives
                    </h3>
                    <ul className="mt-2.5 space-y-2 text-sm leading-6 text-foreground/85">
                      {selectedProject.objectives.map((objective) => (
                        <li key={objective} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric"
                            aria-hidden="true"
                          />
                          <span>{objective}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-electric">
                      Technical Approach
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-foreground/85">
                      {selectedProject.approach}
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2.5 text-xs font-bold uppercase tracking-[0.08em] text-electric">
                      Technologies &amp; Tools
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-md border border-electric/15 bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </main>
  );
}

export function SkillsPage() {
  const icons = [Code2, Cpu, BatteryCharging, Atom] as const;

  return (
    <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <PageIntro
        eyebrow="Technical skills"
        title="Tools and systems across my project work."
        description="A focused view of the core tools, embedded platforms, and energy domains represented in my engineering projects."
      />
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {skillGroups.map((group, index) => {
          const Icon = icons[index] ?? Code2;
          return (
            <article
              key={group.title}
              className="portfolio-card portfolio-enter portfolio-glow-surface relative flex h-full flex-col overflow-hidden rounded-xl border border-electric/15 p-6"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="portfolio-accent-strip absolute inset-x-0 top-0 h-0.5 opacity-80" aria-hidden="true" />
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-electric/15 to-violet/15 text-electric">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <span className="font-display text-xs font-semibold tracking-wider text-muted-foreground">
                  {group.index} / 04
                </span>
              </div>
              <h2 className="mt-5 font-display text-lg font-semibold leading-snug text-foreground">
                {group.title}
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-electric/15 bg-background/80 px-2.5 py-1 text-xs font-medium text-secondary-foreground transition-colors hover:border-electric/35 hover:text-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}

function CertificateSlideshow({
  images,
  alt,
  className = "h-full w-full",
}: {
  images: readonly string[];
  alt: string;
  className?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [images.length]);

  return (
    <div className={`relative ${className}`}>
      {images.map((src, idx) => (
        <img
          key={src}
          src={src}
          alt={alt}
          className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-1000 ease-in-out ${
            idx === activeIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}

export function AchievementsPage() {
  const icons = [Trophy, Award, GraduationCap, CircuitBoard] as const;
  const [selectedCertificate, setSelectedCertificate] = useState<
    (typeof certificateRecords)[number] | null
  >(null);

  return (
    <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <PageIntro
        eyebrow="Achievements"
        title="Milestones worth remembering."
        description="National-level recognition for innovation in EV battery intelligence and student leadership."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {achievementItems.map((item, index) => {
          const Icon = icons[index] ?? Award;
          return (
            <article
              key={item.name}
              className="portfolio-card portfolio-enter portfolio-glow-surface relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-electric/20 p-6 sm:p-8"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <div className="portfolio-accent-strip absolute inset-x-0 top-0 h-0.5 opacity-90" aria-hidden="true" />
              <span
                className="pointer-events-none absolute right-5 top-2 select-none font-display text-7xl font-semibold tracking-tight text-electric/10 sm:right-7 sm:text-8xl"
                aria-hidden="true"
              >
                {item.index}
              </span>

              <div className="relative">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex size-11 items-center justify-center rounded-lg bg-gradient-to-br from-electric/20 to-violet/15 text-electric">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center rounded-full border border-electric/25 bg-electric/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.08em] text-electric">
                    {item.highlight}
                  </span>
                </div>

                <p className="mt-6 text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">
                  {item.name}
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold leading-tight text-foreground sm:text-[1.65rem]">
                  {item.headline}
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {item.statement}
                </p>
              </div>

              <dl className="relative mt-6 flex flex-wrap gap-x-6 gap-y-3 border-t border-border/80 pt-5">
                {item.meta.map((entry) => (
                  <div key={entry.label}>
                    <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                      {entry.label}
                    </dt>
                    <dd className="mt-0.5 font-display text-sm font-semibold text-foreground">
                      {entry.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          );
        })}
      </div>

      {/* Certificates & Recognition Gallery */}
      <section className="mt-16 border-t border-border pt-12">
        <div className="max-w-3xl">
          <SectionLabel>Gallery</SectionLabel>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Certificates &amp; Recognition
          </h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Documenting milestones, achievements and recognition earned through innovation and
            participation.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {certificateRecords.map((cert, index) => (
            <article
              key={`${cert.index}-${cert.title}`}
              className="portfolio-card portfolio-enter portfolio-glow-surface group relative flex h-full flex-col overflow-hidden rounded-2xl border border-electric/15 p-5 sm:p-6"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <div
                className="portfolio-accent-strip absolute inset-x-0 top-0 h-0.5 opacity-80"
                aria-hidden="true"
              />

              {cert.images?.length || cert.image ? (
                <button
                  type="button"
                  onClick={() => setSelectedCertificate(cert)}
                  className="relative aspect-video w-full cursor-pointer overflow-hidden rounded-xl border border-border/80 bg-background/80 p-2 text-left transition-colors hover:border-electric/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label={`View full-size certificate for ${cert.title}`}
                >
                  {cert.images?.length ? (
                    <CertificateSlideshow
                      images={cert.images}
                      alt={`${cert.title} certificate`}
                      className="h-full w-full transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                  ) : cert.image ? (
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                  ) : null}
                  <span className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-electric/25 bg-background/90 px-3 py-1 text-[0.68rem] font-semibold text-foreground shadow-sm backdrop-blur-sm transition-colors group-hover:border-electric/50 group-hover:text-electric">
                    <Maximize2 className="size-3" aria-hidden="true" />
                    Preview
                  </span>
                </button>
              ) : (
                <div className="flex aspect-video w-full flex-col items-center justify-center gap-2.5 rounded-xl border border-dashed border-electric/25 bg-background/60 p-6 text-center">
                  <div className="inline-flex size-10 items-center justify-center rounded-lg bg-electric/10 text-electric">
                    <Award className="size-5" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Certificate image will be added
                  </p>
                </div>
              )}

              <div className="mt-5 flex flex-1 flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[0.7rem] font-bold uppercase tracking-[0.08em] text-electric">
                    <Award className="size-3.5" aria-hidden="true" />
                    Certificate {cert.index} · {cert.category}
                  </span>
                  {cert.date ? (
                    <span className="text-xs font-medium text-muted-foreground">{cert.date}</span>
                  ) : null}
                </div>

                <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-foreground">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-electric">{cert.label}</p>
                {cert.organization ? (
                  <p className="mt-1 text-xs text-muted-foreground">{cert.organization}</p>
                ) : null}

                {cert.meta?.length ? (
                  <dl className="mt-auto flex flex-wrap gap-x-6 gap-y-2 border-t border-border/70 pt-4 text-sm">
                    {cert.meta.map((entry) => (
                      <div key={entry.label}>
                        <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                          {entry.label}
                        </dt>
                        <dd className="font-display text-sm font-semibold text-foreground">
                          {entry.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Lightbox Modal for Full-Size Certificate Preview */}
      <Dialog
        open={selectedCertificate !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedCertificate(null);
        }}
      >
        <DialogContent className="max-h-[92vh] overflow-y-auto p-4 sm:max-w-5xl sm:p-6">
          {selectedCertificate ? (
            <>
              <DialogHeader>
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-electric">
                  Certificate {selectedCertificate.index} · {selectedCertificate.category}
                  {selectedCertificate.date ? ` · ${selectedCertificate.date}` : ""}
                </p>
                <DialogTitle className="pr-8 font-display text-xl sm:text-2xl">
                  {selectedCertificate.title}
                </DialogTitle>
                <DialogDescription className="text-sm text-muted-foreground">
                  {selectedCertificate.label}
                  {selectedCertificate.organization
                    ? ` — ${selectedCertificate.organization}`
                    : ""}
                </DialogDescription>
              </DialogHeader>
              {selectedCertificate.images?.length ? (
                <div className="mt-2 overflow-hidden rounded-xl border border-border bg-muted/30 p-2">
                  <CertificateSlideshow
                    images={selectedCertificate.images}
                    alt={`${selectedCertificate.title} full certificate`}
                    className="aspect-video max-h-[72vh] w-full"
                  />
                </div>
              ) : selectedCertificate.image ? (
                <div className="mt-2 overflow-hidden rounded-xl border border-border bg-muted/30 p-2">
                  <img
                    src={selectedCertificate.image}
                    alt={`${selectedCertificate.title} full certificate`}
                    className="max-h-[72vh] w-full object-contain"
                  />
                </div>
              ) : null}
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </main>
  );
}

export function WorkshopsPage() {
  const icons = [Plane, Cpu, Network, Cloud, Sparkles] as const;
  const [selectedWorkshopCert, setSelectedWorkshopCert] = useState<
    (typeof workshops)[number] | null
  >(null);

  const certifiedWorkshops = workshops.filter((w) => !w.isOngoing);
  const ongoingWorkshops = workshops.filter((w) => w.isOngoing);

  return (
    <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      {/* 1. SECTION INTRODUCTION */}
      <section className="portfolio-enter portfolio-hero-surface relative overflow-hidden rounded-2xl border border-electric/15 p-7 sm:p-10">
        <div
          className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-electric/12 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-20 left-1/3 size-56 rounded-full bg-violet/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative max-w-3xl">
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-electric">
            <span className="h-px w-8 bg-electric" aria-hidden="true" /> PROFESSIONAL DEVELOPMENT
          </p>
          <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
            Learning today.{" "}
            <span className="bg-gradient-to-r from-electric to-violet bg-clip-text text-transparent">
              Engineering tomorrow.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
            Building technical knowledge through industry-focused workshops, professional training
            and emerging technologies.
          </p>
        </div>
      </section>

      {/* 2. CERTIFICATES GRID (01–05) */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {certifiedWorkshops.map((workshop, idx) => {
          const Icon = icons[idx] ?? Zap;
          return (
            <article
              key={workshop.title}
              className="portfolio-card portfolio-enter portfolio-glow-surface group relative flex h-full flex-col overflow-hidden rounded-2xl border border-electric/15 p-5 sm:p-6"
              style={{ animationDelay: `${idx * 65}ms` }}
            >
              <div
                className="portfolio-accent-strip absolute inset-x-0 top-0 h-0.5 opacity-80"
                aria-hidden="true"
              />

              {workshop.certificateImage ? (
                <button
                  type="button"
                  onClick={() => setSelectedWorkshopCert(workshop)}
                  className="relative aspect-video w-full cursor-pointer overflow-hidden rounded-xl border border-border/80 bg-background/85 p-2 text-left transition-colors hover:border-electric/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label={`View full-size certificate for ${workshop.title}`}
                >
                  <img
                    src={workshop.certificateImage}
                    alt={`${workshop.title} certificate`}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-electric/25 bg-background/90 px-3 py-1 text-[0.68rem] font-semibold text-foreground shadow-sm backdrop-blur-sm transition-colors group-hover:border-electric/50 group-hover:text-electric">
                    <Maximize2 className="size-3" aria-hidden="true" />
                    Preview
                  </span>
                </button>
              ) : null}

              <div className="mt-5 flex flex-1 flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.08em] text-electric">
                    <Icon className="size-3.5" aria-hidden="true" />
                    {workshop.index} · {workshop.type}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <Calendar className="size-3.5 text-electric" aria-hidden="true" />
                    {workshop.periodValue}
                  </span>
                </div>

                <h2 className="mt-2.5 font-display text-xl font-semibold leading-snug text-foreground">
                  {workshop.title}
                </h2>
                {workshop.provider ? (
                  <p className="mt-1 text-xs font-semibold text-electric">{workshop.provider}</p>
                ) : null}

                <div className="mt-auto border-t border-border/70 pt-3.5 mt-4">
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.08em] text-muted-foreground">
                    Focus
                  </p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{workshop.focus}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* 3. ONGOING PROGRAMME (SEPARATE RECORD) */}
      {ongoingWorkshops.map((workshop) => (
        <section
          key={workshop.title}
          className="portfolio-card portfolio-enter portfolio-glow-surface relative mt-8 overflow-hidden rounded-2xl border border-violet/30 p-6 sm:p-7"
        >
          <div
            className="portfolio-accent-strip absolute inset-x-0 top-0 h-0.5 opacity-85"
            aria-hidden="true"
          />
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet/20 to-electric/15 text-violet">
                <Sparkles className="size-5" aria-hidden="true" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-display text-xs font-bold tracking-[0.08em] text-muted-foreground">
                    {workshop.index}
                  </span>
                  <h2 className="font-display text-xl font-semibold text-foreground">
                    {workshop.title}
                  </h2>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-violet/30 bg-violet/10 px-3 py-0.5 text-[0.68rem] font-bold uppercase tracking-[0.06em] text-violet">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet" aria-hidden="true" />
                    Ongoing · {workshop.periodValue}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Focus: {workshop.focus}
                </p>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Lightbox Modal for Full-Size Original Certificate Preview */}
      <Dialog
        open={selectedWorkshopCert !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedWorkshopCert(null);
        }}
      >
        <DialogContent className="max-h-[92vh] overflow-y-auto p-4 sm:max-w-5xl sm:p-6">
          {selectedWorkshopCert ? (
            <>
              <DialogHeader>
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-electric">
                  {selectedWorkshopCert.index} · {selectedWorkshopCert.type} ·{" "}
                  {selectedWorkshopCert.periodValue}
                </p>
                <DialogTitle className="pr-8 font-display text-xl sm:text-2xl">
                  {selectedWorkshopCert.title}
                </DialogTitle>
                {selectedWorkshopCert.provider ? (
                  <DialogDescription className="text-sm text-muted-foreground">
                    {selectedWorkshopCert.provider}
                  </DialogDescription>
                ) : null}
              </DialogHeader>
              {selectedWorkshopCert.certificateImage ? (
                <div className="mt-2 overflow-hidden rounded-xl border border-border bg-muted/30 p-2">
                  <img
                    src={selectedWorkshopCert.certificateImage}
                    alt={`${selectedWorkshopCert.title} full certificate`}
                    className="max-h-[72vh] w-full object-contain"
                  />
                </div>
              ) : null}
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </main>
  );
}

export function ContactPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      {/* 1. HERO */}
      <section className="portfolio-enter portfolio-hero-surface relative overflow-hidden rounded-2xl border border-electric/15 p-7 sm:p-10 lg:p-12">
        <div
          className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-electric/12 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-20 left-1/3 size-56 rounded-full bg-violet/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative max-w-3xl">
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-electric">
            <span className="h-px w-8 bg-electric" aria-hidden="true" /> CONTACT
          </p>
          <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
            Let’s{" "}
            <span className="bg-gradient-to-r from-electric to-violet bg-clip-text text-transparent">
              connect.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
            For engineering collaborations, research opportunities, and creative inquiries, reach out
            directly through any of the channels below.
          </p>
        </div>
      </section>

      {/* 2. CONTACT CARDS & ONLINE PRESENCE */}
      <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="grid gap-4 sm:grid-cols-2">
          <a
            className="portfolio-card portfolio-enter portfolio-glow-surface group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-electric/15 p-6"
            href={`mailto:${contactDetails.email}`}
          >
            <div
              className="portfolio-accent-strip absolute inset-x-0 top-0 h-0.5 opacity-80"
              aria-hidden="true"
            />
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-electric/15 to-violet/15 text-electric">
                <Mail className="size-5" aria-hidden="true" />
              </span>
              <ArrowUpRight
                className="size-4 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-electric"
                aria-hidden="true"
              />
            </div>
            <div className="mt-5 min-w-0">
              <span className="block text-[0.7rem] font-bold uppercase tracking-[0.08em] text-electric">
                Email
              </span>
              <span className="mt-1.5 block break-all font-display text-base font-semibold text-foreground">
                {contactDetails.email}
              </span>
            </div>
          </a>

          <a
            className="portfolio-card portfolio-enter portfolio-glow-surface group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-electric/15 p-6"
            style={{ animationDelay: "60ms" }}
            href={`tel:${contactDetails.phone.replaceAll(" ", "")}`}
          >
            <div
              className="portfolio-accent-strip absolute inset-x-0 top-0 h-0.5 opacity-80"
              aria-hidden="true"
            />
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-electric/15 to-violet/15 text-electric">
                <Phone className="size-5" aria-hidden="true" />
              </span>
              <ArrowUpRight
                className="size-4 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-electric"
                aria-hidden="true"
              />
            </div>
            <div className="mt-5 min-w-0">
              <span className="block text-[0.7rem] font-bold uppercase tracking-[0.08em] text-electric">
                Phone
              </span>
              <span className="mt-1.5 block font-display text-base font-semibold text-foreground">
                {contactDetails.phone}
              </span>
            </div>
          </a>

          <div
            className="portfolio-card portfolio-enter portfolio-glow-surface relative flex min-w-0 items-center gap-4 overflow-hidden rounded-2xl border border-electric/15 p-6 sm:col-span-2"
            style={{ animationDelay: "120ms" }}
          >
            <div
              className="portfolio-accent-strip absolute inset-x-0 top-0 h-0.5 opacity-80"
              aria-hidden="true"
            />
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-electric/15 to-violet/15 text-electric">
              <MapPin className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="block text-[0.7rem] font-bold uppercase tracking-[0.08em] text-electric">
                Based in
              </span>
              <span className="mt-1 block font-display text-base font-semibold text-foreground">
                {contactDetails.location}
              </span>
            </div>
          </div>
        </div>

        {/* 3. ONLINE PRESENCE (LINKEDIN ONLY) */}
        <section
          className="portfolio-card portfolio-enter portfolio-glow-surface relative flex flex-col justify-between overflow-hidden rounded-2xl border border-electric/20 p-7 sm:p-8"
          style={{ animationDelay: "90ms" }}
        >
          <div
            className="portfolio-accent-strip absolute inset-x-0 top-0 h-0.5 opacity-90"
            aria-hidden="true"
          />
          <div>
            <SectionLabel>Online Presence</SectionLabel>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Find me around the web.
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Connect with me professionally on LinkedIn to follow my engineering journey, research,
              and updates.
            </p>
          </div>
          <div className="mt-8">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <a href={contactDetails.linkedin} target="_blank" rel="noreferrer">
                <Linkedin aria-hidden="true" /> Connect on LinkedIn <ExternalLink aria-hidden="true" />
              </a>
            </Button>
          </div>
        </section>
      </div>

      {/* 4. REFINED FOOTER LOCATION */}
      <footer className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-border/80 pt-6 text-xs font-medium text-muted-foreground">
        <span className="inline-flex items-center gap-2.5">
          <Waves className="size-4 text-electric" aria-hidden="true" />
          <span>{contactDetails.location}</span>
        </span>
        <span>Electrical &amp; Electronics Engineering</span>
      </footer>
    </main>
  );
}