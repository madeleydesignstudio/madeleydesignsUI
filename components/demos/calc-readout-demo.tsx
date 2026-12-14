"use client"

import { useState } from "react"

import { CalcField, CalcReadout } from "@/registry/madeleydesigns/calc-readout/calc-readout"

export default function CalcReadoutDemo() {
  const [moment, setMoment] = useState(210)
  const [capacity, setCapacity] = useState(256)
  const ratio = capacity === 0 ? Number.POSITIVE_INFINITY : moment / capacity
  const finite = Number.isFinite(ratio)
  const check = !finite ? undefined : ratio <= 1 ? "pass" : "fail"

  return (
    <CalcReadout
      className="max-w-xl"
      label="Utilisation"
      value={finite ? ratio.toFixed(2) : "—"}
      check={check}
      checkLabel="Limit 1.00"
    >
      <CalcField label="Design moment" unit="kNm" value={moment} min={0} onChange={(event) => setMoment(Number(event.target.value))} />
      <CalcField label="Capacity" unit="kNm" value={capacity} min={0} onChange={(event) => setCapacity(Number(event.target.value))} />
    </CalcReadout>
  )
}
