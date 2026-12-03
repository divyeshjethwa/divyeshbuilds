import Image from "next/image";
import type { HTMLAttributes, ReactNode } from "react";
import { ChevronLeft, ChevronRight, Lock, Star } from "lucide-react";
import { DASHBOARD_SIZE, PulseOpsDashboard } from "@/components/pulseops-dashboard";
import { PhoneFrame } from "@/components/phone-frame";
import { ScaledStage } from "@/components/scaled-stage";
import type { Project } from "@/content/projects";

const frame =
  "overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0d] text-white shadow-[0_30px_80px_-30px_rgb(0_0_0/0.6)] dark:border-border";

function Lights() {
  return (
    <span className="flex gap-1.5" aria-hidden>
      <span className="size-2.5 rounded-full bg-[#ff5f57]" />
      <span className="size-2.5 rounded-full bg-[#febc2e]" />
      <span className="size-2.5 rounded-full bg-[#28c840]" />
    </span>
  );
}

/** Dark browser window with an address bar that links to the live site. */
export function BrowserFrame({
  project,
  className = "",
  children,
  ...rest
}: {
  project: Project;
  className?: string;
  children: ReactNode;
} & HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`${frame} ${className}`} {...rest}>
      <div className="flex items-center gap-3 border-b border-white/[0.07] px-4 py-2.5">
        <Lights />
        <span className="hidden gap-2 text-white/50 sm:flex" aria-hidden>
          <ChevronLeft className="size-4" />
          <ChevronRight className="size-4" />
        </span>
        <a
          href={project.links.live ?? project.href}
          target="_blank"
          rel="noreferrer"
          className="mx-auto flex h-7 w-full max-w-[34rem] min-w-0 items-center justify-center gap-1.5 rounded-md bg-white/[0.07] px-3 text-xs text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-accent"
        >
          <Lock className="size-3 shrink-0" />
          <span className="truncate">{project.displayUrl}</span>
        </a>
        <Star className="hidden size-4 text-white/50 sm:block" aria-hidden />
      </div>
      {children}
    </div>
  );
}

const eatScreens = [
  ["01-dashboard.webp", "Dashboard with energy budget and macro rings"],
  ["02-choose-method.webp", "Choosing how to log a meal"],
  ["03-weekly-insights.webp", "Weekly nutrition insights"],
];

/** The screen inside the frame for each featured project. */
export function ProjectScreen({ slug, priority = false }: { slug: string; priority?: boolean }) {
  if (slug === "pulseops") {
    return (
      <ScaledStage {...DASHBOARD_SIZE}>
        <PulseOpsDashboard />
      </ScaledStage>
    );
  }

  if (slug === "pocketui") {
    return (
      <div className="relative aspect-[1000/572] w-full">
        <Image
          src="/projects/pocketui/02-buttons-dark.jpg"
          alt="PocketUI Storybook showing every Button variant in the dark theme"
          fill
          sizes="(min-width: 1152px) 1100px, 100vw"
          className="object-cover object-top-left"
          priority={priority}
        />
      </div>
    );
  }

  if (slug === "portfolio-assistant") {
    return (
      <div className="relative aspect-[1000/572] w-full">
        <Image
          src="/projects/portfolio-assistant/chat-dark.jpg"
          alt="The portfolio homepage with the chat open, answering a question about PocketUI"
          fill
          sizes="(min-width: 1152px) 1100px, 100vw"
          className="object-cover object-top-left"
          priority={priority}
        />
      </div>
    );
  }

  if (slug === "eatandtrack") {
    return (
      <div className="relative flex aspect-[1000/572] w-full items-center justify-center gap-[4%] overflow-hidden bg-[radial-gradient(ellipse_at_center,#1b1730_0%,#0b0b0d_70%)] pt-[6%]">
        {eatScreens.map(([file, alt], i) => (
          <PhoneFrame
            key={file}
            src={`/projects/eat-and-track/${file}`}
            alt={`EatAndTrack: ${alt}`}
            sizes="(min-width: 768px) 260px, 30vw"
            priority={priority}
            className={`w-[24%] ${i === 1 ? "-translate-y-[4%]" : "translate-y-[6%]"}`}
          />
        ))}
      </div>
    );
  }

  return null;
}

const memcoreLines: { kind: "prompt" | "call" | "out" | "gap"; text?: string; note?: string }[] = [
  { kind: "prompt", text: "npm run build && node dist/index.js" },
  { kind: "gap" },
  { kind: "call", text: "save_memory", note: '{ project: "pocketui", content: "Run npm test before opening a PR." }' },
  { kind: "out", text: "saved memory #12 in pocketui" },
  { kind: "call", text: "search_memories", note: '{ project: "pocketui", keyword: "test" }' },
  { kind: "out", text: "1 match · #12 Run npm test before opening a PR." },
  { kind: "call", text: "update_memory", note: '{ id: 12, content: "Run npm test and npm run build…" }' },
  { kind: "out", text: "updated #12 · previous content kept as version 1" },
  { kind: "call", text: "restore_memory_version", note: "{ memoryId: 12, versionId: 1 }" },
  { kind: "out", text: "restored version 1 · history intact" },
];

/** Terminal window showing MemCore's tools in use. */
export function MemcoreTerminal({ className = "" }: { className?: string }) {
  return (
    <div className={`${frame} ${className}`}>
      <div className="relative flex items-center border-b border-white/[0.07] px-4 py-2.5">
        <Lights />
        <span className="absolute inset-x-0 text-center text-xs text-white/55">memcore — local MCP server</span>
      </div>
      <div
        aria-label="Example MemCore session: saving, searching, updating and restoring a memory"
        role="img"
        className="overflow-x-auto px-5 py-5 font-mono text-[12px] leading-6 sm:px-7 sm:py-6 sm:text-[13px] sm:leading-7"
      >
        {memcoreLines.map((l, i) =>
          l.kind === "gap" ? (
            <div key={i} className="h-3" />
          ) : l.kind === "prompt" ? (
            <div key={i} className="whitespace-nowrap">
              <span className="text-[#4ade80]">$</span> <span className="text-white/90">{l.text}</span>
            </div>
          ) : l.kind === "call" ? (
            <div key={i} className="mt-2 whitespace-nowrap">
              <span className="text-[#60a5fa]">{l.text}</span> <span className="text-white/50">{l.note}</span>
            </div>
          ) : (
            <div key={i} className="whitespace-nowrap text-white/70">
              <span className="text-white/30">→</span> {l.text}
            </div>
          ),
        )}
      </div>
    </div>
  );
}
