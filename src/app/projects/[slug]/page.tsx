import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { OpenChatButton } from "@/components/chat/open-chat-button";
import { Container } from "@/components/container";
import { BrowserFrame, MemcoreTerminal, ProjectScreen } from "@/components/project-visual";
import { ButtonLink } from "@/components/ui/button";
import { caseStudies } from "@/content/projects";

// Every case study is prerendered from generateStaticParams; nothing to stream.
export const instant = false;

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

function find(slug: string) {
  return caseStudies.find((p) => p.slug === slug);
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = find((await params).slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.caseStudy.tagline,
    openGraph: { title: project.name, description: project.caseStudy.tagline },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = find(slug);
  if (!project) notFound();

  const cs = project.caseStudy;
  const index = caseStudies.indexOf(project);
  const next = caseStudies[(index + 1) % caseStudies.length];

  const sections = [
    { id: "problem", title: "The problem", body: cs.problem },
    { id: "how", title: "How it works", body: cs.how },
    { id: "decisions", title: "Engineering decisions", body: cs.decisions },
  ];

  return (
    <main id="main" className="flex-1">
      <Container className="pt-8 pb-14 sm:pt-10">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded text-[15px] text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <ArrowLeft className="size-4" aria-hidden />
          All projects
        </Link>

        <div className="mt-6 flex flex-col gap-6 sm:mt-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <h1 className="text-[2.75rem] leading-none font-bold tracking-[-0.04em] sm:text-[4rem]">
              {project.name}
            </h1>
            <p className="mt-3 max-w-[40rem] text-lg leading-snug text-muted sm:text-[1.35rem]">
              {cs.tagline}
            </p>
            <span className="mt-4 inline-flex rounded-full border border-border bg-surface-2 px-3.5 py-1.5 text-sm">
              {cs.kind}
            </span>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            {cs.primary.opensChat ? (
              <OpenChatButton label={cs.primary.label} />
            ) : (
              <ButtonLink href={cs.primary.href} target="_blank" rel="noreferrer">
                {cs.primary.label}
                <ArrowUpRight className="size-4" aria-hidden />
              </ButtonLink>
            )}
            {cs.secondary && (
              <ButtonLink href={cs.secondary.href} target="_blank" rel="noreferrer" variant="secondary">
                {cs.secondary.label}
                <ArrowUpRight className="size-4" aria-hidden />
              </ButtonLink>
            )}
          </div>
        </div>

        <div className="mt-10">
          {project.slug === "memcore" ? (
            <MemcoreTerminal />
          ) : (
            <BrowserFrame project={project}>
              <ProjectScreen slug={project.slug} priority />
            </BrowserFrame>
          )}
        </div>

        <div className="mt-14 sm:mt-16">
          {sections.map((s) => (
            <section
              key={s.title}
              aria-labelledby={`cs-${s.id}`}
              className="grid gap-3 border-b border-border py-8 first:pt-0 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10 md:py-10"
            >
              <h2
                id={`cs-${s.id}`}
                className="text-[1.75rem] leading-[1.1] font-bold tracking-[-0.03em] sm:text-[2.25rem]"
              >
                {s.title}
              </h2>
              <p className="text-lg leading-relaxed text-muted md:pt-1">{s.body}</p>
            </section>
          ))}

          <div className="flex flex-col gap-4 border-b border-border py-8 sm:flex-row sm:items-center sm:gap-10">
            <h2 className="text-lg font-medium">Stack</h2>
            <ul className="flex flex-wrap gap-2" aria-label={`${project.name} stack`}>
              {cs.stack.map((tech) => (
                <li key={tech} className="rounded-full border border-border bg-surface-2 px-4 py-1.5 text-[15px]">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex justify-end pt-8">
          <Link
            href={`/projects/${next.slug}`}
            className="group inline-flex items-center gap-2 rounded text-[15px] text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Next: <span className="font-medium text-foreground">{next.name}</span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>
      </Container>
    </main>
  );
}
