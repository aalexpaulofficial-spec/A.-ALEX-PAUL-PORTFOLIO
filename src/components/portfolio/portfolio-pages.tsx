import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  BatteryCharging,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CircuitBoard,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Radio,
  Sparkles,
  Waves,
  Wrench,
} from "lucide-react";

import profileImage from "@/assets/alex-paul-profile.png.asset.json";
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

export function HomePage() {
  return (
    <main>
      <section className="portfolio-hero-surface overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
          <div className="portfolio-enter min-w-0">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-electric/20 bg-background/55 px-3 py-1.5 text-xs font-semibold text-electric backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-electric" aria-hidden="true" /> Electrical & Electronics Engineering
            </p>
            <h1 className="max-w-3xl break-words font-display text-5xl font-semibold leading-[1.03] text-foreground sm:text-6xl lg:text-7xl">
              A. ALEX
              <br />
              <span className="text-electric">PAUL</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-foreground/80">
              B.Tech Electrical and Electronics Engineering student at CHRIST University, Kengeri Campus, Bengaluru.
            </p>
            <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
              A curious engineering student exploring electrical systems, mobility, and thoughtful technology through research and hands-on projects.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/projects">Explore my work <ArrowRight aria-hidden="true" /></Link>
              </Button>
              <Button variant="outline" size="lg" disabled title="Your CV file has not been supplied yet">
                <Download aria-hidden="true" /> Download CV
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-muted-foreground">
              <span className="inline-flex items-center gap-2"><GraduationCap className="size-4 text-electric" aria-hidden="true" /> CHRIST University</span>
              <span className="hidden h-1 w-1 rounded-full bg-border sm:inline-block" aria-hidden="true" />
              <span>Kengeri Campus · Bengaluru</span>
            </div>
          </div>
          <div className="portfolio-enter mx-auto w-full max-w-[31rem] lg:ml-auto" style={{ animationDelay: "100ms" }}>
            <div className="portfolio-photo-frame rounded-md p-1">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(var(--radius)-2px)] bg-card">
                <img
                  src={profileImage.url}
                  alt="A. Alex Paul standing beside an electric vehicle"
                  className="h-full w-full object-cover object-[72%_center]"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-foreground/80 via-foreground/25 to-transparent p-5 pt-20 text-primary-foreground">
                  <div>
                    <p className="font-display text-lg font-semibold">A. Alex Paul</p>
                    <p className="mt-1 text-xs text-primary-foreground/80">Electrical & Electronics Engineering</p>
                  </div>
                  <span className="mb-1 rounded-full border border-primary-foreground/40 bg-foreground/20 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.08em] backdrop-blur-sm">Bengaluru</span>
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
              <span>Engineering · Energy · Mobility</span>
              <ArrowDownRight className="size-4 text-electric" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid gap-8 border-y border-border py-8 sm:grid-cols-3 sm:gap-6">
          <div>
            <SectionLabel>Focus</SectionLabel>
            <p className="font-display text-xl font-semibold text-foreground">Electrical systems</p>
          </div>
          <div>
            <SectionLabel>Currently exploring</SectionLabel>
            <p className="font-display text-xl font-semibold text-foreground">EV & battery intelligence</p>
          </div>
          <div className="flex items-end sm:justify-end">
            <Button asChild variant="link" className="px-0 text-foreground">
              <Link to="/about">More about me <ArrowUpRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}

