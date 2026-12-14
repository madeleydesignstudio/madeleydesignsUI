"use client"

import { useState } from "react"

import { Combobox } from "@/registry/madeleydesigns/combobox/combobox"
import { DataTable, dataTableColumns } from "@/registry/madeleydesigns/data-table/data-table"
import { Marquee } from "@/registry/madeleydesigns/marquee/marquee"
import { NumberTicker } from "@/registry/madeleydesigns/number-ticker/number-ticker"
import { SplitStatement } from "@/registry/madeleydesigns/split-statement/split-statement"
import { StatusPill } from "@/registry/madeleydesigns/status-pill/status-pill"
import { CurrencySwitch } from "@/registry/madeleydesigns/currency-switch/currency-switch"
import { DrawingRegister } from "@/registry/madeleydesigns/drawing-register/drawing-register"
import { Pipeline, PipelineStep } from "@/registry/madeleydesigns/pipeline/pipeline"
import { PixelWipe } from "@/registry/madeleydesigns/pixel-wipe/pixel-wipe"
import { ReceiptPanel, ReceiptRow, ReceiptRows, ReceiptTotal } from "@/registry/madeleydesigns/receipt-panel/receipt-panel"
import { RuledReveal, RuledRevealCell } from "@/registry/madeleydesigns/ruled-reveal/ruled-reveal"
import { RivetGrid } from "@/registry/madeleydesigns/rivet-grid/rivet-grid"
import { SteppedStrip } from "@/registry/madeleydesigns/stepped-strip/stepped-strip"
import { RuledCell, RuledCells } from "@/registry/madeleydesigns/ruled-cells/ruled-cells"
import { DialogSheet, DialogStack } from "@/registry/madeleydesigns/dialog-stack/dialog-stack"
import { ConversationalForm } from "@/registry/madeleydesigns/conversational-form/conversational-form"
import { Dropzone } from "@/registry/madeleydesigns/dropzone/dropzone"
import { Gantt } from "@/registry/madeleydesigns/gantt/gantt"
import { ContributionGraph } from "@/registry/madeleydesigns/contribution-graph/contribution-graph"
import { FileTree } from "@/registry/madeleydesigns/file-tree/file-tree"
import { CalcField, CalcReadout } from "@/registry/madeleydesigns/calc-readout/calc-readout"
import { Dimension, MeasureRuler } from "@/registry/madeleydesigns/measure-ruler/measure-ruler"

// The stepped edge of a wipe mid-sweep: red behind, coral and peach leading.
const STAIR = [
  "RRRRRRRCP",
  "RRRRRRRC.",
  "RRRRRRC..",
  "RRRRRC...",
  "RRRRC....",
  "RRRCP....",
  "RRCP.....",
  "RCP......",
]

function PixelWipePreview() {
  const [trigger, setTrigger] = useState(0)
  return (
    <button
      type="button"
      aria-label="Play the pixel wipe"
      onClick={(event) => {
        event.preventDefault()
        setTrigger((value) => value + 1)
      }}
      className="relative grid cursor-pointer grid-cols-9 gap-0"
    >
      {STAIR.join("").split("").map((cell, index) => (
        <span
          key={index}
          className="size-5 md:size-6"
          style={{
            background:
              cell === "R"
                ? "var(--primary)"
                : cell === "C"
                  ? "color-mix(in oklab, var(--primary) 62%, var(--background))"
                  : cell === "P"
                    ? "color-mix(in oklab, var(--primary) 30%, var(--background))"
                    : "transparent",
          }}
        />
      ))}
      <PixelWipe trigger={trigger} columns={9} rows={8} />
    </button>
  )
}

