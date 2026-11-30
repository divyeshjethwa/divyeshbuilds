import type { Metadata } from "next";
import { Container } from "@/components/container";
import { ProjectList } from "@/components/project-list";

export const metadata: Metadata = {
  title: "All projects",
  description: "Every project Divyesh has built, from full products to small experiments.",
};

export default function ProjectsPage() {
  return (
    <main id="main" className="flex-1">
      <Container className="pt-12 pb-16 sm:pt-16">
        <h1 className="text-[2.25rem] leading-[1.05] font-bold tracking-[-0.035em] sm:text-[3rem]">
          All projects.
          <br />
          <span className="text-subtle">Big builds and small experiments.</span>
        </h1>
        <ProjectList />
      </Container>
    </main>
  );
}
