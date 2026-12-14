"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type SteppedStripProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** How many pixels in the strip. */
  steps?: number
  /**
   * 0 to 1. Leave it out and the strip fills as it scrolls through the
   * viewport, empty at the bottom and full once it has risen past centre.
   */
  progress?: number
  /** Name for the progress bar. */
  label?: string
}

function useQuiet(ref: React.RefObject<HTMLElement | null>) {
  const [quiet, setQuiet] = React.useState(false)
  React.useEffect(() => {
    const node = ref.current
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const read = () => setQuiet(media.matches || Boolean(node?.closest("[data-reduced]")))
    read()
    media.addEventListener("change", read)
    const observer = new MutationObserver(read)
    let parent = node?.parentElement ?? null
    while (parent) {
      observer.observe(parent, { attributes: true, attributeFilter: ["data-reduced"] })
      parent = parent.parentElement
    }
    return () => {
      media.removeEventListener("change", read)
      observer.disconnect()
    }
  }, [ref])
  return quiet
}

/**
 * A red pixel strip that fills in steps. Pass `progress` to drive it, or
 * leave it out and it follows scroll. With reduced motion it is already full.
 */
function SteppedStrip({ steps = 24, progress, label = "Progress", className, ...props }: SteppedStripProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const quiet = useQuiet(ref)
  const controlled = progress !== undefined
  const [scrolled, setScrolled] = React.useState(0)

  React.useEffect(() => {
    if (controlled || quiet) return
    const node = ref.current
    if (!node) return
    let frame = 0
    const measure = () => {
      const rect = node.getBoundingClientRect()
      const start = window.innerHeight * 0.9
      const end = window.innerHeight * 0.35
      const next = (start - rect.top) / (start - end || 1)
      setScrolled(Math.min(1, Math.max(0, next)))
    }
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [controlled, quiet])

  const count = Math.max(1, steps)
  const amount = quiet ? 1 : Math.min(1, Math.max(0, controlled ? progress : scrolled))
  const filled = Math.round(amount * count)

  return (
    <div
      ref={ref}
      data-slot="stepped-strip"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={count}
      aria-valuenow={filled}
      className={cn("flex flex-wrap gap-[3px]", className)}
      {...props}
    >
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          data-pixel=""
          aria-hidden="true"
          className={cn("size-2.5", index < filled ? "bg-primary" : "bg-foreground/12")}
        />
      ))}
    </div>
  )
}

export { SteppedStrip }
export type { SteppedStripProps }
