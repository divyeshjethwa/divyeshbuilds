export type Project = {
  slug: string;
  name: string;
  summary: string;
  platform: "web" | "ios" | "tool";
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
    platform: "web",
    href: "https://pocketui.netlify.app/",
    displayUrl: "pocketui.netlify.app",
    badge: "New",
  },
  pulseops: {
    slug: "pulseops",
    name: "PulseOps",
    summary:
      "Uptime monitoring for web services with alerts, incidents and a clean, focused interface.",
    platform: "web",
    href: "https://pulseops-monitoring.netlify.app/",
    displayUrl: "pulseops-monitoring.netlify.app",
  },
  eatandtrack: {
    slug: "eatandtrack",
    name: "EatAndTrack",
    summary:
      "A native iOS app to log meals, track nutrition and strength training, and build healthier habits.",
    platform: "ios",
    href: "https://github.com/divyeshjethwa",
    displayUrl: "EatAndTrack · iOS",
  },
  glyph: {
    slug: "glyph-field",
    name: "Glyph Field",
    summary:
      "An interactive canvas site where a field of letters lights up and follows your cursor.",
    platform: "web",
    href: "https://divyeshj.tech",
    displayUrl: "divyeshj.tech",
    badge: "Canvas",
  },
  memcore: {
    slug: "memcore",
    name: "MemCore",
    summary:
      "A local-first memory MCP server that keeps project knowledge in SQLite, with no cloud or API keys.",
    platform: "tool",
    href: "https://github.com/divyeshjethwa/memcore",
    displayUrl: "github.com/divyeshjethwa/memcore",
    badge: "Open source",
  },
} satisfies Record<string, Project>;

/** Tabs above the browser showcase, in display order. */
export const showcase = [projects.pulseops, projects.pocketui, projects.eatandtrack];
