import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Emmanuel Chisom | Portfolio",
  description: "Machine Learning Engineer / Data Analyst — Portfolio coming soon.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