export function AboutPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
      <PageIntro
        eyebrow="About me"
        title="Engineering with curiosity and purpose."
        description="My path brings together electrical engineering, research, creative production, and community service."
      />

      <section className="mt-12 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <article className="portfolio-card rounded-md border border-border bg-card p-6 sm:p-8">
          <div className="mb-7 inline-flex size-11 items-center justify-center rounded-md bg-accent text-accent-foreground">
            <GraduationCap className="size-5" aria-hidden="true" />
          </div>
          <SectionLabel>Education</SectionLabel>
          <h2 className="font-display text-xl font-semibold text-foreground">B.Tech Electrical and Electronics Engineering</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">CHRIST University, Kengeri Campus, Bengaluru</p>
        </article>

        <div className="grid gap-5 sm:grid-cols-2">
          <article className="portfolio-card rounded-md border border-electric/20 bg-card p-6 sm:p-7">
            <div className="mb-6 inline-flex size-11 items-center justify-center rounded-md bg-electric/10 text-electric">
              <Lightbulb className="size-5" aria-hidden="true" />
            </div>
            <SectionLabel>Leadership & entrepreneurship · 2026</SectionLabel>
            <h2 className="font-display text-xl font-semibold text-foreground">Founder & CEO — Flamesone</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">Founded a technology initiative focused on engineering, AI and innovative digital products.</p>
            <a className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-electric" href="https://flamesone.com" target="_blank" rel="noreferrer">
              flamesone.com <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </article>

          <article className="portfolio-card rounded-md border border-electric/20 bg-card p-6 sm:p-7">
            <div className="mb-6 inline-flex size-11 items-center justify-center rounded-md bg-electric/10 text-electric">
              <CircuitBoard className="size-5" aria-hidden="true" />
            </div>
            <SectionLabel>Research · April–July 2026</SectionLabel>
            <h2 className="font-display text-xl font-semibold text-foreground">Research Intern — Flamesone</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">Researched embedded electrical safety systems designed to detect short circuits, trigger protective shutdowns and provide real-time mobile alerts.</p>
            <p className="mt-4 text-xs leading-5 text-muted-foreground">Embedded Systems · Electrical Safety · Fault Detection · Protective Systems</p>
          </article>
        </div>
      </section>

      <section className="mt-16">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <SectionLabel>Beyond the classroom</SectionLabel>
            <h2 className="font-display text-2xl font-semibold text-foreground">Creative work, service, and community</h2>
          </div>
          <span className="text-xs font-medium text-muted-foreground">2025 — present</span>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <article className="portfolio-card rounded-md border border-border bg-card p-6">
            <div className="flex gap-4">
              <div className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-secondary text-foreground"><Sparkles className="size-5" aria-hidden="true" /></div>
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.06em] text-electric">CAPS Club · 2025–2026</p>
                <h3 className="mt-2 font-display text-lg font-semibold text-foreground">Media, PR & Design</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">CHRIST University, Kengeri — contributed to media activities, public relations, and creative design.</p>
              </div>
            </div>
          </article>
          <article className="portfolio-card rounded-md border border-border bg-card p-6">
            <div className="flex gap-4">
              <div className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-secondary text-foreground"><Wrench className="size-5" aria-hidden="true" /></div>
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.06em] text-electric">Technical media & creative production</p>
                <h3 className="mt-2 font-display text-lg font-semibold text-foreground">8+ years creating</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">Live streaming, video editing, and graphic design; involved in website development since 2026.</p>
              </div>
            </div>
          </article>
          <article className="portfolio-card rounded-md border border-border bg-card p-6">
            <div className="flex gap-4">
              <div className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-secondary text-foreground"><HeartHandshake className="size-5" aria-hidden="true" /></div>
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.06em] text-electric">University volunteer · 2025–2026</p>
                <h3 className="mt-2 font-display text-lg font-semibold text-foreground">Volunteering & creative support</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">Participated in volunteering, media coverage, and creative design activities.</p>
              </div>
            </div>
          </article>
          <article className="portfolio-card rounded-md border border-border bg-card p-6">
            <div className="flex gap-4">
              <div className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-secondary text-foreground"><BookOpen className="size-5" aria-hidden="true" /></div>
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.06em] text-electric">Social service initiatives</p>
                <h3 className="mt-2 font-display text-lg font-semibold text-foreground">Learning & everyday support</h3>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">
                  <li>Supported underprivileged students with educational supplies and books.</li>
                  <li>Provided food and financial assistance for medicines to people living on the streets.</li>
                  <li>Distributed books, sketch pens, and colouring materials to children.</li>
                </ul>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="mt-6 rounded-md border border-border bg-secondary/60 p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <div className="inline-flex size-11 shrink-0 items-center justify-center rounded-md bg-card text-electric"><Building2 className="size-5" aria-hidden="true" /></div>
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.06em] text-electric">Service-learning project · Ongoing</p>
            <h3 className="mt-2 font-display text-xl font-semibold text-foreground">NGO Electrical Automation</h3>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">Working on supporting NGOs with limited electrical infrastructure by exploring electrical automation solutions to improve their facilities.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<(typeof portfolioProjects)[number] | null>(null);

  return (
    <main className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
      <PageIntro
        eyebrow="Selected projects"
        title="Ideas explored through engineering."
        description="Academic and engineering work across experimental physics, embedded systems, electric mobility, and energy."
      />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {portfolioProjects.map((project, index) => (
          <article key={project.title} className="portfolio-card flex min-w-0 flex-col overflow-hidden rounded-md border border-border bg-card">
            <div className="project-image-space aspect-[16/10]" aria-hidden="true" />
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <span className="text-xs font-bold uppercase tracking-[0.08em] text-electric">Project {String(index + 1).padStart(2, "0")}</span>
                {"status" in project ? <span className="rounded-full border border-electric/20 bg-electric/10 px-2.5 py-1 text-[0.65rem] font-semibold text-electric">{project.status}</span> : null}
              </div>
              <h2 className="font-display text-lg font-semibold leading-6 text-foreground">{project.title}</h2>
              <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.slice(0, 3).map((technology) => (
                  <span key={technology} className="rounded-sm bg-secondary px-2 py-1 text-[0.68rem] font-medium text-secondary-foreground">{technology}</span>
                ))}
                {project.technologies.length > 3 ? <span className="rounded-sm bg-secondary px-2 py-1 text-[0.68rem] font-medium text-secondary-foreground">+{project.technologies.length - 3}</span> : null}
              </div>
              <Button variant="link" className="mt-auto w-fit px-0 pt-6 text-foreground" onClick={() => setSelectedProject(project)}>
                View Details <ArrowUpRight aria-hidden="true" />
              </Button>
            </div>
          </article>
        ))}
      </div>

      <Dialog open={selectedProject !== null} onOpenChange={(open) => { if (!open) setSelectedProject(null); }}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
          {selectedProject ? (
            <>
              <DialogHeader>
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-electric">Project details{"status" in selectedProject ? ` · ${selectedProject.status}` : ""}</p>
                <DialogTitle className="pr-7 font-display text-2xl leading-tight">{selectedProject.title}</DialogTitle>
                <DialogDescription className="pt-2 leading-7">{selectedProject.description}</DialogDescription>
              </DialogHeader>
              <div className="mt-2">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">Technologies</p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((technology) => (
                    <span key={technology} className="rounded-sm border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground">{technology}</span>
                  ))}
                </div>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </main>
  );
}

