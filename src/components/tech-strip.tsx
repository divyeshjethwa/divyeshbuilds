import { siNodedotjs, siReact, siSwift, siTypescript, type SimpleIcon } from "simple-icons";

const technologies: { label: string; icon: SimpleIcon }[] = [
  { label: "React", icon: siReact },
  { label: "TypeScript", icon: siTypescript },
  { label: "React Native", icon: siReact },
  { label: "Node.js", icon: siNodedotjs },
  { label: "SwiftUI", icon: siSwift },
];

export function TechStrip() {
  return (
    <section
      aria-labelledby="tech-title"
      className="flex flex-col gap-5 border-b border-border py-9 lg:flex-row lg:items-center lg:justify-between"
    >
      <h2 id="tech-title" className="text-xs font-medium tracking-[0.06em] text-foreground/85 uppercase">
        Technologies I build with
      </h2>
      <ul className="flex flex-wrap items-center gap-x-8 gap-y-4 lg:gap-x-10">
        {technologies.map(({ label, icon }) => (
          <li key={label} className="flex items-center gap-2.5 text-[15px]">
            <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden>
              <path d={icon.path} />
            </svg>
            {label}
          </li>
        ))}
      </ul>
    </section>
  );
}
