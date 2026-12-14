import * as React from "react"

import { cn } from "@/lib/utils"

type RuledCellsProps = React.ComponentProps<"div"> & {
  /** Columns from the `md` breakpoint. One column below it. */
  columns?: 2 | 3 | 4
}

/**
 * Equal cells that share their hairlines. One grid, so neighbouring cells
 * never draw the same line twice.
 */
function RuledCells({ columns = 3, className, children, ...props }: RuledCellsProps) {
  return (
    <div
      data-slot="ruled-cells"
      className={cn(
        "grid border-t border-l border-border",
        columns === 2 && "md:grid-cols-2",
        columns === 3 && "md:grid-cols-3",
        columns === 4 && "md:grid-cols-4",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

function RuledCell({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="ruled-cell" className={cn("border-r border-b border-border px-5 py-5", className)} {...props} />
}

export { RuledCells, RuledCell }
export type { RuledCellsProps }