export function MiniPreview({ slug }: { slug: string }) {
  switch (slug) {
    case "pixel-wipe":
      return <PixelWipePreview />
    case "ruled-reveal":
      return (
        <RuledReveal className="w-full md:grid-cols-3">
          {["Reply", "Price", "Code"].map((label, index) => (
            <RuledRevealCell key={label} index={index} className="px-4 py-5 md:px-4">
              <span className="block text-xs text-muted-foreground">{label}</span>
              <span className="mt-1 block h-2 w-4/5 bg-foreground/70" />
              <span className="mt-1.5 block h-1.5 w-3/5 bg-foreground/25" />
            </RuledRevealCell>
          ))}
        </RuledReveal>
      )
    case "pipeline":
      return (
        <Pipeline current="build" className="w-full [&_h3]:text-xl">
          <PipelineStep id="shape" title="Shape" duration="2 wk" />
          <PipelineStep id="build" title="Build" duration="3–16 wk" />
          <PipelineStep id="support" title="Support" />
        </Pipeline>
      )
    case "receipt-panel":
      return (
        <ReceiptPanel className="w-full max-w-[300px] border border-border bg-background p-5 md:p-5">
          <ReceiptRows>
            <ReceiptRow label="Building" value="Custom software" />
            <ReceiptRow label="Based in" value="United Kingdom" />
          </ReceiptRows>
          <ReceiptTotal label="Rough estimate" value="£20k–£40k" className="mt-4 [&>span:nth-child(2)]:text-3xl" />
        </ReceiptPanel>
      )
    case "currency-switch":
      return <CurrencyMini />
    case "drawing-register":
      return (
        <div className="w-full [&_table]:min-w-0 [&_td:nth-child(2)]:hidden [&_th:nth-child(2)]:hidden">
          <DrawingRegister
            drawings={[
              { number: "S-101", title: "Ground floor slab", revision: "C02", status: "issued" },
              { number: "S-102", title: "First floor framing", revision: "P04", status: "for-comment" },
              { number: "S-201", title: "Roof steelwork", revision: "C01", status: "issued" },
            ]}
          />
        </div>
      )
    case "split-statement":
      return (
        <SplitStatement
          as="p"
          lines={["We build the", "software behind", "the work."]}
          className="w-full text-3xl leading-[1] font-bold tracking-[-0.03em]"
        />
      )
    case "number-ticker":
      return (
        <span className="text-7xl font-bold tracking-[-0.04em]">
          <NumberTicker value={48} />
        </span>
      )
    case "marquee":
      return (
        <Marquee label="Sectors" duration={18} className="w-[calc(100%+4rem)] max-w-none">
          {["Engineers", "Architects", "Fabricators", "Surveyors"].map((name) => (
            <span key={name} className="text-xl font-bold whitespace-nowrap">
              {name}
            </span>
          ))}
        </Marquee>
      )
    case "status-pill":
      return (
        <div className="flex flex-col items-start gap-2.5">
          <StatusPill tone="ok" pulse>live</StatusPill>
          <StatusPill tone="waiting">waiting on client</StatusPill>
          <StatusPill tone="blocked">blocked</StatusPill>
        </div>
      )
    case "combobox":
      return (
        <Combobox
          label="Beam section"
          className="max-w-[260px]"
          defaultValue="ub-305"
          options={[
            { value: "ub-254", label: "UB 254 × 146 × 31", hint: "S355" },
            { value: "ub-305", label: "UB 305 × 165 × 40", hint: "S355" },
            { value: "uc-203", label: "UC 203 × 203 × 46", hint: "S275" },
          ]}
        />
      )
    case "kanban":
      return <KanbanSketch />
    case "data-table":
      return <TableMini />
    case "code-panel":
      return <CodeSketch />
    case "rivet-grid":
      return <RivetGrid columns={5} rows={3} label="Rivet grid" className="h-40 w-full" />
    case "stepped-strip":
      return <SteppedStrip progress={0.62} steps={18} label="Programme" className="w-full justify-center" />
    case "ruled-cells":
      return (
        <RuledCells columns={3} className="w-full">
          {["Shape", "Build", "Support"].map((title) => (
            <RuledCell key={title} className="px-3 py-4">
              <span className="text-sm font-medium">{title}</span>
            </RuledCell>
          ))}
        </RuledCells>
      )
    case "dialog-stack":
      return (
        <DialogStack index={1} label="Enquiry" className="w-full">
          <DialogSheet title="Scope" className="p-4">
            <p className="m-0 text-sm text-muted-foreground">A fixed-price sprint.</p>
          </DialogSheet>
          <DialogSheet title="Fee" className="p-4">
            <p className="m-0 text-sm text-muted-foreground">£6,000 to start.</p>
          </DialogSheet>
        </DialogStack>
      )
    case "conversational-form":
      return (
        <ConversationalForm
          className="w-full [&_legend]:text-xl"
          questions={[{ name: "building", label: "What are you building?", options: [
            { value: "software", label: "Custom software" },
            { value: "site", label: "A website" },
          ] }]}
        />
      )
    case "dropzone":
      return (
        <Dropzone
          className="w-full"
          label="Drop drawings"
          hint="PDF or DWG"
          files={[{ id: "s-101", name: "S-101.pdf", size: 240_000, progress: 0.7 }]}
        />
      )
    case "gantt":
      return (
        <Gantt
          caption="Steel package"
          today={2}
          weeks={["W1", "W2", "W3", "W4", "W5", "W6"]}
          tasks={[
            { id: "survey", name: "Survey", start: 0, weeks: 2 },
            { id: "design", name: "Design", start: 1, weeks: 3 },
            { id: "steel", name: "Steel", start: 3, weeks: 3 },
          ]}
          className="[&_table]:min-w-0"
        />
      )
    case "contribution-graph":
      return <ContributionMini />
    case "file-tree":
      return (
        <FileTree
          className="w-full"
          label="Project files"
          defaultValue="drawings/S-101.pdf"
          nodes={[
            { name: "drawings", children: [{ name: "S-101.pdf" }, { name: "S-102.pdf" }] },
            { name: "brief.md" },
          ]}
        />
      )
    case "calc-readout":
      return (
        <CalcReadout label="Utilisation" value="0.82" check="pass" checkLabel="Limit 1.00" className="w-full">
          <CalcField label="Moment" unit="kNm" defaultValue="210" readOnly />
          <CalcField label="Capacity" unit="kNm" defaultValue="256" readOnly />
        </CalcReadout>
      )
    case "measure-ruler":
      return (
        <div className="flex w-full flex-col gap-6">
          <Dimension label="8.40 m" />
          <MeasureRuler length={10} unit="m" segments={4} />
        </div>
      )
    default:
      return null
  }
}

