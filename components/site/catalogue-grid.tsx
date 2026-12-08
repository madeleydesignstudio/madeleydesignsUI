"use client"

import { useState } from "react"

import type { CatalogueEntry, Category } from "@/lib/site"
import { cn } from "@/lib/utils"

import { ComponentCell } from "./component-cell"

/** Filter chips over the grid of live components. */
export function CatalogueGrid({ entries, categories }: { entries: CatalogueEntry[]; categories: Category[] }) {
  const [filter, setFilter] = useState<Category | "All">("All")
  const shown = filter === "All" ? entries : entries.filter((entry) => entry.category === filter)
  const options: (Category | "All")[] = ["All", ...categories]

  return (
    <div className="flex flex-col gap-8">
      <div role="group" aria-label="Filter by job" className="flex gap-2 overflow-x-auto border-t border-border pt-7 scrollbar-none">
        {options.map((option) => {
          const count = option === "All" ? entries.length : entries.filter((entry) => entry.category === option).length
          const selected = option === filter
          return (
            <button
              key={option}
              type="button"
              aria-pressed={selected}
              onClick={() => setFilter(option)}
              className={cn(
                "flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 text-sm transition-colors duration-150",
                selected ? "bg-primary text-primary-foreground" : "border border-foreground/60 hover:border-foreground hover:bg-card"
              )}
            >
              {option}
              <span className={cn("font-mono text-xs", selected ? "opacity-80" : "text-muted-foreground")}>{count}</span>
            </button>
          )
        })}
      </div>
      <div className="grid border-t border-l border-border md:grid-cols-2 xl:grid-cols-3" aria-live="polite">
        {shown.map((entry) => (
          <ComponentCell key={entry.slug} entry={entry} className="border-r border-b" />
        ))}
      </div>
    </div>
  )
}
