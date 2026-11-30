import { experience } from "@/content/experience";

export function Experience() {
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
        {experience.map((role, i) => (
          <li
            key={role.company}
            className={`grid gap-3 py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:items-center md:gap-8 ${
              i < experience.length - 1 ? "border-b border-border" : ""
            }`}
          >
            <div className="flex items-center gap-4 md:border-r md:border-border md:py-2">
              <span
                aria-hidden
                className="grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-surface-2 text-[15px] font-semibold"
              >
                {role.company[0]}
              </span>
              <span className="text-[17px] font-semibold tracking-tight">{role.company}</span>
            </div>
            <p className="max-w-[30rem] text-[15px] leading-snug text-muted">{role.summary}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
