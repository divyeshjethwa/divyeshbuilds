export const site = {
  url: "https://divyeshbuilds.netlify.app",
  brand: "divyesh.builds",
  name: "Divyesh",
  fullName: "Divyesh Jethwa",
  tagline: "Thoughtful interfaces. Reliable engineering.",
  description:
    "Software engineer with 7+ years of experience building web and mobile products. Frontend depth, end-to-end ownership.",
  availability: "Available for frontend & full-stack roles",
  location: "Bengaluru, India",
  city: "Bengaluru",
  year: 2026,
  // Shown after the location in the hero, so "on-site" means Bengaluru.
  remote: "Open to remote or on-site roles",
  yearsExperience: 7,
  // Root-relative so they also work from /projects.
  nav: [
    { label: "Work", href: "/#work" },
    { label: "Experience", href: "/#experience" },
    { label: "About", href: "/#about" },
  ],
  links: {
    // Leave empty to fall back to LinkedIn for the contact buttons.
    email: "divyesh.jeth@gmail.com",
    resume: "/resume.pdf",
    github: "https://github.com/divyeshjethwa",
    linkedin: "https://www.linkedin.com/in/divyeshjethwa",
  },
} as const;

export const contactHref = site.links.email
  ? `mailto:${site.links.email}`
  : site.links.linkedin;
