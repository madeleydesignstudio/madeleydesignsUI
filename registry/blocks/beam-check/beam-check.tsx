"use client"

import { useState } from "react"

import { CalcField, CalcReadout } from "@/components/ui/calc-readout"
import { Dimension, MeasureRuler } from "@/components/ui/measure-ruler"
import { StatusPill } from "@/components/ui/status-pill"

/** A simply supported beam under a uniform load, checked against its capacity. */
export function BeamCheck() {
  const [span, setSpan] = useState(8.4)
  const [load, setLoad] = useState(12)
  const [capacity, setCapacity] = useState(120)
  const moment = (load * span * span) / 8
  const ratio = capacity === 0 ? Number.POSITIVE_INFINITY : moment / capacity
  const finite = Number.isFinite(ratio)
  const pass = finite && ratio <= 1

  return (
    <section aria-labelledby="beam-title" className="flex w-full flex-col gap-8 bg-background p-6 md:p-12">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-3">
          <p className="m-0 font-mono text-xs text-muted-foreground">BEAM B1 / SIMPLY SUPPORTED</p>
          <h2 id="beam-title" className="m-0 text-4xl leading-none font-bold tracking-[-0.03em]">
            Uniform load
          </h2>
        </div>
        <StatusPill tone={pass ? "ok" : "blocked"} pulse={pass}>
          {pass ? "within capacity" : "over capacity"}
        </StatusPill>
      </header>

      <div className="flex max-w-xl flex-col gap-4">
        <div aria-hidden="true" className="h-8 bg-foreground/80" />
        <Dimension label={`${span.toFixed(2)} m`} />
        <MeasureRuler length={10} unit="m" segments={5} />
      </div>

      <CalcReadout
        className="max-w-3xl"
        label="Utilisation"
        value={finite ? ratio.toFixed(2) : "—"}
        check={finite ? (pass ? "pass" : "fail") : undefined}
        checkLabel={finite ? `Moment ${moment.toFixed(1)} kNm` : undefined}
      >
        <CalcField
          label="Span"
          unit="m"
          value={span}
          min={0}
          step={0.1}
          onChange={(event) => setSpan(Number(event.target.value))}
        />
        <CalcField
          label="Uniform load"
          unit="kN/m"
          value={load}
          min={0}
          step={0.5}
          onChange={(event) => setLoad(Number(event.target.value))}
        />
        <CalcField
          label="Moment capacity"
          unit="kNm"
          value={capacity}
          min={0}
          step={1}
          onChange={(event) => setCapacity(Number(event.target.value))}
        />
      </CalcReadout>
    </section>
  )
}
