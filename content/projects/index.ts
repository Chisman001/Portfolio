import { customerSegmentation } from "@/content/projects/customer-segmentation"
import { flyrankAi } from "@/content/projects/flyrank-ai"
import { gridSense } from "@/content/projects/gridsense"
import { housePricePrediction } from "@/content/projects/house-price-prediction"
import { tankLogistics } from "@/content/projects/tank-logistics"
import type { Project } from "@/types/project"

export const projects: Project[] = [
  flyrankAi,
  gridSense,
  tankLogistics,
  customerSegmentation,
  housePricePrediction,
]

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug)
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug)
  if (index === -1)
    return { previous: undefined, next: undefined }

  return {
    previous: index > 0 ? projects[index - 1] : undefined,
    next: index < projects.length - 1 ? projects[index + 1] : undefined,
  }
}
