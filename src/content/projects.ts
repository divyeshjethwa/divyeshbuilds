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
  /** Case-study page at /projects/[slug]. */
  caseStudy?: CaseStudy;
};

export type CaseStudy = {
  tagline: string;
  kind: string;
  problem: string;
  how: string;
  decisions: string;
  stack: string[];
  /** opensChat: the button opens the chat instead of following href. */
  primary: { label: string; href: string; opensChat?: boolean };
  secondary?: { label: string; href: string };
};

export const projects = {
  assistant: {
    slug: "portfolio-assistant",
    name: "Portfolio Assistant",
    summary: "An AI chatbot on this site that answers questions about my work from my real content.",
    short: "AI chatbot that answers questions about my work.",
    platform: "web",
    year: "2026",
    stack: ["Next.js", "TypeScript", "LLM"],
    links: {
      live: "https://divyeshbuilds.netlify.app/",
      code: "https://github.com/divyeshjethwa/divyeshbuilds",
    },
    href: "/projects/portfolio-assistant",
    displayUrl: "divyeshbuilds.netlify.app",
    badge: "AI",
    caseStudy: {
      tagline: "Ask about my work and get an answer from my real content.",
      kind: "Personal project",
      problem:
        "Recruiters have little time and specific questions. A chatbot can answer them quickly, but only if it sticks to the facts.",
      how: "The chat window sends the conversation to a Next.js server route. The route adds my rules and the same content this site is built from, then asks gpt-oss-120b, an open AI model running on Groq. The answer appears as it’s written.",
      decisions:
        "My content is small enough to send with every question, so it needs no vector database. The API key stays on the server, each visitor has a question limit, and replies are never inserted as HTML. An eval script checks facts, follow-up questions, invented claims and trick prompts. The model sits behind a small adapter, so I can switch providers.",
      stack: ["Next.js", "React", "TypeScript", "Groq API", "Netlify Blobs"],
      primary: { label: "Try it", href: "/", opensChat: true },
      secondary: { label: "Code", href: "https://github.com/divyeshjethwa/divyeshbuilds" },
    },
  },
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
    caseStudy: {
      tagline: "A React Native component library that feels native on iOS, Android and the web.",
      kind: "Personal project",
      problem:
        "Building the same controls three times for three platforms is slow, and the versions drift apart. One component set should feel right everywhere.",
      how: "Eleven components share one TypeScript codebase, including form controls, menus, popovers and data tables. Light and dark design tokens drive the theme, and every component is documented in an interactive Storybook with accessibility checks and responsive previews.",
      decisions:
        "APIs are typed and documented with JSDoc, so editors explain each prop. Jest and React Native Testing Library cover behaviour, and GitHub Actions with Netlify redeploy the Storybook on every merge to main.",
      stack: ["React Native", "Expo", "TypeScript", "React Native Web", "Storybook", "Jest"],
      primary: { label: "View Storybook", href: "https://pocketui.netlify.app/" },
      secondary: { label: "Code", href: "https://github.com/divyeshjethwa/pocket-ui" },
    },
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
    caseStudy: {
      tagline: "Website and API monitoring. Know when a service goes down.",
      kind: "Personal project",
      problem:
        "Independent developers need one place to see whether their websites and APIs are up, and to hear about it the moment one isn’t.",
      how: "Scheduled HTTP checks run for each monitor. The results build 24-hour, 7-day and 30-day uptime history, latency charts and an incident timeline, and email alerts go out when a service goes down or recovers.",
      decisions:
        "PostgreSQL transactions and row-level locking keep incident records consistent when checks overlap. Alerts go through an outbox, with Redis queue diagnostics so failed jobs can be inspected and retried by hand.",
      stack: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "Netlify Functions"],
      primary: { label: "View deployment", href: "https://pulseops-monitoring.netlify.app/" },
      secondary: { label: "Code", href: "https://github.com/divyeshjethwa/pulseops" },
    },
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
    caseStudy: {
      tagline: "Log meals, track macros and strength training, and build habits that stick.",
      kind: "Personal project",
      problem:
        "Most nutrition apps are slow to log in and stop at calories. I wanted one fast app for meals, macros and lifting.",
      how: "It started as a React Native app with Expo, then I rebuilt it in SwiftUI to feel properly native, keeping the existing Supabase backend. Five Deno edge functions power the AI features with Gemini.",
      decisions:
        "Food search moved from the server to on-device filtering over a curated catalog of about 220 foods, so it’s instant, and searches with no results are logged to guide what gets added next. Per-user daily limits and Gemini model fallbacks keep it within free-tier quotas.",
      stack: ["SwiftUI", "Swift", "React Native", "Supabase", "Deno", "Gemini API"],
      primary: { label: "Try the web version", href: "https://eatandtrack.netlify.app/" },
    },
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
    caseStudy: {
      tagline: "Long-term memory for AI coding assistants, kept on your machine.",
      kind: "Open source",
      problem:
        "AI assistants forget project knowledge between sessions, and most memory tools need a cloud service or API keys.",
      how: "MemCore is an MCP server any compatible assistant can connect to. It saves, searches and retrieves memories, each stored in SQLite under its own project.",
      decisions:
        "Every update keeps the previous version, and old versions can be restored without erasing the history. It runs fully offline, with no subscriptions and no API keys.",
      stack: ["TypeScript", "SQLite", "MCP", "Node.js"],
      primary: { label: "View on GitHub", href: "https://github.com/divyeshjethwa/memcore" },
    },
  },
} satisfies Record<string, Project>;

/** Tabs above the browser showcase, in display order. */
export const showcase = [projects.pulseops, projects.pocketui, projects.eatandtrack];

/** Every project, newest first, for the /projects page. */
export const allProjects: Project[] = [
  projects.assistant,
  projects.pocketui,
  projects.pulseops,
  projects.eatandtrack,
  projects.glyph,
  projects.memcore,
];

/** Projects with a case-study page, in reading order. */
export const caseStudies = allProjects.filter(
  (p): p is Project & { caseStudy: CaseStudy } => Boolean(p.caseStudy),
);

/** Where a project links inside the site: its case study, else its own href. */
export function projectPath(p: Project) {
  return p.caseStudy ? `/projects/${p.slug}` : p.href;
}

export const platformLabels: Record<Platform, string> = {
  web: "Web",
  ios: "iOS",
  tool: "Tools",
};
