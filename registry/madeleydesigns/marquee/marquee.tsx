import * as React from "react"

import { cn } from "@/lib/utils"

const KEYFRAMES = `
@keyframes mds-marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
@media (prefers-reduced-motion: reduce) { [data-slot=marquee-track] { animation: none !important } }
`

type MarqueeProps = React.ComponentProps<"div"> & {
  /** Seconds for one full loop. */
  duration?: number
  reverse?: boolean
  pauseOnHover?: boolean
  /** Fade both edges into the background. */
  fade?: boolean
  /** Name for the region, read by screen readers. */
  label?: string
}

/**
 * A slow horizontal loop of logos, clients or facts, divided by hairlines.
 * The copy that makes the loop seamless is hidden from screen readers, and
 * the track stops with reduced motion.
 */
function Marquee({
  duration = 40,
  reverse = false,
  pauseOnHover = true,
  fade = true,
  label,
  className,
  children,
  ...props
}: MarqueeProps) {
  const items = React.Children.toArray(children)
  const row = (hidden: boolean) =>
    items.map((child, index) => (
      <li
        key={`${hidden ? "copy" : "item"}-${index}`}
        aria-hidden={hidden || undefined}
        className="flex shrink-0 items-center border-r border-border px-8"
      >
        {child}
      </li>
    ))

  return (
    <div
      data-slot="marquee"
      role="region"
      aria-label={label}
      className={cn(
        "group/marquee relative overflow-hidden border-y border-border",
        fade && "[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]",
        className
      )}
      {...props}
    >
      <style>{KEYFRAMES}</style>
      <ul
        data-slot="marquee-track"
        className={cn(
          "m-0 flex w-max list-none p-0 py-5",
          pauseOnHover && "group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused]"
        )}
        style={{
          animation: `mds-marquee ${duration}s linear infinite`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {row(false)}
        {row(true)}
      </ul>
    </div>
  )
}

export { Marquee }
export type { MarqueeProps }
