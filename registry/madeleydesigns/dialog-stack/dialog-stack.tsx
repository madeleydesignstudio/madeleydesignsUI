import * as React from "react"

import { cn } from "@/lib/utils"

type DialogStackProps = React.ComponentProps<"div"> & {
  /** The sheet in front, counting from 0. */
  index: number
  /** Name for the group, read once. */
  label?: string
}

type DialogSheetProps = React.ComponentProps<"section"> & {
  title: string
}

/**
 * Steps stacked like sheets of paper. Only the front sheet is in the tab
 * order; the ones behind peek out above it and stay inert.
 */
function DialogStack({ index, label = "Steps", className, children, ...props }: DialogStackProps) {
  const sheets = React.Children.toArray(children).filter(React.isValidElement)
  const front = sheets.length === 0 ? 0 : Math.min(Math.max(index, 0), sheets.length - 1)
  const peek = 14

  return (
    <div
      data-slot="dialog-stack"
      role="group"
      aria-label={label}
      className={cn("relative", className)}
      style={{ paddingTop: front * peek }}
      {...props}
    >
      <p className="sr-only" aria-live="polite">
        Step {front + 1} of {sheets.length}
        {sheets[front] && React.isValidElement<{ title?: string }>(sheets[front]) && sheets[front].props.title
          ? `: ${sheets[front].props.title}`
          : ""}
      </p>
      {sheets.map((sheet, sheetIndex) => {
        if (sheetIndex > front) return null
        const current = sheetIndex === front
        return (
          <div
            key={sheetIndex}
            inert={current ? undefined : true}
            aria-hidden={current ? undefined : true}
            className={cn(
              "border border-border bg-background shadow-sm",
              current ? "relative" : "absolute right-0 left-0 h-10 overflow-hidden"
            )}
            style={{ zIndex: sheetIndex, top: current ? undefined : sheetIndex * peek }}
          >
            {sheet}
          </div>
        )
      })}
    </div>
  )
}

function DialogSheet({ title, className, children, ...props }: DialogSheetProps) {
  return (
    <section data-slot="dialog-sheet" className={cn("flex flex-col gap-3 p-6", className)} {...props}>
      <h3 className="m-0 text-xl leading-tight font-medium">{title}</h3>
      {children}
    </section>
  )
}

export { DialogStack, DialogSheet }
export type { DialogStackProps, DialogSheetProps }
