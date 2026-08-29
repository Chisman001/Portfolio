import Link from "next/link"
import { Download, Mail } from "lucide-react"

import { GitHubIcon, LinkedInIcon } from "@/components/icons/social"
import { Button } from "@/components/ui/button"
import { Section } from "@/components/layout/section"
import { site } from "@/content/site"

export function Hero() {
  const { email, githubUrl, linkedinUrl } = site.contact

  return (
    <Section id="hero" className="relative overflow-hidden pb-10 pt-10 md:pb-16 md:pt-14">
      <div
        className="hero-grid pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-3xl text-center">
        <p
          className="hero-enter text-xs font-medium uppercase tracking-[0.2em] text-accent"
          style={{ animationDelay: "40ms" }}
        >
          {site.role}
        </p>
        <h1
          className="hero-enter mt-3 text-balance text-4xl font-semibold leading-[1.1] md:text-5xl lg:text-[3.4rem]"
          style={{ animationDelay: "120ms" }}
        >
          {site.name}
        </h1>
        <p
          className="hero-enter mt-3 text-base text-muted-foreground md:text-lg"
          style={{ animationDelay: "200ms" }}
        >
          {site.branding}
        </p>
        <p
          className="hero-enter mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-foreground md:text-xl"
          style={{ animationDelay: "280ms" }}
        >
          {site.claim}
        </p>
        <div
          className="hero-enter mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row"
          style={{ animationDelay: "360ms" }}
        >
          <Button asChild size="lg">
            <Link href="#projects">View My Work</Link>
          </Button>
          {site.resumeUrl ? (
            <Button asChild size="lg" variant="outline">
              <a href={site.resumeUrl} download>
                <Download />
                Download CV
              </a>
            </Button>
          ) : null}
        </div>
        <div
          className="hero-enter mt-6 flex flex-wrap items-center justify-center gap-x-1 gap-y-2 text-sm text-muted-foreground"
          style={{ animationDelay: "440ms" }}
        >
          {githubUrl ? (
            <a
              href={githubUrl}
              className="inline-flex min-h-11 items-center gap-1.5 px-2 font-medium transition-colors duration-200 hover:text-primary"
              target="_blank"
              rel="noreferrer"
            >
              <GitHubIcon />
              GitHub
            </a>
          ) : null}
          <span aria-hidden="true" className="hidden text-border sm:inline">
            ·
          </span>
          {linkedinUrl ? (
            <a
              href={linkedinUrl}
              className="inline-flex min-h-11 items-center gap-1.5 px-2 font-medium transition-colors duration-200 hover:text-primary"
              target="_blank"
              rel="noreferrer"
            >
              <LinkedInIcon />
              LinkedIn
            </a>
          ) : null}
          <span aria-hidden="true" className="hidden text-border sm:inline">
            ·
          </span>
          {email ? (
            <a
              href={`mailto:${email}`}
              className="inline-flex min-h-11 items-center gap-1.5 px-2 font-medium transition-colors duration-200 hover:text-primary"
            >
              <Mail className="h-4 w-4" />
              Email
            </a>
          ) : null}
        </div>
      </div>
    </Section>
  )
}
