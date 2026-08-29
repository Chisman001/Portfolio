import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { GitHubIcon } from "@/components/icons/social"
import { Reveal } from "@/components/motion/reveal"
import { Section, SectionHeading } from "@/components/layout/section"
import { CoverVisual } from "@/components/media/cover-visual"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { projects } from "@/content/projects"
import { cn } from "@/lib/utils"
import type { Project } from "@/types/project"

function ProjectCard({
  project,
  reverse = false,
  featured = false,
  delayMs = 0,
}: {
  project: Project
  reverse?: boolean
  featured?: boolean
  delayMs?: number
}) {
  return (
    <Reveal delayMs={delayMs}>
      <article
        className={cn(
          "group overflow-hidden rounded-lg border border-border bg-card shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-primary/20 hover:shadow-card-hover",
          "flex flex-col md:flex-row",
          reverse && "md:flex-row-reverse"
        )}
      >
        <div className="md:w-[48%]">
          <CoverVisual
            title={project.title}
            src={project.heroImage}
            alt={`${project.title} project visual`}
            priority={featured}
            className="rounded-none border-0 md:aspect-auto md:h-full md:min-h-[16.5rem]"
          />
        </div>
        <div className="flex flex-1 flex-col justify-between p-5 md:w-[52%] md:p-6">
          <div className="space-y-3">
            {project.subtitle ? (
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
                {project.subtitle}
              </p>
            ) : null}
            <h3 className="font-heading text-xl font-semibold leading-snug md:text-[1.35rem]">
              {project.title}
            </h3>
            <p className="max-w-prose text-[0.95rem] leading-relaxed text-muted-foreground">
              {project.oneLiner}
            </p>
            {project.metricLabel && project.metricValue ? (
              <p className="rounded-md border border-primary/15 bg-primary/5 px-3 py-2 text-sm">
                <span className="font-medium text-primary">
                  {project.metricLabel}
                </span>
                <span className="mx-2 text-border">·</span>
                <span className="text-foreground">{project.metricValue}</span>
              </p>
            ) : (
              <p className="text-sm font-medium text-foreground">
                {project.outcome}
              </p>
            )}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Button asChild>
              <Link href={`/work/${project.slug}`}>View case study</Link>
            </Button>
            {project.githubUrl ? (
              <Button asChild variant="outline">
                <a href={project.githubUrl} target="_blank" rel="noreferrer">
                  <GitHubIcon />
                  GitHub
                </a>
              </Button>
            ) : null}
            {project.demoUrl ? (
              <Button asChild variant="ghost">
                <a href={project.demoUrl} target="_blank" rel="noreferrer">
                  Live demo
                  <ArrowUpRight />
                </a>
              </Button>
            ) : null}
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export function Projects() {
  return (
    <Section id="projects" className="bg-secondary/40">
      <SectionHeading
        eyebrow="Work"
        title="Selected projects"
        description="Evidence of practical machine learning and data analysis, from industry internship work to applied modeling."
      />
      <div className="space-y-5 md:space-y-6">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            featured={project.featured}
            reverse={index % 2 === 1}
            delayMs={index * 60}
          />
        ))}
      </div>
    </Section>
  )
}
