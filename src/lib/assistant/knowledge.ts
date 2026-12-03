import { about } from "@/content/about";
import { experience } from "@/content/experience";
import { allProjects, projectPath } from "@/content/projects";
import { site } from "@/content/site";

/** Turns a root-relative path into a full URL; leaves full URLs alone. */
function absolute(href: string) {
  return href.startsWith("/") ? `${site.url}${href}` : href;
}

function profileSection() {
  return [
    "## Profile",
    `- Name: ${site.fullName}`,
    `- Summary: ${site.description}`,
    `- Experience: ${site.yearsExperience}+ years`,
    `- Location: ${site.location}`,
    // site.remote relies on the location beside it; spell it out for the model.
    `- Work preference: open to remote roles, or on-site roles in ${site.city}`,
    `- Availability: ${site.availability}`,
    "- Core technologies: React, TypeScript, React Native, Node.js, SwiftUI",
  ].join("\n");
}

function contactSection() {
  const { email, github, linkedin, resume } = site.links;
  return [
    "## Contact and links",
    `- Email: ${email}`,
    `- LinkedIn: ${linkedin}`,
    `- GitHub: ${github}`,
    `- Résumé (PDF): ${absolute(resume)}`,
    `- Portfolio: ${site.url}`,
  ].join("\n");
}

function experienceSection() {
  const roles = experience.map((role) =>
    [
      `### ${role.title}, ${role.company} (${role.years})`,
      role.summary,
      ...role.points.map((point) => `- ${point}`),
      `Stack across the whole job (not tied to any one task): ${role.stack.join(", ")}`,
    ].join("\n"),
  );
  return ["## Work experience (most recent first)", ...roles].join("\n\n");
}

function projectsSection() {
  const entries = allProjects.map((project) => {
    const lines = [`### ${project.name} (${project.year})`, project.summary];
    const study = project.caseStudy;
    if (study) {
      lines.push(
        `- Type: ${study.kind}`,
        `- Problem: ${study.problem}`,
        `- How it works: ${study.how}`,
        `- Key decisions: ${study.decisions}`,
        `- Stack: ${study.stack.join(", ")}`,
        `- Case study: ${absolute(projectPath(project))}`,
      );
    } else {
      lines.push(`- Stack: ${project.stack.join(", ")}`);
    }
    if (project.links.live) lines.push(`- Live: ${project.links.live}`);
    if (project.links.code) lines.push(`- Code: ${project.links.code}`);
    if (project.linkNote) lines.push(`- Status: ${project.linkNote}`);
    return lines.join("\n");
  });
  return ["## Projects (newest first)", ...entries].join("\n\n");
}

function aboutSection() {
  return [
    "## Outside work",
    ...about.bio,
    `Currently: ${about.currently.join("; ")}.`,
  ].join("\n\n");
}

/**
 * Everything the assistant knows about Divyesh, built from the same content
 * files the site renders, so the bot and the pages never disagree.
 * Deterministic (no dates or random values) so prompt caching can reuse it.
 */
export const knowledge = [
  profileSection(),
  contactSection(),
  experienceSection(),
  projectsSection(),
  aboutSection(),
].join("\n\n");
