import type { CodeSample } from "@/lib/docs"
import { cn } from "@/lib/utils"

import { CopyButton } from "./copy-button"

/** What the Copy button copies: terminal prompts are dropped. */
export const copyText = (code: string) => code.replace(/^\$ /gm, "")

function Line({ line }: { line: string }) {
  if (line.startsWith("$ ")) {
    return (
      <>
        <span className="text-[#ecaf91] select-none">$ </span>
        {line.slice(2)}
      </>
    )
  }
  return <>{line || " "}</>
}

export function CodeBlock({
  sample,
  tabs,
  className,
}: {
  sample: CodeSample
  /** Extra, inactive file names shown after the active one. */
  tabs?: string[]
  className?: string
}) {
  return (
    <div className={cn("overflow-hidden rounded-md bg-code text-code-foreground", className)}>
      <div className="flex items-center gap-4 border-b border-code-foreground/12 py-2 pr-3 pl-4">
        <span className="font-mono text-xs text-[#ecaf91]">{sample.file ?? sample.lang}</span>
        {tabs?.map((tab) => (
          <span key={tab} className="font-mono text-xs text-code-foreground/50">
            {tab}
          </span>
        ))}
        <CopyButton text={copyText(sample.code)} className="ml-auto" />
      </div>
      <div className="relative">
        <pre className="m-0 overflow-x-auto px-4 py-3.5 font-mono text-[13px] leading-[1.7] md:text-sm">
          <code>
            {sample.code.split("\n").map((line, index) => (
              <span key={index} className="block">
                <Line line={line} />
              </span>
            ))}
          </code>
        </pre>
      </div>
    </div>
  )
}
