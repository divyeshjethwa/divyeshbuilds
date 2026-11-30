"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { experience } from "@/content/experience";

export function Experience() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-20 border-t border-border pt-12 pb-14"
    >
      <h2 id="experience-title" className="text-3xl font-bold tracking-[-0.03em]">
        Experience
      </h2>
      <ol className="mt-6">
        {experience.map((role, i) => {
          const expanded = open === role.company;
          const panelId = `role-${i}`;
          return (
            <li
              key={role.company}
              className={i < experience.length - 1 ? "border-b border-border" : ""}
            >
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : role.company)}
                className="group grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_20px] gap-x-4 gap-y-3 rounded-lg py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_20px] md:items-center md:gap-x-8"
              >
                <span className="flex items-center gap-4 md:border-r md:border-border md:py-2">
                  <span
                    aria-hidden
                    className="grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-surface-2 text-[15px] font-semibold"
                  >
                    {role.company[0]}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[17px] font-semibold tracking-tight">{role.company}</span>
                    <span className="mt-0.5 block text-[13px] text-muted">
                      {role.title} · {role.years}
                    </span>
                  </span>
                </span>
                <span className="col-span-2 row-start-2 max-w-[32rem] text-[15px] leading-snug text-muted md:col-span-1 md:row-start-auto">
                  {role.summary}
                </span>
                <ChevronDown
                  aria-hidden
                  className={`col-start-2 row-start-1 size-[18px] self-center justify-self-end text-muted transition-transform duration-200 group-hover:text-foreground md:col-start-3 ${
                    expanded ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                id={panelId}
                hidden={!expanded}
                className="pb-6 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_20px] md:gap-x-8"
              >
                <div className="md:col-start-2">
                  <ul className="list-disc space-y-2 pl-5 text-[14.5px] leading-relaxed text-foreground/80 marker:text-subtle">
                    {role.points.map((point) => (
                      <li key={point.slice(0, 32)}>{point}</li>
                    ))}
                  </ul>
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech used">
                    {role.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-border bg-surface-2 px-2.5 py-1 text-xs text-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
