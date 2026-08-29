import { Download } from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { Section, SectionHeading } from "@/components/layout/section"
import { Button } from "@/components/ui/button"
import { site } from "@/content/site"

export function Resume() {
  return (
    <Section id="resume">
      <SectionHeading
        eyebrow="Resume"
        title="A concise record of the work"
        description={`${site.education.school} · ${site.education.program}`}
      />
      <Reveal>
        <div className="mx-auto max-w-xl text-center">
          <p className="leading-relaxed text-muted-foreground">
            Download a PDF summary of education, experience, and selected
            projects. The live case studies on this site carry the fuller
            evidence.
          </p>
          <div className="mt-6">
            {site.resumeUrl ? (
              <Button asChild size="lg">
                <a href={site.resumeUrl} download>
                  <Download />
                  Download resume
                </a>
              </Button>
            ) : (
              <Button size="lg" disabled>
                <Download />
                Resume coming soon
              </Button>
            )}
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
