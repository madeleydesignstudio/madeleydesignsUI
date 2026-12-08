"use client"

import { motion, useReducedMotion } from "motion/react"
import * as React from "react"

import { cn } from "@/lib/utils"

type SplitStatementProps = Omit<React.ComponentProps<"h2">, "children"> & {
  /** One string per line. Breaks stay where you put them at every width. */
  lines: string[]
  as?: "h1" | "h2" | "h3" | "p"
  /** Seconds between lines. */
  stagger?: number
  /** Seconds per line. */
  duration?: number
  /** Play when scrolled into view rather than on mount. */
  onView?: boolean
}

/**
 * A headline revealed line by line: each line rises out of its own mask.
 * The heading's text is the plain sentence; the moving lines are decoration.
 */
function SplitStatement({
  lines,
  as = "h2",
  stagger = 0.08,
  duration = 0.7,
  onView = true,
  className,
  ...props
}: SplitStatementProps) {
  const reduce = useReducedMotion()
  const Tag = as
  const play = onView ? { whileInView: "shown", viewport: { once: true, amount: 0.5 } } : { animate: "shown" }

  return (
    <Tag data-slot="split-statement" className={cn("m-0", className)} {...props}>
      <span className="sr-only">{lines.join(" ")}</span>
      <motion.span
        aria-hidden="true"
        className="block"
        initial={reduce ? false : "hidden"}
        {...play}
        transition={{ staggerChildren: stagger }}
      >
        {lines.map((line, index) => (
          <span key={index} className="block overflow-hidden pb-[0.08em]">
            <motion.span
              className="block"
              variants={{ hidden: { y: "105%" }, shown: { y: "0%" } }}
              transition={{ duration, ease: [0.16, 1, 0.3, 1] }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}

export { SplitStatement }
export type { SplitStatementProps }
