"use client"

import { Dimension, MeasureRuler } from "@/registry/madeleydesigns/measure-ruler/measure-ruler"

export default function MeasureRulerDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-8">
      <div className="flex flex-col gap-3">
        <div className="h-16 border border-border bg-card" aria-hidden="true" />
        <Dimension label="8.40 m" />
      </div>
      <MeasureRuler length={10} unit="m" segments={5} />
    </div>
  )
}
