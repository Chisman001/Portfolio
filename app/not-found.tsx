import Link from "next/link"

import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="container flex min-h-[60vh] flex-col items-center justify-center py-24 text-center"
    >
      <p className="text-sm font-medium uppercase tracking-wide text-accent">
        404
      </p>
      <h1 className="mt-3 text-3xl font-semibold md:text-4xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        That route does not exist. Head back to the work on the home page.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">Back home</Link>
      </Button>
    </main>
  )
}
