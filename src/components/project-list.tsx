"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { allProjects, platformLabels, type Platform } from "@/content/projects";

type Filter = "all" | Platform;

const filters: Filter[] = [
  "all",
  ...(Object.keys(platformLabels) as Platform[]).filter((p) =>
    allProjects.some((project) => project.platform === p),
  ),
];

const cols = "md:grid-cols-[64px_160px_minmax(0,1fr)_minmax(0,260px)_110px]";

export function ProjectList() {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? allProjects : allProjects.filter((p) => p.platform === filter);

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mt-8 flex flex-wrap gap-2">
        {filters.map((f) => {
          const active = f === filter;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={`h-9 rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                active
                  ? "bg-foreground text-background"
                  : "border border-border bg-surface-2 hover:border-border-strong"
              }`}
            >
              {f === "all" ? "All" : platformLabels[f]}
            </button>
          );
        })}
      </div>

      <div className="mt-8">
        <div
          aria-hidden
          className={`hidden border-b border-border pb-3 text-xs text-subtle md:grid md:gap-6 ${cols}`}
        >
          <span>Year</span>
          <span>Project</span>
          <span>About</span>
          <span>Built with</span>
          <span className="text-right">Links</span>
        </div>

        <ul aria-live="polite">
          {shown.map((p) => (
            <li
              key={p.slug}
              className={`grid gap-2 border-b border-border py-5 md:items-center md:gap-6 ${cols}`}
            >
              <span className="text-sm text-subtle">{p.year}</span>
              <h2 className="text-[17px] font-semibold tracking-tight">
                {p.caseStudy ? (
                  <Link
                    href={`/projects/${p.slug}`}
                    className="inline-flex items-center gap-1 rounded underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {p.name}
                  </Link>
                ) : (
                  p.name
                )}
              </h2>
              <p className="text-[15px] leading-snug text-muted">{p.short}</p>
              <ul className="flex flex-wrap gap-1.5" aria-label={`${p.name} tech`}>
                {p.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-border bg-surface-2 px-2.5 py-1 text-xs text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              <span className="flex gap-4 text-sm md:justify-end">
                {p.links.live && (
                  <a
                    href={p.links.live}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${p.name} live site`}
                    className="inline-flex items-center gap-0.5 rounded hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    Live <ArrowUpRight className="size-3.5" aria-hidden />
                  </a>
                )}
                {p.links.code && (
                  <a
                    href={p.links.code}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${p.name} source code`}
                    className="inline-flex items-center gap-0.5 rounded hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    Code <ArrowUpRight className="size-3.5" aria-hidden />
                  </a>
                )}
                {!p.links.live && !p.links.code && <span className="text-subtle">{p.linkNote ?? "Links coming soon"}</span>}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
