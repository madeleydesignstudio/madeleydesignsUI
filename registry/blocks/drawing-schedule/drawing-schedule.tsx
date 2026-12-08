"use client"

import { useMemo, useState } from "react"

import { Combobox } from "@/components/ui/combobox"
import { DataTable, dataTableColumns } from "@/components/ui/data-table"
import { StatusPill } from "@/components/ui/status-pill"

type Status = "issued" | "for-comment" | "overdue" | "superseded"
type Drawing = { number: string; title: string; discipline: string; revision: string; status: Status; due: string }

const tone = { issued: "ok", "for-comment": "waiting", overdue: "blocked", superseded: "off" } as const
const words = { issued: "issued", "for-comment": "for comment", overdue: "overdue", superseded: "superseded" }
const date = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" })

const col = dataTableColumns<Drawing>()
const columns = col.columns([
  col.accessor("number", { header: "Drawing", meta: { mono: true } }),
  col.accessor("title", { header: "Title" }),
  col.accessor("discipline", { header: "Discipline" }),
  col.accessor("revision", { header: "Rev", meta: { mono: true } }),
  col.accessor("status", {
    header: "Status",
    cell: (info) => <StatusPill tone={tone[info.getValue()]}>{words[info.getValue()]}</StatusPill>,
  }),
  col.accessor("due", { header: "Due", cell: (info) => date.format(new Date(info.getValue())), meta: { align: "right" } }),
])

const drawings: Drawing[] = [
  { number: "S-101", title: "Ground floor slab", discipline: "Structural", revision: "C02", status: "issued", due: "2026-11-24" },
  { number: "S-102", title: "First floor framing", discipline: "Structural", revision: "P04", status: "for-comment", due: "2026-12-10" },
  { number: "S-201", title: "Roof steelwork", discipline: "Structural", revision: "C01", status: "overdue", due: "2026-12-01" },
  { number: "S-301", title: "Foundation details", discipline: "Structural", revision: "C03", status: "issued", due: "2026-09-02" },
  { number: "A-100", title: "Site plan", discipline: "Architectural", revision: "P07", status: "for-comment", due: "2026-12-12" },
  { number: "A-201", title: "North elevation", discipline: "Architectural", revision: "P03", status: "issued", due: "2026-10-28" },
  { number: "A-202", title: "South elevation", discipline: "Architectural", revision: "P02", status: "superseded", due: "2026-10-02" },
  { number: "M-101", title: "Ventilation layout", discipline: "Mechanical", revision: "P02", status: "for-comment", due: "2026-12-15" },
  { number: "E-101", title: "Small power, ground", discipline: "Electrical", revision: "P01", status: "overdue", due: "2026-11-30" },
  { number: "C-101", title: "Drainage strategy", discipline: "Civil", revision: "C01", status: "issued", due: "2026-08-19" },
]

const disciplines = [...new Set(drawings.map((drawing) => drawing.discipline))].map((name) => ({
  value: name,
  label: name,
  hint: String(drawings.filter((drawing) => drawing.discipline === name).length),
}))

/** A project's drawing schedule: what is out, what is late, what is waiting. */
export function DrawingSchedule() {
  const [discipline, setDiscipline] = useState<string | null>(null)
  const rows = useMemo(
    () => (discipline ? drawings.filter((drawing) => drawing.discipline === discipline) : drawings),
    [discipline]
  )
  const count = (status: Status) => rows.filter((drawing) => drawing.status === status).length

  return (
    <section aria-labelledby="schedule-title" className="flex w-full flex-col gap-8 bg-background p-6 md:p-10">
      <header className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div className="flex flex-col gap-3">
          <p className="m-0 font-mono text-xs text-muted-foreground">RIVERSIDE LIBRARY / DRAWINGS</p>
          <h2 id="schedule-title" className="m-0 text-4xl leading-none font-bold tracking-[-0.03em]">
            Drawing schedule
          </h2>
        </div>
        <Combobox
          label="Discipline"
          placeholder="All disciplines"
          options={disciplines}
          value={discipline}
          onValueChange={setDiscipline}
          className="md:w-64"
        />
      </header>
      <ul className="m-0 grid list-none grid-cols-2 border-y border-border p-0 md:grid-cols-4">
        {(["issued", "for-comment", "overdue", "superseded"] as const).map((status, index) => (
          <li
            key={status}
            className={`flex items-center justify-between gap-3 py-4 md:px-6 ${index > 0 ? "md:border-l md:border-border" : "md:pl-0"} ${index % 2 ? "max-md:border-l max-md:border-border max-md:pl-4" : "max-md:pr-4"}`}
          >
            <StatusPill tone={tone[status]}>{words[status]}</StatusPill>
            <span className="text-3xl font-bold tracking-[-0.03em] tabular-nums">{count(status)}</span>
          </li>
        ))}
      </ul>
      <DataTable caption="Drawing schedule" columns={columns} data={rows} pageSize={6} searchPlaceholder="Search drawings" />
    </section>
  )
}
