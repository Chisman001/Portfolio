import Image from "next/image"

import { cn } from "@/lib/utils"

interface CoverVisualProps {
  title: string
  src?: string
  alt?: string
  className?: string
  priority?: boolean
}

export function CoverVisual({
  title,
  src,
  alt,
  className,
  priority = false,
}: CoverVisualProps) {
  if (src)
    return (
      <div
        className={cn(
          "relative aspect-[16/10] overflow-hidden rounded-lg border border-border bg-secondary",
          className
        )}
      >
        <Image
          src={src}
          alt={alt ?? title}
          fill
          priority={priority}
          className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.025]"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
    )

  return (
    <div
      className={cn(
        "flex aspect-[16/10] items-end rounded-lg border border-dashed border-border bg-secondary/70 p-5",
        className
      )}
      aria-hidden="true"
    >
      <div>
        <p className="font-heading text-sm font-medium text-foreground">
          {title}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Visual evidence coming soon
        </p>
      </div>
    </div>
  )
}
