"use client"

import { useState } from "react"

import { SteppedStrip } from "@/registry/madeleydesigns/stepped-strip/stepped-strip"

export default function SteppedStripDemo() {
  const [progress, setProgress] = useState(0.45)
  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-8">
      <SteppedStrip progress={progress} steps={28} label="Programme" />
      <label className="flex w-full max-w-xs items-center gap-3 text-sm">
        <span className="shrink-0 text-muted-foreground">Scroll</span>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(progress * 100)}
          onChange={(event) => setProgress(Number(event.target.value) / 100)}
          className="w-full accent-primary"
        />
      </label>
    </div>
  )
}
