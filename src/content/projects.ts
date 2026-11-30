export type Platform = "web" | "ios" | "tool";

export type Project = {
  slug: string;
  name: string;
  summary: string;
  /** Shorter line for the /projects list. */
  short: string;
  platform: Platform;
  year: string;
  stack: string[];
  links: { live?: string; code?: string };
  /** Shown in place of links when there are none. */
  linkNote?: string;
  /** Where the bento card links to. */
  href: string;
  /** Address shown in the showcase browser bar. */
  displayUrl: string;
  badge?: string;
};

export const projects = {
  pocketui: {
    slug: "pocketui",
    name: "PocketUI",
    summary:
      "A React Native component library with a native iOS feel, documented in a live Storybook.",
    short: "React Native component library with a native iOS feel.",
    platform: "web",
    year: "2026",
    stack: ["React Native", "TypeScript", "Storybook"],
    links: {
      live: "https://pocketui.netlify.app/",
      code: "https://github.com/divyeshjethwa/pocket-ui",
    },
    href: "https://pocketui.netlify.app/",
    displayUrl: "pocketui.netlify.app",
    badge: "New",
  },
  pulseops: {
    slug: "pulseops",
    name: "PulseOps",
    summary:
      "Uptime monitoring for web services with alerts, incidents and a clean, focused interface.",
    short: "Uptime monitoring with response times and incident tracking.",
    platform: "web",
    year: "2026",
    stack: ["Next.js", "PostgreSQL", "Redis"],
    links: {
      live: "https://pulseops-monitoring.netlify.app/",
      code: "https://github.com/divyeshjethwa/pulseops",
    },
    href: "https://pulseops-monitoring.netlify.app/",
    displayUrl: "pulseops-monitoring.netlify.app",
  },
  eatandtrack: {
    slug: "eatandtrack",
    name: "EatAndTrack",
    summary:
      "A native iOS app to log meals, track nutrition and strength training, and build healthier habits.",
    short: "Native iOS nutrition and strength-training app.",
    platform: "ios",
    year: "2026",
    stack: ["SwiftUI", "Supabase", "Deno"],
    // The live site is the React Native web build; the SwiftUI app is iOS only.
    links: { live: "https://eatandtrack.netlify.app/" },
    href: "https://eatandtrack.netlify.app/",
    displayUrl: "eatandtrack.netlify.app",
  },
  glyph: {
    slug: "glyph-field",
    name: "Glyph Field",
    summary:
      "An interactive canvas site where a field of letters lights up and follows your cursor.",
    short: "Interactive canvas site that lights up around your cursor.",
    platform: "web",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Canvas API"],
    // Its old host is offline; relink once it's redeployed.
    links: {},
    linkNote: "Relaunching soon",
    href: "/projects",
    displayUrl: "divyeshj.tech",
    badge: "Canvas",
  },
  memcore: {
    slug: "memcore",
    name: "MemCore",
    summary:
      "A local-first memory MCP server that keeps project knowledge in SQLite, with no cloud or API keys.",
    short: "Local-first memory MCP server backed by SQLite.",
    platform: "tool",
    year: "2026",
    stack: ["TypeScript", "SQLite", "MCP"],
    links: { code: "https://github.com/divyeshjethwa/memcore" },
    href: "https://github.com/divyeshjethwa/memcore",
    displayUrl: "github.com/divyeshjethwa/memcore",
    badge: "Open source",
  },
} satisfies Record<string, Project>;

/** Tabs above the browser showcase, in display order. */
export const showcase = [projects.pulseops, projects.pocketui, projects.eatandtrack];

/** Every project, newest first, for the /projects page. */
export const allProjects: Project[] = [
  projects.pocketui,
  projects.pulseops,
  projects.eatandtrack,
  projects.glyph,
  projects.memcore,
];

export const platformLabels: Record<Platform, string> = {
  web: "Web",
  ios: "iOS",
  tool: "Tools",
};
