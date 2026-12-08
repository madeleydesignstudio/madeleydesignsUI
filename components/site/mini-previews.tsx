"use client"

import { useState } from "react"

import { CurrencySwitch } from "@/registry/madeleydesigns/currency-switch/currency-switch"
import { DrawingRegister } from "@/registry/madeleydesigns/drawing-register/drawing-register"
import { Pipeline, PipelineStep } from "@/registry/madeleydesigns/pipeline/pipeline"
import { PixelWipe } from "@/registry/madeleydesigns/pixel-wipe/pixel-wipe"
import { ReceiptPanel, ReceiptRow, ReceiptRows, ReceiptTotal } from "@/registry/madeleydesigns/receipt-panel/receipt-panel"
import { RuledReveal, RuledRevealCell } from "@/registry/madeleydesigns/ruled-reveal/ruled-reveal"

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
