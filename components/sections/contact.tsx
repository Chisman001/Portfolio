import { Mail } from "lucide-react"

import { GitHubIcon, LinkedInIcon } from "@/components/icons/social"
import { Reveal } from "@/components/motion/reveal"
import { Section, SectionHeading } from "@/components/layout/section"
import { Button } from "@/components/ui/button"
import { site } from "@/content/site"

export function Contact() {
  const { email, linkedinUrl, githubUrl, bookingUrl } = site.contact

  return (
    <Section id="contact" className="bg-secondary/60">
      <SectionHeading
        eyebrow="Contact"
        title={site.contact.heading}
        description={site.contact.invite}
      />
      <Reveal>
        <div className="mx-auto max-w-xl text-center">
          <p className="leading-relaxed text-muted-foreground">
            {site.contact.closing}
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {email ? (
              <Button asChild size="lg">
                <a href={`mailto:${email}`}>
                  <Mail />
                  Get in touch
                </a>
              </Button>
            ) : (
              <Button size="lg" disabled>
                <Mail />
                Email coming soon
              </Button>
            )}
            {bookingUrl ? (
              <Button asChild size="lg" variant="outline">
                <a href={bookingUrl} target="_blank" rel="noreferrer">
                  Book a conversation
                </a>
              </Button>
            ) : null}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {linkedinUrl ? (
              <a
                href={linkedinUrl}
                className="inline-flex min-h-11 items-center gap-2 px-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-primary"
                target="_blank"
                rel="noreferrer"
              >
                <LinkedInIcon />
                LinkedIn
              </a>
            ) : (
              <span className="text-sm text-muted-foreground">
                LinkedIn coming soon
              </span>
            )}
            {githubUrl ? (
              <a
                href={githubUrl}
                className="inline-flex min-h-11 items-center gap-2 px-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-primary"
                target="_blank"
                rel="noreferrer"
              >
                <GitHubIcon />
                GitHub
              </a>
            ) : (
              <span className="text-sm text-muted-foreground">
                GitHub coming soon
              </span>
            )}
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
