import type { MetadataRoute } from "next"

import { projects } from "@/content/projects"

const siteUrl = "https://portfolio-five-eta-aq9lbjpif1.vercel.app"

export default function sitemap(): MetadataRoute.Sitemap {
  const caseStudyRoutes = projects.map((project) => ({
    url: `${siteUrl}/work/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }))

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...caseStudyRoutes,
  ]
}
