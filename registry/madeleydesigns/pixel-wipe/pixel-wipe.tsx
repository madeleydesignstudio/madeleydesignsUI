"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type PixelWipeProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Change this value to play the wipe. The first render never plays. */
  trigger: unknown
  /** Tiles across. Rows follow from the aspect ratio. */
  columns?: number
  rows?: number
  /** Whole wipe, cover and clear, in milliseconds. */
  duration?: number
  /** Fires when the tiles fully cover the area: swap content here. */
  onCovered?: () => void
  onDone?: () => void
  /** Cover the viewport instead of the nearest positioned parent. */
  fixed?: boolean
}

const KEYFRAMES = `
@keyframes mds-pixel-wipe {
  0% { opacity: 0; background: var(--wipe-edge-2); }
  10% { opacity: 1; background: var(--wipe-edge-2); }
  20% { background: var(--wipe-edge-1); }
  30% { background: var(--primary); }
  70% { background: var(--primary); }
  80% { background: var(--wipe-edge-1); }
  90% { opacity: 1; background: var(--wipe-edge-2); }
  100% { opacity: 0; background: var(--wipe-edge-2); }
}`

function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])
  return reduced
}

/**
 * A page or section transition in stepped red tiles. The tiles sweep in on
 * a diagonal, hold for a beat, then clear the same way.
 */
function PixelWipe({
  trigger,
  columns = 12,
  rows = 8,
  duration = 700,
  onCovered,
  onDone,
  fixed = false,
  className,
  style,
  ...props
}: PixelWipeProps) {
  const reduced = usePrefersReducedMotion()
  const [run, setRun] = React.useState(0)
  const mounted = React.useRef(false)
  const callbacks = React.useRef({ onCovered, onDone })
  callbacks.current = { onCovered, onDone }

  React.useEffect(() => {
    if (!mounted.current) {
      mounted.current = true
      return
    }
    if (reduced) {
      // No motion: swap straight away.
      callbacks.current.onCovered?.()
      callbacks.current.onDone?.()
      return
    }
    setRun((value) => value + 1)
    // Every tile is solid between 0.6 and 0.7 of a tile's run (see below).
    const tile = duration / 1.3
    const covered = setTimeout(() => callbacks.current.onCovered?.(), tile * 0.62)
    const done = setTimeout(() => {
      callbacks.current.onDone?.()
      setRun(0)
    }, duration + 32)
    return () => {
      clearTimeout(covered)
      clearTimeout(done)
    }
    // Only the trigger starts a wipe.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger])

  if (!run) return null

  // Each tile runs in (0-30%), holds (30-70%) and clears (70-100%). The
  // diagonal delay spans 30% of a tile, so the last tile is solid before the
  // first starts to clear: the area is fully covered from 0.6 to 0.7.
  const tile = duration / 1.3
  const spread = tile * 0.3
  const diagonal = columns + rows - 2 || 1

  return (
    <div
      key={run}
      data-slot="pixel-wipe"
      aria-hidden="true"
      className={cn(
        "pointer-events-none z-50 grid overflow-hidden",
        fixed ? "fixed inset-0" : "absolute inset-0",
        className
      )}
      style={
        {
          gridTemplateColumns: `repeat(${columns}, 1fr)`,
          gridTemplateRows: `repeat(${rows}, 1fr)`,
          "--wipe-edge-1": "color-mix(in oklab, var(--primary) 62%, var(--background))",
          "--wipe-edge-2": "color-mix(in oklab, var(--primary) 30%, var(--background))",
          ...style,
        } as React.CSSProperties
      }
      {...props}
    >
      <style>{KEYFRAMES}</style>
      {Array.from({ length: columns * rows }, (_, index) => {
        const x = index % columns
        const y = Math.floor(index / columns)
        return (
          <span
            key={index}
            className="opacity-0"
            style={{
              animation: `mds-pixel-wipe ${tile}ms steps(1, end) ${
                ((x + y) / diagonal) * spread
              }ms both`,
            }}
          />
        )
      })}
    </div>
  )
}

export { PixelWipe }
export type { PixelWipeProps }
