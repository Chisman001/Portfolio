import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { Section, SectionHeading } from "@/components/layout/section"
import { Badge } from "@/components/ui/badge"
import { experience } from "@/content/experience"

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Experience"
        title="Where I have applied this"
        description="Industry work on a real machine learning problem, documented as a case study."
      />
      <div className="mx-auto max-w-3xl">
        {experience.map((role, index) => (
          <Reveal key={`${role.company}-${role.title}`} delayMs={index * 80}>
            <article className="relative border-l border-primary/25 pl-6 md:pl-8">
              <span
                className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary"
                aria-hidden="true"
              />
              <div className="rounded-lg border border-border bg-card p-5 shadow-card md:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="accent">{role.period}</Badge>
                  <span className="text-sm text-muted-foreground">
                    {role.company}
                  </span>
                </div>
                <h3 className="mt-3 font-heading text-xl font-semibold leading-snug">
                  {role.title}
                </h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
                  {role.summary}
                </p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {role.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2.5">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                {role.caseStudySlug ? (
                  <Link
                    href={`/work/${role.caseStudySlug}`}
                    className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary transition-colors duration-200 hover:text-primary/80"
                  >
                    View FlyRank case study
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                ) : null}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
