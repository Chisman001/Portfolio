import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { getAdjacentProjects } from "@/content/projects"
import type { Project } from "@/types/project"

export function CaseStudyNav({ project }: { project: Project }) {
  const { previous, next } = getAdjacentProjects(project.slug)

  return (
    <nav
      className="mt-16 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between"
      aria-label="Adjacent case studies"
    >
      {previous ? (
        <Button asChild variant="outline">
          <Link href={`/work/${previous.slug}`}>
            <ArrowLeft />
            {previous.title}
          </Link>
        </Button>
      ) : (
        <span />
      )}
      {next ? (
        <Button asChild variant="outline">
          <Link href={`/work/${next.slug}`}>
            {next.title}
            <ArrowRight />
          </Link>
        </Button>
      ) : null}
    </nav>
  )
}
