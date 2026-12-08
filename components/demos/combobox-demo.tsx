"use client"

import { useState } from "react"

import { Combobox } from "@/registry/madeleydesigns/combobox/combobox"

const sections = [
  { value: "ub-203", label: "UB 203 × 133 × 25", hint: "S355" },
  { value: "ub-254", label: "UB 254 × 146 × 31", hint: "S355" },
  { value: "ub-305", label: "UB 305 × 165 × 40", hint: "S355" },
  { value: "ub-356", label: "UB 356 × 171 × 45", hint: "S355" },
  { value: "uc-152", label: "UC 152 × 152 × 23", hint: "S275" },
  { value: "uc-203", label: "UC 203 × 203 × 46", hint: "S275" },
  { value: "shs-100", label: "SHS 100 × 100 × 5", hint: "S355H" },
]

export default function ComboboxDemo() {
  const [value, setValue] = useState<string | null>("ub-305")
  const picked = sections.find((section) => section.value === value)
  return (
    <div className="flex w-full max-w-[360px] flex-col gap-4">
      <Combobox label="Beam section" options={sections} value={value} onValueChange={setValue} placeholder="Type a size, e.g. 254" />
      <p className="m-0 font-mono text-xs text-muted-foreground">{picked ? `Selected: ${picked.label}` : "Nothing selected"}</p>
    </div>
  )
}
