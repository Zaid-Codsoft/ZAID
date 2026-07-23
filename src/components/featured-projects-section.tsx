import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getFeaturedProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/project-card";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";

export function FeaturedProjectsSection() {
  const projects = getFeaturedProjects();

  if (projects.length === 0) return null;

  return (
    <section id="projects" className="border-b border-border bg-muted/30">
      <div className="container-page py-16 sm:py-20">
        <Reveal>
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-primary">Selected work</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Featured projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              View all projects
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <RevealGroup className="grid gap-5 sm:grid-cols-2">
          {projects.map((project, index) => (
            <RevealItem key={project.slug}>
              <ProjectCard project={project} priority={index === 0} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
