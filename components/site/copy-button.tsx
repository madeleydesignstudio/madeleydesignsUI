"use client"

import { useEffect, useState } from "react"

import { cn } from "@/lib/utils"

/** Copy, then "Copied" with a sage dot for two seconds. */
export function CopyButton({
  text,
  label = "Copy",
  className,
}: {
  text: string
  label?: string
  className?: string
}) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(text)
        setCopied(true)
      }}
      className={cn(
        "inline-flex cursor-pointer items-center gap-1.5 rounded-sm border px-2 py-0.5 font-mono text-xs transition-colors duration-150 [--ring:var(--code-foreground)]",
        copied
          ? "border-code-foreground/30 text-ok"
          : "border-code-foreground/30 text-code-foreground/85 hover:border-code-foreground/80",
        className
      )}
    >
      {copied && <span aria-hidden="true" className="size-1.5 rounded-full bg-ok" />}
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </button>
  )
}
