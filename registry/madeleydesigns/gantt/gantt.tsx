import * as React from "react"

import { cn } from "@/lib/utils"

type GanttTask = {
  id: string
  name: string
  /** Week index, from 0. */
  start: number
  /** Length in weeks. At least 1. */
  weeks: number
}

type GanttProps = React.ComponentProps<"div"> & {
  tasks: GanttTask[]
  /** Column headings, one per week. Defaults to W1, W2, … covering every task. */
  weeks?: string[]
  /** The week to mark as now, counting from 0. */
  today?: number
  caption?: string
}

/**
 * Programme bars on a week grid. The table says the range in words; the
 * bars repeat it for the eye. Nothing moves.
 */
function Gantt({ tasks, weeks, today, caption = "Programme", className, ...props }: GanttProps) {
  const span = Math.max(1, weeks?.length ?? 0, ...tasks.map((task) => task.start + task.weeks))
  const headings =
    weeks && weeks.length >= span
      ? weeks.slice(0, span)
      : Array.from({ length: span }, (_, index) => weeks?.[index] ?? `W${index + 1}`)

  return (
    <div data-slot="gantt" className={cn("w-full overflow-x-auto", className)} {...props}>
      <table className="w-full min-w-[36rem] border-collapse text-sm">
        <caption className="mb-3 caption-top text-left text-sm text-muted-foreground">
          {caption}
          {today !== undefined && <span className="sr-only"> This week is week {today + 1}.</span>}
        </caption>
        <thead>
          <tr className="border-b border-border">
            <th scope="col" className="w-40 py-2 pr-4 text-left font-normal text-muted-foreground">
              Task
            </th>
            <th scope="col" className="p-0 font-normal">
              <span className="sr-only">Weeks</span>
              <div
                aria-hidden="true"
                className="grid"
                style={{ gridTemplateColumns: `repeat(${span}, minmax(1.75rem, 1fr))` }}
              >
                {headings.map((heading, index) => (
                  <span
                    key={`${heading}-${index}`}
                    className={cn(
                      "px-1 py-2 text-center font-mono text-[11px] text-muted-foreground",
                      today === index && "text-primary-text"
                    )}
                  >
                    {heading}
                  </span>
                ))}
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          {tasks.length === 0 ? (
            <tr>
              <td colSpan={2} className="py-4 text-muted-foreground">
                Nothing on the programme.
              </td>
            </tr>
          ) : (
            tasks.map((task) => {
              const start = Math.max(0, task.start)
              const length = Math.max(1, task.weeks)
              return (
                <tr key={task.id} className="border-b border-border">
                  <th scope="row" className="py-3 pr-4 text-left align-middle font-medium">
                    {task.name}
                    <span className="mt-0.5 block font-mono text-[11px] font-normal text-muted-foreground">
                      W{start + 1}–W{start + length}
                    </span>
                  </th>
                  <td className="p-0">
                    <div
                      aria-hidden="true"
                      className="grid h-10 items-center"
                      style={{ gridTemplateColumns: `repeat(${span}, minmax(1.75rem, 1fr))` }}
                    >
                      {Array.from({ length: span }, (_, index) => {
                        const on = index >= start && index < start + length
                        const first = index === start
                        const last = index === start + length - 1
                        return (
                          <span key={index} className={cn("flex h-full items-center", today === index && "bg-primary/10")}>
                            {on && (
                              <span
                                className={cn(
                                  "h-2.5 w-full bg-primary",
                                  first && "ml-1 rounded-l-sm",
                                  last && "mr-1 rounded-r-sm"
                                )}
                              />
                            )}
                          </span>
                        )
                      })}
                    </div>
                  </td>
                </tr>
              )
            })
          )}
        </tbody>
      </table>
    </div>
  )
}

export { Gantt }
export type { GanttProps, GanttTask }
