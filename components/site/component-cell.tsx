import Link from "next/link"

import type { CatalogueEntry } from "@/lib/site"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

import { MiniPreview } from "./mini-previews"
import { StatusPill } from "./status-pill"

/** A catalogue cell: live preview on sand, then name, status and path. */
export function ComponentCell({ entry, className }: { entry: CatalogueEntry; className?: string }) {
  return (
    <article className={cn("group relative flex flex-col border-border bg-card", className)}>
      <div className="relative z-10 flex h-[260px] items-center justify-center overflow-hidden px-8 md:h-[290px] md:px-10">
        <MiniPreview slug={entry.slug} />
      </div>
      <div className="flex flex-col gap-1.5 border-t border-border bg-background/45 px-6 pt-5 pb-6">
        <div className="flex items-center justify-between gap-4">
          <h3 className="m-0 text-xl leading-tight font-medium">
            <Link
              href={`/docs/${entry.slug}`}
              className="no-underline after:absolute after:inset-0 after:content-[''] group-hover:text-primary-text"
            >
              {entry.name}
            </Link>
          </h3>
          {entry.status && <StatusPill status={entry.status} />}
        </div>
        <p className="m-0 text-[15px] leading-normal">{entry.description}</p>
        <p className="m-0 font-mono text-xs text-muted-foreground">
          {site.registryNamespace}/{entry.slug}
        </p>
      </div>
    </article>
  )
}
