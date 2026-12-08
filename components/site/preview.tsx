"use client"

import { useState } from "react"

import type { CodeSample } from "@/lib/docs"
import { cn } from "@/lib/utils"

import { CodeBlock } from "./code-block"

/**
 * Preview and Code tabs, Replay (remounts the demo) and a reduced-motion
 * switch that turns every transition and animation off inside the stage.
 */
export function Preview({
  source,
  file,
  bleed = false,
  children,
}: {
  source: string
  file: string
  /** Render edge to edge with no padding, for full blocks. */
  bleed?: boolean
  children: React.ReactNode
}) {
  const [tab, setTab] = useState<"preview" | "code">("preview")
  const [run, setRun] = useState(0)
  const [reduced, setReduced] = useState(false)
  const sample: CodeSample = { file, lang: "tsx", code: source.trim() }

  return (
    <div className="border border-border">
      <div className="flex flex-wrap items-center gap-x-5 border-b border-border pr-4 pl-4">
        <div role="tablist" aria-label="Preview or code" className="flex gap-5">
          {(["preview", "code"] as const).map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={tab === item}
              onClick={() => setTab(item)}
              className={cn(
                "-mb-px cursor-pointer border-b-2 px-1 pt-3 pb-2.5 text-[15px] capitalize",
                tab === item
                  ? "border-primary font-medium"
                  : "border-transparent text-muted-foreground hover:border-border hover:text-foreground"
              )}
            >
              {item}
            </button>
          ))}
        </div>
        {tab === "preview" && (
          <div className="ml-auto flex items-center gap-5 py-2">
            <button
              type="button"
              onClick={() => setRun((value) => value + 1)}
              className="cursor-pointer text-sm text-primary-text underline-offset-4 hover:underline"
            >
              Replay
            </button>
            <label className="flex cursor-pointer items-center gap-2.5 text-sm">
              <input
                type="checkbox"
                role="switch"
                checked={reduced}
                onChange={(event) => setReduced(event.target.checked)}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className={cn(
                  "relative h-4 w-[30px] rounded-full transition-colors duration-150 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring",
                  reduced ? "bg-primary" : "bg-foreground/70"
                )}
              >
                <span
                  className={cn(
                    "absolute top-0.5 size-3 rounded-full bg-background transition-[left] duration-150",
                    reduced ? "left-4" : "left-0.5"
                  )}
                />
              </span>
              Reduced motion
            </label>
          </div>
        )}
      </div>
      {tab === "preview" ? (
        <div
          key={run}
          data-reduced={reduced || undefined}
          className={cn(bleed ? "flex bg-background" : "flex min-h-[340px] items-center justify-center bg-card px-6 py-12 md:px-16", "data-reduced:[&_*]:animate-none! data-reduced:[&_*]:transition-none! data-reduced:[&_[data-slot=pixel-wipe]]:hidden")}
        >
          {children}
        </div>
      ) : (
        <CodeBlock sample={sample} className="rounded-none" />
      )}
    </div>
  )
}
