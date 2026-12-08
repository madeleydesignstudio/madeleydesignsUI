"use client"

import { DataTable, dataTableColumns } from "@/registry/madeleydesigns/data-table/data-table"

type Drawing = { number: string; title: string; discipline: string; revision: string; issued: string }

const col = dataTableColumns<Drawing>()
const date = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" })

const columns = col.columns([
  col.accessor("number", { header: "Drawing", meta: { mono: true } }),
  col.accessor("title", { header: "Title" }),
  col.accessor("discipline", { header: "Discipline" }),
  col.accessor("revision", { header: "Rev", meta: { mono: true } }),
  col.accessor("issued", {
    header: "Issued",
    cell: (info) => date.format(new Date(info.getValue())),
    meta: { align: "right" },
  }),
])

const data: Drawing[] = [
  { number: "S-101", title: "Ground floor slab", discipline: "Structural", revision: "C02", issued: "2026-11-24" },
  { number: "S-102", title: "First floor framing", discipline: "Structural", revision: "P04", issued: "2026-11-30" },
  { number: "S-201", title: "Roof steelwork", discipline: "Structural", revision: "C01", issued: "2026-10-12" },
  { number: "S-301", title: "Foundation details", discipline: "Structural", revision: "C03", issued: "2026-09-02" },
  { number: "A-100", title: "Site plan", discipline: "Architectural", revision: "P07", issued: "2026-11-18" },
  { number: "A-201", title: "North elevation", discipline: "Architectural", revision: "P03", issued: "2026-10-28" },
  { number: "A-202", title: "South elevation", discipline: "Architectural", revision: "P03", issued: "2026-10-28" },
  { number: "M-101", title: "Ventilation layout", discipline: "Mechanical", revision: "P02", issued: "2026-11-05" },
  { number: "E-101", title: "Small power, ground", discipline: "Electrical", revision: "P01", issued: "2026-12-01" },
  { number: "C-101", title: "Drainage strategy", discipline: "Civil", revision: "C01", issued: "2026-08-19" },
]

export default function DataTableDemo() {
  return (
    <DataTable
      caption="Riverside Library drawing schedule"
      columns={columns}
      data={data}
      pageSize={6}
      searchPlaceholder="Search drawings"
      className="w-full max-w-[820px]"
    />
  )
}