export function SkillsPage() {
  const icons = [Wrench, CircuitBoard, BatteryCharging] as const;

  return (
    <main className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
      <PageIntro
        eyebrow="Technical skills"
        title="Tools and systems across my project work."
        description="A focused view of the tools and technical areas represented in my academic and engineering projects."
      />
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {skillGroups.map((group, index) => {
          const Icon = icons[index] ?? Wrench;
          return (
            <article key={group.title} className="portfolio-card rounded-md border border-border bg-card p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <div className="inline-flex size-11 items-center justify-center rounded-md bg-accent text-accent-foreground"><Icon className="size-5" aria-hidden="true" /></div>
                <span className="font-display text-sm font-semibold text-muted-foreground">{group.index} / 03</span>
              </div>
              <h2 className="mt-7 min-h-14 font-display text-xl font-semibold leading-7 text-foreground">{group.title}</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span key={skill} className="rounded-sm border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-secondary-foreground">{skill}</span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}

export function AchievementsPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
      <PageIntro
        eyebrow="Achievements"
        title="Milestones worth remembering."
        description="Recognition for curiosity, initiative, and work across battery intelligence and financial awareness."
      />
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {achievementItems.map((item, index) => (
          <article key={item.name} className="portfolio-card relative overflow-hidden rounded-md border border-border bg-card p-6 sm:p-8">
            <span className="pointer-events-none absolute right-4 top-1 font-display text-7xl font-semibold text-secondary sm:right-8 sm:text-8xl" aria-hidden="true">{item.index}</span>
            <div className="relative">
              <div className="mb-8 inline-flex size-12 items-center justify-center rounded-md bg-electric/10 text-electric"><Award className="size-5" aria-hidden="true" /></div>
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-electric">Recognition {String(index + 1).padStart(2, "0")}</p>
              <h2 className="mt-3 max-w-lg font-display text-2xl font-semibold leading-tight text-foreground">{item.name}</h2>
              <p className="mt-5 font-display text-xl font-semibold text-foreground">{item.distinction}</p>
              <p className="mt-2 text-sm text-muted-foreground">{item.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

export function WorkshopsPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
      <PageIntro
        eyebrow="Learning record"
        title="Workshops & Certifications"
        description="A growing record of workshops and certifications connected to engineering and creative practice."
      />
      {workshops.length > 0 ? (
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {workshops.map((workshop) => (
            <article key={workshop.title} className="rounded-md border border-border bg-card p-6">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-electric">{workshop.year}</p>
              <h2 className="mt-2 font-display text-lg font-semibold text-foreground">{workshop.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{workshop.provider}</p>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-10 border-y border-border py-10">
          <div className="flex max-w-xl items-start gap-4">
            <div className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-secondary text-electric"><Radio className="size-5" aria-hidden="true" /></div>
            <div>
              <h2 className="font-display text-lg font-semibold text-foreground">Your learning record</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Workshop and certification details will appear here once they’re added.</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export function ContactPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
      <PageIntro
        eyebrow="Contact"
        title="Let’s connect."
        description="For engineering, research, and creative collaborations, reach out through any of the channels below."
      />
      <div className="mt-10 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-3 sm:grid-cols-2">
          <a className="portfolio-card flex min-w-0 items-center gap-4 rounded-md border border-border bg-card p-5" href={`mailto:${contactDetails.email}`}>
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground"><Mail className="size-5" aria-hidden="true" /></span>
            <span className="min-w-0"><span className="block text-xs font-semibold text-muted-foreground">Email</span><span className="mt-1 block break-all text-sm font-semibold text-foreground">{contactDetails.email}</span></span>
          </a>
          <a className="portfolio-card flex min-w-0 items-center gap-4 rounded-md border border-border bg-card p-5" href={`tel:${contactDetails.phone.replaceAll(" ", "")}`}>
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground"><Phone className="size-5" aria-hidden="true" /></span>
            <span className="min-w-0"><span className="block text-xs font-semibold text-muted-foreground">Phone</span><span className="mt-1 block text-sm font-semibold text-foreground">{contactDetails.phone}</span></span>
          </a>
          <div className="flex min-w-0 items-center gap-4 rounded-md border border-border bg-card p-5 sm:col-span-2">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground"><MapPin className="size-5" aria-hidden="true" /></span>
            <span className="min-w-0"><span className="block text-xs font-semibold text-muted-foreground">Based in</span><span className="mt-1 block text-sm font-semibold text-foreground">{contactDetails.location}</span></span>
          </div>
        </div>
        <section className="portfolio-hero-surface flex flex-col justify-between rounded-md border border-border p-6 sm:p-8">
          <div>
            <SectionLabel>Online</SectionLabel>
            <h2 className="font-display text-2xl font-semibold text-foreground">Find me around the web.</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">Follow my professional journey and explore my work.</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="outline">
              <a href={contactDetails.linkedin} target="_blank" rel="noreferrer"><Linkedin aria-hidden="true" /> LinkedIn <ExternalLink aria-hidden="true" /></a>
            </Button>
            <Button asChild variant="outline">
              <a href={contactDetails.github} target="_blank" rel="noreferrer"><Github aria-hidden="true" /> GitHub <ExternalLink aria-hidden="true" /></a>
            </Button>
          </div>
        </section>
      </div>
      <div className="mt-10 flex items-center gap-3 border-t border-border pt-6 text-sm text-muted-foreground">
        <Waves className="size-4 text-electric" aria-hidden="true" /> Hubballi, Karnataka, India
      </div>
    </main>
  );
}