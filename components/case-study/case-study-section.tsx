import { CoverVisual } from "@/components/media/cover-visual"
import type { CaseStudySection } from "@/types/project"

export function CaseStudySectionBlock({
  section,
}: {
  section: CaseStudySection
}) {
  return (
    <section className="scroll-mt-24">
      <h2 className="text-2xl font-semibold md:text-3xl">{section.title}</h2>
      {section.paragraphs?.map((paragraph) => (
        <p
          key={paragraph}
          className="mt-4 text-base leading-relaxed text-muted-foreground"
        >
          {paragraph}
        </p>
      ))}
      {section.bullets?.length ? (
        <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-muted-foreground">
          {section.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      ) : null}
      {section.images?.length ? (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {section.images.map((image) => (
            <CoverVisual
              key={image.src}
              title={section.title}
              src={image.src}
              alt={image.alt}
              className="min-h-48"
            />
          ))}
        </div>
      ) : null}
    </section>
  )
}
