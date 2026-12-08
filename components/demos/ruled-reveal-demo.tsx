"use client"

import { RuledReveal, RuledRevealCell } from "@/registry/madeleydesigns/ruled-reveal/ruled-reveal"

const facts = [
  { label: "Reply", value: "Two working days" },
  { label: "Price", value: "Fixed, agreed first" },
  { label: "Code", value: "Yours from day one" },
]

export default function RuledRevealDemo() {
  return (
    <RuledReveal playOnMount className="w-full max-w-[760px]">
      {facts.map((fact, index) => (
        <RuledRevealCell key={fact.label} index={index}>
          <p className="m-0 text-sm text-muted-foreground">{fact.label}</p>
          <p className="m-0 mt-1 text-2xl leading-tight font-medium">
            {fact.value}
          </p>
        </RuledRevealCell>
      ))}
    </RuledReveal>
  )
}
