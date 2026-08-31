import type { Metadata } from "next"
import { Inter, Space_Grotesk } from "next/font/google"

import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { site } from "@/content/site"

import "./globals.css"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
})

const siteUrl = new URL("https://portfolio-five-eta-aq9lbjpif1.vercel.app/")

const socialDescription =
  "I build practical ML systems and data-driven products, from problem definition and data analysis to model evaluation."

const openGraphTitle = `${site.name} | ${site.role}`
const openGraphImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${site.name} — ${site.role}`,
}

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: `${site.shortName} | ${site.role}`,
    template: `%s | ${site.shortName}`,
  },
  description: site.claim,
  openGraph: {
    title: openGraphTitle,
    description: socialDescription,
    type: "website",
    siteName: site.shortName,
    url: siteUrl,
    images: [openGraphImage],
  },
  twitter: {
    card: "summary_large_image",
    title: openGraphTitle,
    description: socialDescription,
    images: [openGraphImage.url],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;document.documentElement.classList.add("js-reveal")}catch(e){}})();`,
          }}
        />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} min-h-screen bg-background font-sans antialiased`}
      >
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  )
}
