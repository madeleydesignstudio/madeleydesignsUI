import * as React from "react"

import { cn } from "@/lib/utils"

const tones = {
  ok: "bg-ok",
  new: "bg-[#e45151]",
  waiting: "bg-rule",
  blocked: "bg-primary",
  off: "bg-strong-foreground/40",
} as const

type StatusPillProps = React.ComponentProps<"span"> & {
  /** The dot's colour. The label always says the state in words. */
  tone?: keyof typeof tones
  /** A slow pulse on the dot, for something live. Off with reduced motion. */
  pulse?: boolean
}

/** A forge-black pill with a coloured dot: released, new, beta, live. */
function StatusPill({ tone = "ok", pulse = false, className, children, ...props }: StatusPillProps) {
  return (
    <span
      data-slot="status-pill"
      data-tone={tone}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-strong px-2.5 py-1 font-mono text-[11px] leading-none whitespace-nowrap text-strong-foreground",
        className
      )}
      {...props}
    >
      <span aria-hidden="true" className="relative flex size-1.5">
        {pulse && (
          <span
            className={cn(
              "absolute inset-0 rounded-full opacity-70 motion-safe:animate-ping",
              tones[tone]
            )}
          />
        )}
        <span className={cn("relative size-1.5 rounded-full", tones[tone])} />
      </span>
      {children}
    </span>
  )
}

export { StatusPill }
export type { StatusPillProps }
