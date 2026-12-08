"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type HighlightedFile = { name: string; code: string; html: string }

// Token colours. Override any of these on a parent to retheme the code.
const tokens = {
  "--shiki-foreground": "var(--code-foreground)",
  "--shiki-background": "transparent",
  "--shiki-token-keyword": "#ecaf91",
  "--shiki-token-string": "#c3d3b0",
  "--shiki-token-string-expression": "#c3d3b0",
  "--shiki-token-comment": "color-mix(in oklab, var(--code-foreground) 45%, transparent)",
  "--shiki-token-function": "#fde9c1",
  "--shiki-token-constant": "#ee7c6c",
  "--shiki-token-parameter": "#e2be9c",
  "--shiki-token-punctuation": "color-mix(in oklab, var(--code-foreground) 62%, transparent)",
  "--shiki-token-link": "#ecaf91",
} as React.CSSProperties

function CodePanelView({
  files,
  lineNumbers,
  className,
}: {
  files: HighlightedFile[]
  lineNumbers: boolean
  className?: string
}) {
  const [active, setActive] = React.useState(0)
  const [copied, setCopied] = React.useState(false)
  const id = React.useId()
  const file = files[active] ?? files[0]

  React.useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  return (
    <div
      data-slot="code-panel"
      style={tokens}
      className={cn("overflow-hidden rounded-md bg-code font-mono text-[13px] text-code-foreground", className)}
    >
      <div className="flex items-center border-b border-code-foreground/12 pr-2">
        <div role="tablist" aria-label="Files" className="flex min-w-0 flex-1 overflow-x-auto [scrollbar-width:none]">
          {files.map((item, index) => (
            <button
              key={item.name}
              type="button"
              role="tab"
              id={`${id}-tab-${index}`}
              aria-selected={index === active}
              aria-controls={`${id}-panel`}
              onClick={() => setActive(index)}
              className={cn(
                "shrink-0 cursor-pointer border-r border-code-foreground/12 px-4 py-2.5 text-xs transition-colors duration-150",
                index === active ? "bg-code-foreground/[0.06] text-[#ecaf91]" : "text-code-foreground/55 hover:text-code-foreground"
              )}
            >
              {item.name}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={async () => {
            await navigator.clipboard.writeText(file.code)
            setCopied(true)
          }}
          className="ml-2 flex shrink-0 cursor-pointer items-center gap-1.5 rounded-sm border border-code-foreground/20 px-2 py-0.5 text-[11px] hover:border-code-foreground/50"
        >
          {copied && <span aria-hidden="true" className="size-1.5 rounded-full bg-ok" />}
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${active}`}
        tabIndex={0}
        className={cn(
          "overflow-x-auto py-4 leading-[1.7] focus-visible:-outline-offset-2",
          "[&_pre]:m-0 [&_pre]:bg-transparent! [&_code]:grid [&_code]:min-w-max",
          "[&_.line]:px-4 [&_.line.marked]:bg-[#ecaf91]/10 [&_.line.marked]:shadow-[inset_2px_0_0_var(--primary)]",
          lineNumbers &&
            "[&_code]:[counter-reset:line] [&_.line]:before:mr-5 [&_.line]:before:inline-block [&_.line]:before:w-5 [&_.line]:before:text-right [&_.line]:before:text-code-foreground/30 [&_.line]:before:[content:counter(line)] [&_.line]:before:[counter-increment:line]"
        )}
        // Shiki escapes the source; this HTML is only spans and colours.
        dangerouslySetInnerHTML={{ __html: file.html }}
      />
    </div>
  )
}

export { CodePanelView }
export type { HighlightedFile }
