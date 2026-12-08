"use client"

import { useMemo, useState } from "react"

import { Combobox } from "@/components/ui/combobox"
import { Kanban } from "@/components/ui/kanban"
import { NumberTicker } from "@/components/ui/number-ticker"
import { StatusPill } from "@/components/ui/status-pill"

type Task = { id: string; column: string; title: string; ref: string; who: string; days: number }

const columns = [
  { id: "shape", title: "Shape" },
  { id: "build", title: "Build" },
  { id: "review", title: "Review" },
  { id: "done", title: "Done" },
]

const people = [
  { value: "DM", label: "Daniel Madeley", hint: "DM" },
  { value: "AK", label: "Ava Khan", hint: "AK" },
  { value: "JP", label: "Joe Price", hint: "JP" },
]

const start: Task[] = [
  { id: "t1", column: "shape", title: "Map the drawing approval flow", ref: "MDS-12", who: "DM", days: 2 },
  { id: "t2", column: "shape", title: "Price the site diary module", ref: "MDS-15", who: "AK", days: 1 },
  { id: "t3", column: "build", title: "Calc sheet export to PDF", ref: "MDS-09", who: "DM", days: 4 },
  { id: "t4", column: "build", title: "Revision history on drawings", ref: "MDS-11", who: "JP", days: 3 },
  { id: "t5", column: "build", title: "Offline mode for site visits", ref: "MDS-14", who: "AK", days: 6 },
  { id: "t6", column: "review", title: "Client sign-off screen", ref: "MDS-07", who: "AK", days: 2 },
  { id: "t7", column: "done", title: "Single sign-on with Microsoft", ref: "MDS-03", who: "JP", days: 3 },
  { id: "t8", column: "done", title: "Drawing register import", ref: "MDS-05", who: "DM", days: 2 },
]

/** A project's board: who is on it, what is left, and the cards. */
export function ProjectBoard() {
  const [tasks, setTasks] = useState(start)
  const [person, setPerson] = useState<string | null>(null)

  // Filtering shows a subset; moves still apply to the full list.
  const shown = useMemo(() => (person ? tasks.filter((task) => task.who === person) : tasks), [tasks, person])
  const update = (next: Task[]) => {
    const moved = new Map(next.map((task) => [task.id, task]))
    const order = [...next, ...tasks.filter((task) => !moved.has(task.id))]
    setTasks(order)
  }
  const open = tasks.filter((task) => task.column !== "done")
  const daysLeft = open.reduce((sum, task) => sum + task.days, 0)

  return (
    <section aria-labelledby="board-title" className="flex w-full flex-col gap-6 bg-background p-6 md:p-10">
      <header className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="flex flex-col gap-3">
          <p className="m-0 font-mono text-xs text-muted-foreground">RIVERSIDE LIBRARY / SOFTWARE</p>
          <div className="flex flex-wrap items-center gap-3">
            <h2 id="board-title" className="m-0 text-4xl leading-none font-bold tracking-[-0.03em]">
              Site records app
            </h2>
            <StatusPill tone="ok" pulse>
              in build
            </StatusPill>
          </div>
        </div>
        <Combobox
          label="Filter by person"
          placeholder="Everyone"
          options={people}
          value={person}
          onValueChange={setPerson}
          className="md:w-64"
        />
      </header>

      <dl className="m-0 grid grid-cols-3 border-y border-border">
        {[
          { label: "Open cards", value: open.length },
          { label: "Days of work left", value: daysLeft },
          { label: "Shipped", value: tasks.length - open.length },
        ].map((stat, index) => (
          <div key={stat.label} className={index > 0 ? "border-l border-border pl-5 md:pl-8" : "pr-5"}>
            <dt className="pt-4 text-xs text-muted-foreground md:text-sm">{stat.label}</dt>
            <dd className="m-0 pb-4 text-4xl font-bold tracking-[-0.03em] md:text-5xl">
              <NumberTicker value={stat.value} duration={0.8} />
            </dd>
          </div>
        ))}
      </dl>

      <Kanban
        label="Site records app board"
        columns={columns}
        items={shown}
        onItemsChange={update}
        renderCard={(task) => (
          <span className="flex items-center justify-between font-mono text-[11px] text-muted-foreground">
            <span>
              {task.ref} · {task.days}d
            </span>
            <span className="grid size-5 place-items-center rounded-full bg-foreground text-[9px] text-background">{task.who}</span>
          </span>
        )}
      />
    </section>
  )
}
