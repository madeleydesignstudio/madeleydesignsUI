import * as React from "react"

import { cn } from "@/lib/utils"

type MeasureRulerProps = Omit<React.ComponentProps<"figure">, "children"> & {
  /** The length the bar stands for, in `unit`. */
  length: number
  unit?: string
  /** How many equal segments to draw. */
  segments?: number
}

type DimensionProps = React.ComponentProps<"div"> & {
  /** The measured length, written on the line and read as the name. */
  label: string
}

function formatLength(value: number) {
  return Number.isInteger(value) ? String(value) : value.toFixed(2).replace(/0$/, "").replace(/\.0$/, "")
}

/**
 * A graphic scale: equal segments, alternating ink, labelled at the ends.
 * Pair it with `Dimension` for a measured length on a drawing.
 */
function MeasureRuler({ length, unit = "m", segments = 4, className, ...props }: MeasureRulerProps) {
  const count = Math.max(1, segments)
  return (
    <figure data-slot="measure-ruler" className={cn("m-0 w-full", className)} {...props}>
      <div
        role="img"
        aria-label={`Scale bar, 0 to ${formatLength(length)} ${unit}`}
        className="flex h-3 w-full border border-foreground"
      >
        {Array.from({ length: count }, (_, index) => (
          <span
            key={index}
            aria-hidden="true"
            className={cn("flex-1 border-r border-foreground last:border-r-0", index % 2 === 0 && "bg-foreground")}
          />
        ))}
      </div>
      <div aria-hidden="true" className="mt-1 flex justify-between font-mono text-[11px] text-muted-foreground">
        <span>0</span>
        <span>
          {formatLength(length)} {unit}
        </span>
      </div>
    </figure>
  )
}

/** A dimension line: extension ticks, a hairline, and the length in the middle. */
function Dimension({ label, className, ...props }: DimensionProps) {
  return (
    <div
      data-slot="dimension"
      role="img"
      aria-label={label}
      className={cn("flex w-full items-end", className)}
      {...props}
    >
      <span aria-hidden="true" className="h-3 w-px bg-foreground" />
      <span aria-hidden="true" className="mb-[5px] h-px flex-1 bg-foreground" />
      <span className="px-2 font-mono text-xs leading-none">{label}</span>
      <span aria-hidden="true" className="mb-[5px] h-px flex-1 bg-foreground" />
      <span aria-hidden="true" className="h-3 w-px bg-foreground" />
    </div>
  )
}

export { MeasureRuler, Dimension }
export type { MeasureRulerProps, DimensionProps }
