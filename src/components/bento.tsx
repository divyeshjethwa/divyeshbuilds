import Image from "next/image";
import type { ReactNode } from "react";
import { Accessibility, Activity, ArrowRight, Apple, BrainCircuit, Command, Layers, Layers2, Type } from "lucide-react";
import { PhoneFrame } from "@/components/phone-frame";
import { UptimeChart } from "@/components/uptime-chart";
import Link from "next/link";
import { allProjects, projects, type Project } from "@/content/projects";

const card =
  "group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors";
const linkCard = `${card} hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`;

function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="shrink-0 rounded-full border border-border bg-surface-2 px-2.5 py-1 text-[11px] text-foreground/85">
      {children}
    </span>
  );
}

function CardHead({
  project,
  icon,
}: {
  project: Project;
  icon: ReactNode;
}) {
  return (
    <div className="px-6 pt-6 sm:px-7">
      <div className="flex items-start justify-between gap-3">
        <h3 className="flex items-center gap-3 text-xl font-semibold tracking-tight">
          {icon}
          {project.name}
        </h3>
        {project.badge && <Badge>{project.badge}</Badge>}
      </div>
      <p className="mt-2 max-w-[22rem] text-[15px] leading-snug text-muted">{project.summary}</p>
    </div>
  );
}

