import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Calendar, Download, Tag } from "lucide-react";

import { getAllProjectSlugs, getAllProjects, getProjectBySlug } from "@/lib/projects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { ProjectCard } from "@/components/project-card";
import { GithubIcon } from "@/components/icons";
import { ProjectGallery } from "./project-gallery";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: project.coverImage ? [{ url: project.coverImage.src }] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const otherProjects = getAllProjects()
    .filter((item) => item.slug !== project.slug)
    .slice(0, 2);

  return (
    <>
      <div className="border-b border-border">
        <div className="container-page py-10 sm:py-14">
          <Reveal>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              All projects
            </Link>

            <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Tag className="size-3.5" aria-hidden="true" />
                    {project.category}
                  </span>
                  <span aria-hidden="true">•</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="size-3.5" aria-hidden="true" />
                    {project.year}
                  </span>
                </div>
                <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  {project.title}
                </h1>
                <p className="mt-2 text-lg text-muted-foreground">{project.tagline}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <Badge key={tech} variant="secondary" className="font-normal">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              {(project.liveUrl || project.downloadUrl || project.repoUrl) && (
                <div className="flex shrink-0 gap-3">
                  {project.liveUrl && (
                    <Button nativeButton={false} render={<a href={project.liveUrl} target="_blank" rel="noopener noreferrer" />}>
                      Visit live site
                      <ArrowUpRight data-icon="inline-end" />
                    </Button>
                  )}
                  {project.downloadUrl && (
                    <Button nativeButton={false} render={<a href={project.downloadUrl} target="_blank" rel="noopener noreferrer" />}>
                      <Download data-icon="inline-start" className="size-4" />
                      Download
                    </Button>
                  )}
                  {project.repoUrl && (
                    <Button
                      variant="outline"
                      nativeButton={false}
                      render={<a href={project.repoUrl} target="_blank" rel="noopener noreferrer" />}
                    >
                      <GithubIcon data-icon="inline-start" className="size-4" />
                      Source
                    </Button>
                  )}
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>

      <section className="container-page grid gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_320px] lg:gap-14">
        <Reveal>
          <ProjectGallery images={project.images} title={project.title} />
        </Reveal>

        <Reveal delay={0.06}>
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="font-heading text-sm font-semibold text-foreground">About this project</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
            </div>

            <dl className="grid grid-cols-2 gap-4 rounded-xl border border-border bg-card p-5 text-sm">
              <div>
                <dt className="text-muted-foreground">Category</dt>
                <dd className="mt-0.5 font-medium text-foreground">{project.category}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Year</dt>
                <dd className="mt-0.5 font-medium text-foreground">{project.year}</dd>
              </div>
            </dl>

            {project.installSteps && project.installSteps.length > 0 && (
              <div className="rounded-xl border border-border bg-card p-5">
                <h2 className="font-heading text-sm font-semibold text-foreground">How to install</h2>
                <ol className="mt-3 flex flex-col gap-3 text-sm text-muted-foreground">
                  {project.installSteps.map((step, index) => (
                    <li key={step} className="flex gap-2.5">
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                        {index + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </Reveal>
      </section>

      {otherProjects.length > 0 && (
        <section className="border-t border-border bg-muted/30">
          <div className="container-page py-12 sm:py-16">
            <Reveal>
              <h2 className="mb-6 text-xl font-semibold tracking-tight text-foreground">More projects</h2>
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-2">
              {otherProjects.map((item) => (
                <ProjectCard key={item.slug} project={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
