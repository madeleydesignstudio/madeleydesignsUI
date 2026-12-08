"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type RevealState = "static" | "armed" | "revealed"

const RevealContext = React.createContext<{ state: RevealState; stagger: number }>(
  { state: "static", stagger: 80 }
)

type RuledRevealProps = React.ComponentProps<"div"> & {
  /** Play even when the block is already on screen when it mounts. */
  playOnMount?: boolean
  /** Milliseconds between one cell and the next. */
  stagger?: number
}

/**
 * Hairlines draw across, then the cells fill in, when the block scrolls
 * into view. Server-rendered content stays visible: without JavaScript, or
 * when the block is already on screen, nothing is hidden.
 */
function RuledReveal({
  playOnMount = false,
  stagger = 80,
  className,
  children,
  ...props
}: RuledRevealProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [state, setState] = React.useState<RevealState>("static")

  React.useLayoutEffect(() => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const rect = node.getBoundingClientRect()
    const onScreen = rect.top < window.innerHeight && rect.bottom > 0
    if (onScreen && !playOnMount) return

    setState("armed")
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          requestAnimationFrame(() => setState("revealed"))
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [playOnMount])

  const armed = state === "armed"
  return (
    <RevealContext.Provider value={{ state, stagger }}>
      <div
        ref={ref}
        data-slot="ruled-reveal"
        data-state={state}
        className={cn("relative grid md:auto-cols-fr md:grid-flow-col", className)}
        {...props}
      >
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-x-0 top-0 h-px origin-left bg-border transition-transform duration-[400ms] ease-out",
            armed && "scale-x-0"
          )}
        />
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-x-0 bottom-0 h-px origin-left bg-border transition-transform delay-100 duration-[400ms] ease-out",
            armed && "scale-x-0"
          )}
        />
        {children}
      </div>
    </RevealContext.Provider>
  )
}

function RuledRevealCell({
  index = 0,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Position in the row, for the stagger. The first cell has no left rule. */
  index?: number
}) {
  const { state, stagger } = React.useContext(RevealContext)
  const armed = state === "armed"
  const delay = 400 + index * stagger
  return (
    <div
      data-slot="ruled-reveal-cell"
      className={cn("relative px-6 py-8 md:px-8", className)}
      {...props}
    >
      {index > 0 && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute top-0 bottom-0 left-0 w-px origin-top bg-border transition-transform duration-[400ms] ease-out max-md:inset-x-0 max-md:bottom-auto max-md:h-px max-md:w-auto max-md:origin-left",
            armed && "scale-y-0 max-md:scale-x-0 max-md:scale-y-100"
          )}
          style={{ transitionDelay: `${200 + index * 40}ms` }}
        />
      )}
      <div
        className={cn(
          "transition-[opacity,translate] duration-[400ms] ease-out",
          armed && "translate-y-1 opacity-0"
        )}
        style={{ transitionDelay: state === "revealed" ? `${delay}ms` : "0ms" }}
      >
        {children}
      </div>
    </div>
  )
}

export { RuledReveal, RuledRevealCell }
export type { RuledRevealProps }
