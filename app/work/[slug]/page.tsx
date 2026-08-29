import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { CaseStudyLayout } from "@/components/case-study/case-study-layout"
import { getProjectBySlug, projects } from "@/content/projects"

interface WorkPageProps {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project)
    return { title: "Case study not found" }

  return {
    title: project.title,
    description: project.oneLiner,
  }
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project)
    notFound()

  return (
    <main id="main-content">
      <CaseStudyLayout project={project} />
    </main>
  )
}
