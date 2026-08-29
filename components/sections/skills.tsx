import { BarChart3, Brain, Code2, Workflow } from "lucide-react"
import type { LucideIcon } from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { Section, SectionHeading } from "@/components/layout/section"
import { Badge } from "@/components/ui/badge"
import { skillGroups } from "@/content/skills"

const skillIcons: Record<string, LucideIcon> = {
  "Machine Learning": Brain,
  "Data Analysis": BarChart3,
  "Python & Tooling": Code2,
  "Software & Workflow": Workflow,
}

export function Skills() {
  return (
    <Section id="skills" className="bg-secondary/60">
      <SectionHeading
        eyebrow="Skills"
        title="What I use"
        description="A focused set of tools for machine learning, data analysis, and shipping the work around a model."
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {skillGroups.map((group, index) => {
          const Icon = skillIcons[group.name]

          return (
            <Reveal key={group.name} delayMs={index * 70}>
              <div className="h-full rounded-lg border border-border bg-card p-5 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-primary/20 hover:shadow-card-hover">
                <div className="flex items-center gap-2.5">
                  {Icon ? (
                    <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  ) : null}
                  <h3 className="font-heading text-lg font-semibold">
                    {group.name}
                  </h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge
                      key={item}
                      variant="secondary"
                      className="hover:border-primary/20 hover:bg-primary/5"
                    >
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
