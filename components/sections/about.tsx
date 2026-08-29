import Image from "next/image"

import { Reveal } from "@/components/motion/reveal"
import { Section, SectionHeading } from "@/components/layout/section"
import { site } from "@/content/site"

export function About() {
  const initials = site.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")

  return (
    <Section id="about">
      <SectionHeading
        eyebrow="About"
        title="Who I am"
        description="A Computer Science student focused on practical machine learning and data-driven problem solving."
      />
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14">
        <div className="space-y-8">
          <Reveal>
            <div className="max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground">
              <p className="text-foreground">{site.about}</p>
              <p>
                I study Computer Science at {site.education.school}.{" "}
                {site.education.details}
              </p>
            </div>
          </Reveal>
          <Reveal delayMs={80}>
            <div>
              <h3 className="mb-5 font-heading text-lg font-semibold text-foreground">
                How I work
              </h3>
              <ol className="relative border-l border-border">
                {site.howIWork.map((item, index) => (
                  <li key={item} className="relative pb-6 pl-7 last:pb-0">
                    <span
                      className="absolute left-0 top-0 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border border-primary/20 bg-background font-heading text-xs font-semibold text-primary"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="pt-0.5 leading-relaxed text-muted-foreground">
                      {item}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
        <Reveal delayMs={120} className="mx-auto w-full max-w-xs lg:max-w-none">
          {site.profileImage ? (
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-border">
              <Image
                src={site.profileImage}
                alt={`Portrait of ${site.name}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 17rem"
              />
            </div>
          ) : (
            <div
              className="relative aspect-[4/5] overflow-hidden rounded-lg border border-border bg-card shadow-card"
              aria-hidden="true"
            >
              <div className="monogram-grid absolute inset-0 opacity-80" />
              <div className="absolute -right-6 -top-8 h-32 w-32 rounded-full bg-primary/10 blur-2xl" />
              <div className="absolute -bottom-10 -left-8 h-28 w-28 rounded-full bg-accent/10 blur-2xl" />
              <span className="absolute left-5 top-5 h-1.5 w-1.5 rounded-full bg-primary/50" />
              <span className="absolute right-8 top-12 h-1 w-1 rounded-full bg-accent/60" />
              <span className="absolute bottom-16 left-10 h-1 w-1 rounded-full bg-primary/40" />
              <span className="absolute bottom-8 right-10 h-1.5 w-1.5 rounded-full bg-accent/50" />
              <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
                <span className="font-heading text-6xl font-semibold tracking-tight text-foreground md:text-7xl">
                  {initials}
                </span>
                <span className="mt-4 text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
                  ML · Data · Systems
                </span>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </Section>
  )
}
