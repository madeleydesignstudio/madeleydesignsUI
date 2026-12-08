import * as React from "react"

import { cn } from "@/lib/utils"

type DrawingStatus =
  | "issued"
  | "for-comment"
  | "for-construction"
  | "superseded"
  | "overdue"

type Drawing = {
  number: string
  title: string
  revision: string
  status: DrawingStatus
  /** ISO date, shown as "7 Dec 2026". */
  issued?: string
}

const STATUS_LABEL: Record<DrawingStatus, string> = {
  issued: "issued",
  "for-comment": "for comment",
  "for-construction": "for construction",
  superseded: "superseded",
  overdue: "overdue",
}

// Needs attention: drawn in red. Everything else stays ink.
const ATTENTION = new Set<DrawingStatus>(["for-comment", "overdue"])

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso))
}

function DrawingStatusTag({ status }: { status: DrawingStatus }) {
  return (
    <span
      data-slot="drawing-status"
      data-status={status}
      className={cn(
        "inline-block rounded-sm border px-1.5 py-px font-mono text-[11px] leading-5 whitespace-nowrap",
        ATTENTION.has(status)
          ? "border-primary-text/60 text-primary-text"
          : "border-foreground/50 text-foreground",
        status === "superseded" && "line-through opacity-60"
      )}
    >
      {STATUS_LABEL[status]}
    </span>
  )
}

type DrawingRegisterProps = React.ComponentProps<"table"> & {
  drawings: Drawing[]
  /** Read by screen readers; shown when `showCaption` is set. */
  caption?: string
  showCaption?: boolean
}

/**
 * Drawing numbers, revisions and status at a glance. A plain table, so it
 * sorts, copies and prints like one.
 */
function DrawingRegister({
  drawings,
  caption = "Drawing register",
  showCaption = false,
  className,
  ...props
}: DrawingRegisterProps) {
  const hasDates = drawings.some((drawing) => drawing.issued)
  const head = "py-2.5 pr-4 text-left text-xs font-normal text-muted-foreground"
  const cell = "py-3 pr-4 align-baseline"
  return (
    <div data-slot="drawing-register" className="w-full overflow-x-auto">
      <table
        className={cn("w-full min-w-[520px] border-collapse", className)}
        {...props}
      >
        <caption
          className={cn(
            showCaption
              ? "pb-3 text-left text-sm text-muted-foreground"
              : "sr-only"
          )}
        >
          {caption}
        </caption>
        <thead>
          <tr className="border-b border-foreground/70">
            <th scope="col" className={head}>Drawing</th>
            <th scope="col" className={head}>Title</th>
            <th scope="col" className={head}>Rev</th>
            <th scope="col" className={head}>Status</th>
            {hasDates && <th scope="col" className={cn(head, "pr-0 text-right")}>Issued</th>}
          </tr>
        </thead>
        <tbody>
          {drawings.map((drawing) => (
            <tr key={drawing.number} className="border-b border-rule">
              <th scope="row" className={cn(cell, "text-left font-mono text-sm font-normal")}>
                {drawing.number}
              </th>
              <td className={cn(cell, "text-[15px]")}>{drawing.title}</td>
              <td className={cn(cell, "font-mono text-sm")}>{drawing.revision}</td>
              <td className={cell}>
                <DrawingStatusTag status={drawing.status} />
              </td>
              {hasDates && (
                <td className={cn(cell, "pr-0 text-right font-mono text-sm text-muted-foreground tabular-nums")}>
                  {drawing.issued ? (
                    <time dateTime={drawing.issued}>{formatDate(drawing.issued)}</time>
                  ) : (
                    "—"
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export { DrawingRegister, DrawingStatusTag }
export type { Drawing, DrawingStatus, DrawingRegisterProps }
