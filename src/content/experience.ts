export type Role = {
  company: string;
  title: string;
  years: string;
  summary: string;
  points: string[];
  stack: string[];
};

/** Most recent first. */
export const experience: Role[] = [
  {
    company: "P360",
    title: "Senior Software Engineer",
    years: "2023 – 2026",
    summary:
      "Led a staged React Native chat rebuild and shipped WhatsApp calling across the client UI and Node.js workflow.",
    points: [
      "Built a full-stack WhatsApp calling proof of concept with Twilio, then extended the Node.js workflow and React Native client UI to tell WhatsApp and standard calls apart, and shipped it.",
      "Led the staged chat rebuild, from core messaging to templates, attachments, notifications and search, with reusable components for mobile and desktop.",
      "Built contact workflows and permission-based user administration, and lifted chat’s Lighthouse performance score from 79 to 85 with code splitting and lazy loading.",
    ],
    stack: ["React", "React Native", "TypeScript", "Node.js", "Twilio"],
  },
  {
    company: "Recreate",
    title: "UI Engineer",
    years: "2022",
    summary:
      "Turned design handoffs into course, marketplace, community and profile features, working closely with backend.",
    points: [
      "Turned designer handoffs into development-ready workflows and independently built course, learning, marketplace, community and profile features.",
      "Coordinated frontend requirements and feature behaviour with the backend developer.",
    ],
    stack: ["Angular", "TypeScript"],
  },
  {
    company: "CSG International",
    title: "Software Engineer I",
    years: "2020 – 2022",
    summary:
      "Built the CRM’s global search and a reusable Storybook component library with configurable data tables.",
    points: [
      "Built the CRM’s global search with results, filtering and sorting in Angular and TypeScript.",
      "Developed a reusable Storybook component library with documented inputs and outputs, including configurable tables with sorting, filtering and lazy-loaded pagination.",
      "Collaborated on order workflows spanning product selection, checkout, order review and editing during checkout.",
    ],
    stack: ["Angular", "TypeScript", "Storybook", "Cypress"],
  },
  {
    company: "Altorum Leren",
    title: "Web Developer",
    years: "2019 – 2020",
    summary:
      "Built ticketing and HR workflows in Angular, plus website sections tuned for SEO and fast page loads.",
    points: [
      "Built Angular ticketing workflows with theming, queues, comments, request assignment, ticket creation and detail screens.",
      "Developed employee profile, timeline and document screens for an internal HR CRM, reusing ticketing-system components.",
      "Built and tested website sections, with SEO and performance work to keep page loads under five seconds.",
    ],
    stack: ["Angular", "JavaScript", "HTML", "CSS"],
  },
  {
    company: "Mystro",
    title: "Application Developer",
    years: "2018",
    summary: "Built customer-facing fintech features with AngularJS, PHP, MySQL and CSS.",
    points: ["Built customer-facing fintech features with AngularJS, PHP, MySQL and CSS."],
    stack: ["AngularJS", "PHP", "MySQL", "CSS"],
  },
];
