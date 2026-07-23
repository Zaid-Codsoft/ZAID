import type { Metadata } from "next";

import { getAllProjects } from "@/lib/projects";
import { PageHeader } from "@/components/page-header";
import { ProjectsExplorer } from "@/components/projects-explorer";

export const metadata: Metadata = {
  title: "Projects",
  description: "A selection of full-stack and AI projects I've built.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="Projects"
        description="A selection of products and tools I've designed, built, and shipped."
      />
      <section className="container-page py-12 sm:py-16">
        <ProjectsExplorer projects={projects} />
      </section>
    </>
  );
}
