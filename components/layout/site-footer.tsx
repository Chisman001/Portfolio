import Link from "next/link"

import { site } from "@/content/site"

export function SiteFooter() {
  const year = new Date().getFullYear()
  const links = [
    site.contact.githubUrl
      ? { label: "GitHub", href: site.contact.githubUrl, external: true }
      : undefined,
    site.contact.linkedinUrl
      ? { label: "LinkedIn", href: site.contact.linkedinUrl, external: true }
      : undefined,
    { label: "Contact", href: "/#contact", external: false },
  ].filter((link): link is { label: string; href: string; external: boolean } =>
    Boolean(link)
  )

  return (
    <footer className="border-t border-border bg-background">
      <div className="container flex flex-col gap-4 py-8 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-muted-foreground">
          © {year} {site.name}
        </p>
        <p className="text-sm text-muted-foreground">{site.branding}</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((link) =>
            link.external ? (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-primary"
                target="_blank"
                rel="noreferrer"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-primary"
              >
                {link.label}
              </Link>
            )
          )}
        </div>
      </div>
    </footer>
  )
}
