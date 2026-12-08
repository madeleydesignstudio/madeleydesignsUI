"use client"

import { animate, useInView, useReducedMotion } from "motion/react"
import * as React from "react"

import { cn } from "@/lib/utils"

type NumberTickerProps = Omit<React.ComponentProps<"span">, "children"> & {
  /** The number to land on. */
  value: number
  /** Where the count starts. */
  from?: number
  /** Seconds. */
  duration?: number
  /** Passed to Intl.NumberFormat, e.g. { style: "currency", currency: "GBP" }. */
  format?: Intl.NumberFormatOptions
  locale?: string
  /** Wait until the number scrolls into view. */
  startOnView?: boolean
}

/**
 * Counts up to a value in tabular figures. Screen readers get the final
 * value once; the counting digits are hidden from them.
 */
function NumberTicker({
  value,
  from = 0,
  duration = 1.2,
  format,
  locale = "en-GB",
  startOnView = true,
  className,
  ...props
}: NumberTickerProps) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const reduce = useReducedMotion()
  const inView = useInView(ref, { once: true, amount: 0.6 })
  // Keyed on the options' content, so an inline object does not restart the count.
  const formatKey = JSON.stringify(format ?? {})
  const formatter = React.useMemo(
    () => new Intl.NumberFormat(locale, JSON.parse(formatKey) as Intl.NumberFormatOptions),
    [locale, formatKey]
  )
  const decimals = (format?.maximumFractionDigits ?? 0) > 0
  const final = formatter.format(value)

  // Before paint, park the digits at the start so the count is visible.
  React.useLayoutEffect(() => {
    if (reduce || !ref.current) return
    ref.current.textContent = formatter.format(from)
  }, [reduce, formatter, from])

  React.useEffect(() => {
    const node = ref.current
    if (!node) return
    if (reduce) {
      node.textContent = final
      return
    }
    if (startOnView && !inView) return
    const controls = animate(from, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        const rounded = decimals ? latest : Math.round(latest)
        node.textContent = formatter.format(rounded)
      },
    })
    return () => controls.stop()
  }, [reduce, inView, startOnView, from, value, duration, formatter, decimals, final])

  return (
    <span data-slot="number-ticker" className={cn("tabular-nums", className)} {...props}>
      <span className="sr-only">{final}</span>
      <span ref={ref} aria-hidden="true">
        {final}
      </span>
    </span>
  )
}

export { NumberTicker }
export type { NumberTickerProps }
