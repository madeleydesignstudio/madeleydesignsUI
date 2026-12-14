import * as React from "react"

import { cn } from "@/lib/utils"

type ContributionDay = {
  /** ISO date, YYYY-MM-DD. */
  date: string
  count: number
}

type ContributionGraphProps = Omit<React.ComponentProps<"figure">, "children"> & {
  days: ContributionDay[]
  /** What the year is of, in words. The total is added beside it. */
  label: string
}

const LEVELS = ["bg-foreground/10", "bg-primary/30", "bg-primary/55", "bg-primary/75", "bg-primary"]
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

function utc(iso: string) {
  const [year, month, day] = iso.split("-").map(Number)
  if (!year || !month || !day) return null
  const date = new Date(Date.UTC(year, month - 1, day))
  return Number.isNaN(date.getTime()) ? null : date
}

function iso(date: Date) {
  return date.toISOString().slice(0, 10)
}

function addDays(date: Date, days: number) {
  const next = new Date(date)
  next.setUTCDate(next.getUTCDate() + days)
  return next
}

function monday(date: Date) {
  const day = date.getUTCDay()
  return addDays(date, day === 0 ? -6 : 1 - day)
}

/**
 * A year of activity in squares, Monday to Sunday, darker red for busier
 * days. The caption carries the total; the squares are a picture of it.
 */
function ContributionGraph({ days, label, className, ...props }: ContributionGraphProps) {
  const counts = new Map<string, number>()
  let first: Date | null = null
  let last: Date | null = null
  let total = 0
  let max = 0
  for (const day of days) {
    const date = utc(day.date)
    if (!date) continue
    const key = iso(date)
    const count = Math.max(0, day.count)
    counts.set(key, count)
    total += count
    if (count > max) max = count
    if (!first || date < first) first = date
    if (!last || date > last) last = date
  }

  const weeks: { label: string; days: { date: string; count: number }[] }[] = []
  if (first && last) {
    const title = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })
    for (let cursor = monday(first); cursor <= last; cursor = addDays(cursor, 7)) {
      const column: { date: string; count: number }[] = []
      let month = ""
      for (let offset = 0; offset < 7; offset++) {
        const date = addDays(cursor, offset)
        const key = iso(date)
        if (date.getUTCDate() === 1) month = MONTHS[date.getUTCMonth()]
        column.push({ date: title.format(date), count: counts.get(key) ?? 0 })
      }
      weeks.push({ label: month, days: column })
    }
  }

  const level = (count: number) => {
    if (count <= 0 || max <= 0) return 0
    return Math.min(4, Math.max(1, Math.ceil((count / max) * 4)))
  }

  return (
    <figure data-slot="contribution-graph" className={cn("m-0 w-full", className)} {...props}>
      <figcaption className="mb-3 flex items-baseline justify-between gap-4">
        <span>{label}</span>
        <span className="font-mono text-xs text-muted-foreground">{total}</span>
      </figcaption>
      {weeks.length === 0 ? (
        <p className="m-0 text-sm text-muted-foreground">No days yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <div className="flex gap-[3px]" aria-hidden="true">
            {weeks.map((week, index) => (
              <div key={index} className="flex w-[11px] min-w-[11px] flex-col gap-[3px]">
                <span className="h-4 overflow-visible font-mono text-[10px] leading-4 whitespace-nowrap text-muted-foreground">
                  {week.label}
                </span>
                {week.days.map((day) => (
                  <span
                    key={day.date}
                    title={`${day.date}: ${day.count === 0 ? "none" : day.count}`}
                    className={cn("size-[11px]", LEVELS[level(day.count)])}
                  />
                ))}
              </div>
            ))}
          </div>
          <div aria-hidden="true" className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
            <span>Less</span>
            {LEVELS.map((tone) => (
              <span key={tone} className={cn("size-[11px]", tone)} />
            ))}
            <span>More</span>
          </div>
        </div>
      )}
    </figure>
  )
}

export { ContributionGraph }
export type { ContributionGraphProps, ContributionDay }
