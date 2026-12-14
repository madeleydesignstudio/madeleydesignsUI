"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

const MOTION = `
[data-slot="rivet"] { transform: translate(-50%, -50%); transition: transform 180ms ease-out; }
[data-slot="rivet-grid"][data-tracking] [data-slot="rivet"] {
  transform: translate(
    calc(-50% + clamp(-8px, (var(--px) - var(--rx)) * 0.45px, 8px)),
    calc(-50% + clamp(-8px, (var(--py) - var(--ry)) * 0.45px, 8px))
  );
}
@media (prefers-reduced-motion: reduce) {
  [data-slot="rivet"] { transition: none; }
  [data-slot="rivet-grid"][data-tracking] [data-slot="rivet"] { transform: translate(-50%, -50%); }
}
[data-reduced] [data-slot="rivet"] { transition: none; }
[data-reduced] [data-slot="rivet-grid"][data-tracking] [data-slot="rivet"] { transform: translate(-50%, -50%); }
`

type RivetGridProps = React.ComponentProps<"div"> & {
  columns?: number
  rows?: number
  /** Name for the pattern when it is the whole content. Hidden when you pass children. */
  label?: string
}

/**
 * A hairline grid whose 7px rivets lean toward the pointer. Decoration:
 * the lines and rivets are hidden from assistive tech, and they stay put
 * with reduced motion.
 */
function RivetGrid({ columns = 6, rows = 4, label, className, children, style, ...props }: RivetGridProps) {
  const cols = Math.max(1, columns)
  const rowCount = Math.max(1, rows)

  function track(event: React.PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100
    event.currentTarget.style.setProperty("--px", String(x))
    event.currentTarget.style.setProperty("--py", String(y))
    event.currentTarget.dataset.tracking = "true"
  }

  function rest(event: React.PointerEvent<HTMLDivElement>) {
    delete event.currentTarget.dataset.tracking
  }

  return (
    <div
      data-slot="rivet-grid"
      role={label && !children ? "img" : undefined}
      aria-label={label && !children ? label : undefined}
      onPointerMove={track}
      onPointerLeave={rest}
      className={cn("relative min-h-48", className)}
      style={{ "--px": 50, "--py": 50, ...style } as React.CSSProperties}
      {...props}
    >
      <style>{MOTION}</style>
      <div aria-hidden="true" className="absolute inset-0">
        <div
          className="grid h-full border-t border-l border-border"
          style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rowCount}, 1fr)` }}
        >
          {Array.from({ length: cols * rowCount }, (_, index) => (
            <span key={index} className="border-r border-b border-border" />
          ))}
        </div>
        {Array.from({ length: (cols + 1) * (rowCount + 1) }, (_, index) => {
          const x = index % (cols + 1)
          const y = Math.floor(index / (cols + 1))
          return (
            <span
              key={index}
              data-slot="rivet"
              className="absolute size-[7px] bg-foreground"
              style={
                {
                  left: `${(x / cols) * 100}%`,
                  top: `${(y / rowCount) * 100}%`,
                  "--rx": (x / cols) * 100,
                  "--ry": (y / rowCount) * 100,
                } as React.CSSProperties
              }
            />
          )
        })}
      </div>
      {children && <div className="relative z-10">{children}</div>}
    </div>
  )
}

export { RivetGrid }
export type { RivetGridProps }
