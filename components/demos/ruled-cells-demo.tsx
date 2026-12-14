"use client"

import { RuledCell, RuledCells } from "@/registry/madeleydesigns/ruled-cells/ruled-cells"

const cells = [
  ["Shape", "A fixed-price sprint to find the risky part."],
  ["Build", "Working software, paid as it lands."],
  ["Support", "Hosting, fixes and small changes."],
]

export default function RuledCellsDemo() {
  return (
    <RuledCells columns={3} className="w-full">
      {cells.map(([title, text]) => (
        <RuledCell key={title} className="flex flex-col gap-2 bg-card">
          <span className="text-lg font-medium">{title}</span>
          <span className="text-sm text-muted-foreground">{text}</span>
        </RuledCell>
      ))}
    </RuledCells>
  )
}
