export type Role = {
  company: string;
  summary: string;
};

/** Most recent first. */
export const experience: Role[] = [
  {
    company: "P360",
    summary:
      "Led a staged React Native chat rebuild and shipped WhatsApp calling across the client UI and Node.js workflow.",
  },
  {
    company: "Recreate",
    summary:
      "Turned design handoffs into course, marketplace, community and profile features, working closely with backend.",
  },
  {
    company: "CSG International",
    summary:
      "Built the CRM's global search and a reusable Storybook component library with configurable data tables.",
  },
  {
    company: "Altorum Leren",
    summary:
      "Built ticketing and HR workflows in Angular, plus website sections tuned for SEO and fast page loads.",
  },
];
