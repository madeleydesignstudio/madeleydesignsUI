import type { Status } from "@/lib/site"
import { cn } from "@/lib/utils"

const DOT: Record<Status, string> = {
  released: "bg-ok",
  new: "bg-[#e45151]",
  beta: "bg-rule",
}

export function StatusPill({ status, className }: { status: Status; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-[#2a2523] px-2.5 py-0.5 font-mono text-xs leading-5 text-[#f8eacd] dark:bg-[#1d1917] dark:ring-1 dark:ring-[#f8eacd]/20",
        className
      )}
    >
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", DOT[status])} />
      {status}
    </span>
  )
}
