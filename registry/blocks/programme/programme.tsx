"use client"

import { Gantt, type GanttTask } from "@/components/ui/gantt"
import { NumberTicker } from "@/components/ui/number-ticker"
import { StatusPill } from "@/components/ui/status-pill"
import { SteppedStrip } from "@/components/ui/stepped-strip"

const weeks = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10", "W11", "W12"]
const today = 5

const tasks: GanttTask[] = [
  { id: "survey", name: "Survey", start: 0, weeks: 2 },
  { id: "scheme", name: "Scheme design", start: 1, weeks: 3 },
  { id: "detail", name: "Detailed design", start: 3, weeks: 4 },
  { id: "steel", name: "Steelwork", start: 6, weeks: 4 },
  { id: "review", name: "Review and issue", start: 9, weeks: 3 },
]

/** A job's programme: how far through, and the bars. */
export function Programme() {
  const done = today + 1
  const left = weeks.length - done

  return (
    <section aria-labelledby="programme-title" className="flex w-full flex-col gap-8 bg-background p-6 md:p-12">
      <header className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="flex flex-col gap-3">
          <p className="m-0 font-mono text-xs text-muted-foreground">RIVERSIDE LIBRARY / STRUCTURE</p>
          <div className="flex flex-wrap items-center gap-3">
            <h2 id="programme-title" className="m-0 text-4xl leading-none font-bold tracking-[-0.03em]">
              Steel package
            </h2>
            <StatusPill tone="ok" pulse>
              on programme
            </StatusPill>
          </div>
        </div>
        <dl className="m-0 grid grid-cols-2 gap-8">
          <div>
            <dt className="text-sm text-muted-foreground">Weeks in</dt>
            <dd className="m-0 text-4xl font-bold tracking-[-0.03em]">
              <NumberTicker value={done} />
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Weeks left</dt>
            <dd className="m-0 text-4xl font-bold tracking-[-0.03em]">
              <NumberTicker value={left} />
            </dd>
          </div>
        </dl>
      </header>
      <SteppedStrip progress={done / weeks.length} steps={weeks.length} label="Steel package, weeks complete" />
      <Gantt caption="Steel package" tasks={tasks} weeks={weeks} today={today} />
    </section>
  )
}
