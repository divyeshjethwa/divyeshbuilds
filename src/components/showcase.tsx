"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { BrowserFrame, ProjectScreen } from "@/components/project-visual";
import { showcase } from "@/content/projects";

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

      <BrowserFrame
        project={project}
        role="tabpanel"
        id={`panel-${project.slug}`}
        aria-labelledby={`tab-${project.slug}`}
        className="mt-6"
      >
        <ProjectScreen slug={project.slug} priority />
      </BrowserFrame>
    </section>
  );
}