function ProjectCard({
  project,
  icon,
  className = "",
  children,
}: {
  project: Project;
  icon: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${project.name}: ${project.summary}`}
      className={`${linkCard} ${className}`}
    >
      <CardHead project={project} icon={icon} />
      {children}
    </a>
  );
}

const iconClass = "size-6 shrink-0";

/**
 * A cropped, zoomed window onto a 1440×900 screenshot.
 * `zoom` is relative to the card width; `x`/`y` shift the crop (percent of the image).
 */
function ScreenshotArt({
  src,
  alt,
  zoom = 1,
  x = 0,
  y = 0,
}: {
  src: string;
  alt: string;
  zoom?: number;
  x?: number;
  y?: number;
}) {
  return (
    <div className="relative mx-6 mt-5 h-36 flex-1 overflow-hidden rounded-t-lg border border-b-0 border-white/10 bg-black sm:mx-7">
      <div
        className="absolute top-0 left-0 aspect-[1440/900] transition-transform duration-500 group-hover:scale-[1.02]"
        style={{ width: `${zoom * 100}%`, translate: `-${x}% -${y}%` }}
      >
        <Image src={src} alt={alt} fill sizes={`(min-width: 1024px) ${Math.round(560 * zoom)}px, ${Math.round(zoom * 100)}vw`} className="object-cover" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-surface to-transparent" />
    </div>
  );
}

export function Bento() {
  const { pulseops, eatandtrack, pocketui, glyph, memcore } = projects;

  return (
    <section id="highlights" aria-labelledby="highlights-title" className="scroll-mt-20 pt-16 pb-12 sm:pt-20 sm:pb-14">
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
        <h2 id="highlights-title" className="text-[2rem] leading-[1.1] font-bold tracking-[-0.03em] sm:text-[2.6rem]">
          Frontend depth.
          <br />
          <span className="text-subtle">End-to-end ownership.</span>
        </h2>
        <p className="max-w-[31rem] text-lg leading-snug text-muted lg:justify-self-end">
          I design and build web and mobile experiences, own end-to-end delivery, and work across
          backend services and APIs, with PostgreSQL for reliable, scalable data.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Row 1 */}
        <ProjectCard
          project={pulseops}
          icon={<Activity className={iconClass} strokeWidth={1.75} />}
          className="h-[22rem] lg:col-span-7"
        >
          <div className="relative mx-6 mt-6 flex-1 overflow-hidden rounded-t-xl border border-b-0 border-white/10 bg-[#0f0f12] text-white sm:mx-7">
            <div className="flex items-center justify-between px-4 pt-4">
              <span className="text-[13px] font-medium">Uptime</span>
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[#0d2a17] px-2 py-1 text-[11px] text-[#4ade80]">
                <span className="size-1.5 rounded-full bg-[#22c55e]" />
                Operational
              </span>
            </div>
            <UptimeChart width={600} height={110} className="absolute inset-x-0 bottom-0 h-[58%] w-full" />
          </div>
        </ProjectCard>

        <ProjectCard
          project={eatandtrack}
          icon={<Apple className={iconClass} strokeWidth={1.75} />}
          className="h-[22rem] lg:col-span-5"
        >
          <div className="relative mt-5 flex-1 overflow-hidden">
            <div className="absolute top-0 left-1/2 w-[58%] max-w-[13.5rem] -translate-x-1/2 transition-transform duration-500 group-hover:-translate-y-1">
              <PhoneFrame src="/projects/eat-and-track/01-dashboard.webp" alt="EatAndTrack dashboard" sizes="220px" />
            </div>
          </div>
        </ProjectCard>

        {/* Row 2 */}
        <ProjectCard
          project={pocketui}
          icon={<Layers className={iconClass} strokeWidth={1.75} />}
          className="h-[17rem] lg:col-span-5"
        >
          <ScreenshotArt
            src="/projects/pocketui/02-buttons-dark.jpg"
            alt="PocketUI button variants"
            zoom={1.9} x={21} y={5}
          />
        </ProjectCard>

        <div className={`${card} h-[17rem] lg:col-span-7`}>
          <div className="px-6 pt-6 sm:px-7">
            <h3 className="flex items-center gap-3 text-xl font-semibold tracking-tight">
              <Layers2 className={iconClass} strokeWidth={1.75} />
              Built for real use.
            </h3>
            <p className="mt-2 max-w-[26rem] text-[15px] leading-snug text-muted">
              Interfaces that are performance-focused, accessible and a delight to use.
            </p>
          </div>
          <div className="mt-auto flex flex-wrap items-center gap-6 px-6 pt-6 pb-7 sm:px-7">
            <div className="flex items-center gap-3">
              <span className="flex gap-2" aria-hidden>
                <kbd className="grid size-10 place-items-center rounded-lg border border-border bg-surface-2 font-sans">
                  <Command className="size-4" />
                </kbd>
                <kbd className="grid size-10 place-items-center rounded-lg border border-border bg-surface-2 font-sans text-[15px]">
                  K
                </kbd>
              </span>
              <span className="text-[15px]">Keyboard shortcuts</span>
            </div>
            <span className="hidden h-10 w-px bg-border sm:block" aria-hidden />
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full border border-border bg-surface-2" aria-hidden>
                <Accessibility className="size-5" />
              </span>
              <span className="text-[15px] leading-tight">
                Accessibility
                <br />
                ready
              </span>
            </div>
          </div>
        </div>

        {/* Row 3: smaller builds */}
        <ProjectCard
          project={glyph}
          icon={<Type className={iconClass} strokeWidth={1.75} />}
          className="h-[17rem] lg:col-span-6"
        >
          <ScreenshotArt
            src="/projects/glyph-field/02-swirl.webp"
            alt="Glyph Field letters swirling around the cursor"
            zoom={1.15} x={6} y={8}
          />
        </ProjectCard>

        <ProjectCard
          project={memcore}
          icon={<BrainCircuit className={iconClass} strokeWidth={1.75} />}
          className="h-[17rem] lg:col-span-6"
        >
          <div className="relative mx-6 mt-5 flex-1 overflow-hidden rounded-t-lg border border-b-0 border-white/10 bg-[#0f0f12] px-4 py-3.5 font-mono text-[12px] leading-6 text-white/80 sm:mx-7">
            <div>
              <span className="text-[#60a5fa]">save_memory</span>
              <span className="text-white/45"> · stored in local SQLite</span>
            </div>
            <div>
              <span className="text-[#60a5fa]">search_memories</span>
              <span className="text-white/45"> · scoped per project</span>
            </div>
            <div>
              <span className="text-[#60a5fa]">list_memory_versions</span>
              <span className="text-white/45"> · full history</span>
            </div>
            <div>
              <span className="text-[#60a5fa]">restore_memory_version</span>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0f0f12] to-transparent" />
          </div>
        </ProjectCard>
      </div>

      <div className="mt-8 flex justify-center">
        <Link
          href="/projects"
          className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-surface-2 px-5 text-sm font-medium transition-colors hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          View all projects
          <span className="text-subtle">· {allProjects.length}</span>
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
