import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { CaseStudyNav } from "@/components/case-study/case-study-nav"
import { CaseStudySectionBlock } from "@/components/case-study/case-study-section"
import { GitHubIcon } from "@/components/icons/social"
import { CoverVisual } from "@/components/media/cover-visual"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { site } from "@/content/site"
import type { Project } from "@/types/project"

export function CaseStudyLayout({ project }: { project: Project }) {
  return (
    <article className="container py-16 md:py-20">
      <Button asChild variant="ghost" className="mb-8 px-0">
        <Link href="/#projects">Back to work</Link>
      </Button>
      <header className="mx-auto max-w-3xl">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>
        <h1 className="mt-4 text-4xl font-semibold md:text-5xl">
          {project.title}
        </h1>
        {project.subtitle ? (
          <p className="mt-3 text-lg text-muted-foreground">
            {project.subtitle}
          </p>
        ) : null}
        <p className="mt-6 text-lg leading-relaxed">{project.oneLiner}</p>
        {project.metricLabel && project.metricValue ? (
          <p className="mt-4 rounded-md border border-primary/15 bg-primary/5 px-3 py-2 text-sm">
            <span className="font-medium text-primary">
              {project.metricLabel}
            </span>
            <span className="mx-2 text-border">·</span>
            <span className="text-foreground">{project.metricValue}</span>
          </p>
        ) : null}
        <p className="mt-4 font-medium">{project.outcome}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {project.githubUrl ? (
            <Button asChild variant="outline">
              <a href={project.githubUrl} target="_blank" rel="noreferrer">
                <GitHubIcon />
                GitHub
              </a>
            </Button>
          ) : null}
          {project.demoUrl ? (
            <Button asChild variant="outline">
              <a href={project.demoUrl} target="_blank" rel="noreferrer">
                Live demo
                <ArrowUpRight />
              </a>
            </Button>
          ) : null}
          {project.notebookUrl ? (
            <Button asChild variant="outline">
              <a href={project.notebookUrl} target="_blank" rel="noreferrer">
                Notebook
                <ArrowUpRight />
              </a>
            </Button>
          ) : null}
        </div>
      </header>
      <div className="mx-auto mt-10 max-w-4xl">
        <CoverVisual
          title={project.title}
          src={project.heroImage}
          alt={`${project.title} case study visual`}
          className="min-h-56 md:min-h-72 md:aspect-[16/9]"
        />
      </div>
      <div className="mx-auto mt-14 max-w-3xl space-y-12">
        {project.sections.map((section) => (
          <CaseStudySectionBlock key={section.id} section={section} />
        ))}
        <section className="rounded-lg border border-border bg-secondary/60 p-6 md:p-8">
          <h2 className="text-2xl font-semibold">Want to go deeper?</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Want to see how I approach a machine learning problem from data to
            evaluation? {site.contact.closing}
          </p>
          <div className="mt-6">
            <Button asChild>
              <Link href="/#contact">Get in touch</Link>
            </Button>
          </div>
        </section>
        <CaseStudyNav project={project} />
      </div>
    </article>
  )
}
