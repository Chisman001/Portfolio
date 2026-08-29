import { Award } from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { Section, SectionHeading } from "@/components/layout/section"
import { Button } from "@/components/ui/button"
import { allCertifications, certifications } from "@/content/certifications"
import { site } from "@/content/site"

export function Certifications() {
  return (
    <Section id="certifications">
      <SectionHeading
        eyebrow="Certifications"
        title="Credentials"
        description={`Selected Anthropic credentials from ${allCertifications.length} completed courses. The rest are in the credential folder.`}
      />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-2">
        {certifications.map((certification, index) => (
          <Reveal key={certification.name} delayMs={index * 60}>
            <article className="flex h-full items-start gap-3 rounded-lg border border-border bg-card p-4 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-primary/20 hover:shadow-card-hover">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                <Award className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h3 className="font-heading text-base font-semibold leading-snug">
                  {certification.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {certification.issuer}
                  {certification.date ? ` · ${certification.date}` : ""}
                </p>
                {certification.credentialUrl ? (
                  <a
                    href={certification.credentialUrl}
                    className="mt-2 inline-flex min-h-10 items-center text-sm font-medium text-primary transition-colors duration-200 hover:text-primary/80"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View credential
                  </a>
                ) : null}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      {site.certificationsFolderUrl ? (
        <div className="mt-6 flex justify-center">
          <Button asChild variant="outline">
            <a
              href={site.certificationsFolderUrl}
              target="_blank"
              rel="noreferrer"
            >
              View all credentials
            </a>
          </Button>
        </div>
      ) : null}
    </Section>
  )
}