function CurrencyMini() {
  const [currency, setCurrency] = useState("gbp")
  const prices: Record<string, string> = { gbp: "£6,000", usd: "$7,500", eur: "€7,000" }
  return (
    <div className="flex flex-col items-center gap-5">
      <CurrencySwitch value={currency} onValueChange={setCurrency} />
      <span className="text-4xl font-bold tracking-[-0.03em]">from {prices[currency]}</span>
    </div>
  )
}

function KanbanSketch() {
  const lanes = [
    { title: "Shape", cards: 2 },
    { title: "Build", cards: 3 },
    { title: "Done", cards: 1 },
  ]
  return (
    <div aria-hidden="true" className="grid w-full grid-cols-3 gap-px border border-border bg-border">
      {lanes.map((lane, index) => (
        <div key={lane.title} className="flex min-h-[150px] flex-col gap-1.5 bg-card p-2">
          <span className="mb-1 text-[11px] font-medium">{lane.title}</span>
          {Array.from({ length: lane.cards }, (_, card) => (
            <span
              key={card}
              className={
                index === 1 && card === 0
                  ? "h-7 -rotate-2 rounded-sm border border-foreground/60 bg-background shadow-md"
                  : "h-7 rounded-sm border border-border bg-background"
              }
            />
          ))}
        </div>
      ))}
    </div>
  )
}

type MiniRow = { number: string; rev: string }
const miniCol = dataTableColumns<MiniRow>()
const miniColumns = miniCol.columns([
  miniCol.accessor("number", { header: "Drawing", meta: { mono: true } }),
  miniCol.accessor("rev", { header: "Rev", meta: { mono: true, align: "right" } }),
])
const miniData: MiniRow[] = [
  { number: "S-101", rev: "C02" },
  { number: "S-102", rev: "P04" },
  { number: "A-201", rev: "P03" },
]

function TableMini() {
  return (
    <DataTable
      caption="Drawings"
      columns={miniColumns}
      data={miniData}
      searchable={false}
      className="[&_table]:min-w-0 [&_td]:py-2 [&_td]:text-sm"
    />
  )
}

function ContributionMini() {
  const days = Array.from({ length: 7 * 14 }, (_, index) => {
    const date = new Date(Date.UTC(2026, 0, 5 + index))
    const month = String(date.getUTCMonth() + 1).padStart(2, "0")
    const day = String(date.getUTCDate()).padStart(2, "0")
    return { date: `${date.getUTCFullYear()}-${month}-${day}`, count: index % 6 === 0 ? 0 : index % 5 }
  })
  return <ContributionGraph label="Drawings issued" days={days} className="w-full" />
}

function CodeSketch() {
  const lines = [
    ["#ecaf91 w-10", "#fde9c1 w-24", "#f8eacd99 w-6"],
    ["#f8eacd66 w-36"],
    ["#ecaf91 w-12", "#fde9c1 w-16", "#c3d3b0 w-20"],
    ["#ecaf91 w-8", "#ee7c6c w-10", "#f8eacd99 w-14"],
    ["#f8eacd99 w-4"],
  ]
  return (
    <div aria-hidden="true" className="w-full overflow-hidden rounded-md bg-code">
      <div className="flex border-b border-code-foreground/12">
        <span className="border-r border-code-foreground/12 px-3 py-2 font-mono text-[10px] text-[#ecaf91]">beam.ts</span>
        <span className="px-3 py-2 font-mono text-[10px] text-code-foreground/50">config.json</span>
      </div>
      <div className="flex flex-col gap-2 p-4">
        {lines.map((line, index) => (
          <span key={index} className={index === 2 ? "-mx-4 flex gap-1.5 bg-[#ecaf91]/10 px-4 py-0.5 shadow-[inset_2px_0_0_var(--primary)]" : "flex gap-1.5"}>
            {line.map((token) => {
              const [colour, width] = token.split(" ")
              return <span key={token} className={`h-1.5 rounded-full ${width}`} style={{ background: colour }} />
            })}
          </span>
        ))}
      </div>
    </div>
  )
}
