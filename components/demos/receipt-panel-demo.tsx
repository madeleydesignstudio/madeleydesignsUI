"use client"

import { useState } from "react"

import {
  ReceiptPanel,
  ReceiptRow,
  ReceiptRows,
  ReceiptTotal,
} from "@/registry/madeleydesigns/receipt-panel/receipt-panel"

const types = [
  { label: "Marketing site", estimate: "£8k–£15k" },
  { label: "Custom software", estimate: "£20k–£40k" },
  { label: "AEC tools", estimate: "£15k–£35k" },
]

export default function ReceiptPanelDemo() {
  const [type, setType] = useState<string | null>("Custom software")
  const estimate = types.find((item) => item.label === type)?.estimate

  return (
    <div className="grid w-full max-w-[760px] gap-6 md:grid-cols-[1fr_320px] md:items-start">
      <fieldset className="m-0 flex flex-col gap-4 border-0 p-0">
        <legend className="mb-4 text-3xl leading-tight font-bold tracking-[-0.03em]">
          What are we building?
        </legend>
        <div className="flex flex-wrap gap-2">
          {types.map((item) => {
            const selected = item.label === type
            return (
              <button
                key={item.label}
                type="button"
                aria-pressed={selected}
                onClick={() => setType(item.label)}
                className={
                  selected
                    ? "cursor-pointer rounded-full bg-primary px-3.5 py-1.5 text-sm text-primary-foreground"
                    : "cursor-pointer rounded-full border border-foreground/60 px-3.5 py-1.5 text-sm hover:border-foreground hover:bg-card"
                }
              >
                {item.label}
              </button>
            )
          })}
        </div>
      </fieldset>
      <ReceiptPanel title="Your project">
        <ReceiptRows>
          <ReceiptRow label="Name" value="Jane Smith" />
          <ReceiptRow label="Based in" value="United Kingdom" />
          <ReceiptRow
            label="Building"
            value={type ?? undefined}
            onEdit={() => setType(null)}
          />
        </ReceiptRows>
        <ReceiptTotal
          label="Rough estimate"
          value={estimate ?? "–"}
          note="Fixed price, agreed after Shape."
        />
      </ReceiptPanel>
    </div>
  )
}
