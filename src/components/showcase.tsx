"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, Lock, Star } from "lucide-react";
import { DASHBOARD_SIZE, PulseOpsDashboard } from "@/components/pulseops-dashboard";
import { PhoneFrame } from "@/components/phone-frame";
import { ScaledStage } from "@/components/scaled-stage";
import { showcase } from "@/content/projects";

function Panel({ slug }: { slug: string }) {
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
          priority
        />
      </div>
    );
  }

  // EatAndTrack: three phone screens on a dark stage.
  const screens = [
    ["01-dashboard.webp", "Dashboard with energy budget and macro rings"],
    ["02-choose-method.webp", "Choosing how to log a meal"],
    ["03-weekly-insights.webp", "Weekly nutrition insights"],
  ];
  return (
    <div className="relative flex aspect-[1000/572] w-full items-center justify-center gap-[4%] overflow-hidden bg-[radial-gradient(ellipse_at_center,#1b1730_0%,#0b0b0d_70%)] pt-[6%]">
      {screens.map(([file, alt], i) => (
        <PhoneFrame
          key={file}
          src={`/projects/eat-and-track/${file}`}
          alt={`EatAndTrack: ${alt}`}
          sizes="(min-width: 768px) 260px, 30vw"
          className={`w-[24%] ${i === 1 ? "-translate-y-[4%]" : "translate-y-[6%]"}`}
        />
      ))}
    </div>
  );
}

export function Showcase() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const project = showcase[active];

  const onKeyDown = (e: KeyboardEvent) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (active + delta + showcase.length) % showcase.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="work" aria-label="Featured projects" className="scroll-mt-20 pt-14">
      <div role="tablist" aria-label="Featured projects" className="flex flex-wrap gap-2 sm:gap-2.5" onKeyDown={onKeyDown}>
        {showcase.map((p, i) => {
          const selected = i === active;
          return (
            <button
              key={p.slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`tab-${p.slug}`}
              aria-selected={selected}
              aria-controls={`panel-${p.slug}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={`h-9 rounded-full px-4 text-sm font-medium sm:h-10 sm:text-[15px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-6 ${
                selected
                  ? "bg-foreground text-background"
                  : "border border-border bg-surface-2 text-foreground hover:border-border-strong"
              }`}
            >
              {p.name}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${project.slug}`}
        aria-labelledby={`tab-${project.slug}`}
        className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0d] text-white shadow-[0_30px_80px_-30px_rgb(0_0_0/0.6)] dark:border-border"
      >
        {/* Browser chrome */}
        <div className="flex items-center gap-3 border-b border-white/[0.07] px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span className="hidden gap-2 text-white/50 sm:flex" aria-hidden>
            <ChevronLeft className="size-4" />
            <ChevronRight className="size-4" />
          </span>
          <a
            href={project.href}
            target="_blank"
            rel="noreferrer"
            className="mx-auto flex h-7 w-full max-w-[34rem] min-w-0 items-center justify-center gap-1.5 rounded-md bg-white/[0.07] px-3 text-xs text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-accent"
          >
            <Lock className="size-3 shrink-0" />
            <span className="truncate">{project.displayUrl}</span>
          </a>
          <Star className="hidden size-4 text-white/50 sm:block" aria-hidden />
        </div>

        <Panel slug={project.slug} />
      </div>
    </section>
  );
}
