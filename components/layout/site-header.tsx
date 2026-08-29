"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"
import { navItems, site } from "@/content/site"
import { cn } from "@/lib/utils"

const sectionIds = ["about", "projects", "experience", "resume", "contact"]

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeId, setActiveId] = useState<string>("")
  const pathname = usePathname()
  const isHome = pathname === "/"

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 8)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (!isHome) return

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]?.target.id) setActiveId(visible[0].target.id)
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [isHome])

  function handleToggle() {
    setIsOpen((current) => !current)
  }

  function handleNavigate() {
    setIsOpen(false)
  }

  function hrefFor(href: string) {
    return isHome ? href.replace("/", "") : href
  }

  function isActive(href: string) {
    const id = href.split("#")[1]
    return Boolean(id && activeId === id)
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-all duration-200",
        isScrolled
          ? "border-border/90 bg-background/80 shadow-[0_1px_0_hsl(var(--border))] backdrop-blur-md"
          : "border-border/60 bg-background/70 backdrop-blur-sm"
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="font-heading text-base font-semibold tracking-tight transition-colors duration-200 hover:text-primary md:text-lg"
        >
          {site.shortName}
        </Link>
        <nav
          className="hidden items-center gap-0.5 md:flex"
          aria-label="Primary"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={hrefFor(item.href)}
              data-active={isActive(item.href)}
              className="nav-link"
              aria-current={isActive(item.href) ? "location" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={handleToggle}
        >
          {isOpen ? <X /> : <Menu />}
        </Button>
      </div>
      <div
        id="mobile-nav"
        className={cn(
          "border-t border-border bg-background md:hidden",
          isOpen ? "block" : "hidden"
        )}
      >
        <nav className="container flex flex-col py-2" aria-label="Mobile">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={hrefFor(item.href)}
              className={cn(
                "inline-flex min-h-11 items-center py-2 text-base font-medium transition-colors duration-200",
                isActive(item.href) ? "text-primary" : "text-foreground"
              )}
              aria-current={isActive(item.href) ? "location" : undefined}
              onClick={handleNavigate}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
