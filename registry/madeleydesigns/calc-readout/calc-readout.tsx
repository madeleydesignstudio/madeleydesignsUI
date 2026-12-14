import * as React from "react"

import { cn } from "@/lib/utils"

type CalcReadoutProps = React.ComponentProps<"div"> & {
  /** What the result is. */
  label: string
  /** The result, already formatted. */
  value: string
  unit?: string
  /** Leave unset while there is nothing to judge. */
  check?: "pass" | "fail"
  /** The limit, in words, beside Pass or Fail. */
  checkLabel?: string
}

type CalcFieldProps = Omit<React.ComponentProps<"input">, "type"> & {
  label: string
  unit?: string
}

/**
 * Inputs, a result with its unit, and a check written out. The result is a
 * polite live region, so a change is announced once. Nothing moves.
 */
function CalcReadout({ label, value, unit, check, checkLabel, className, children, ...props }: CalcReadoutProps) {
  const labelId = React.useId()
  return (
    <div
      data-slot="calc-readout"
      role="group"
      aria-labelledby={labelId}
      className={cn("grid w-full border border-border md:grid-cols-[minmax(0,1fr)_14rem]", className)}
      {...props}
    >
      <div className="flex flex-col gap-4 bg-card p-5">{children}</div>
      <div className="flex flex-col justify-between gap-4 border-border bg-background p-5 max-md:border-t md:border-l">
        <span id={labelId} className="text-sm text-muted-foreground">
          {label}
        </span>
        <p aria-live="polite" className="m-0 font-mono text-4xl leading-none font-medium tabular-nums">
          {value}
          {unit && <span className="ml-1.5 text-base font-normal text-muted-foreground">{unit}</span>}
        </p>
        {check && (
          <p className="m-0 flex items-center gap-2 text-sm">
            <span aria-hidden="true" className={cn("size-[7px]", check === "pass" ? "bg-foreground" : "bg-primary")} />
            <span className="font-medium">{check === "pass" ? "Pass" : "Fail"}</span>
            {checkLabel && <span className="text-muted-foreground">{checkLabel}</span>}
          </p>
        )}
      </div>
    </div>
  )
}

function CalcField({ label, unit, id, className, ...props }: CalcFieldProps) {
  const autoId = React.useId()
  const fieldId = id ?? autoId
  return (
    <div data-slot="calc-field" className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={fieldId} className="text-sm text-muted-foreground">
        {label}
      </label>
      <div className="flex items-center rounded-md border border-border bg-background focus-within:border-foreground">
        <input
          id={fieldId}
          type="number"
          inputMode="decimal"
          className="h-10 min-w-0 flex-1 bg-transparent px-3 font-mono text-[15px] outline-none"
          {...props}
        />
        {unit && <span className="pr-3 font-mono text-xs text-muted-foreground">{unit}</span>}
      </div>
    </div>
  )
}

export { CalcReadout, CalcField }
export type { CalcReadoutProps, CalcFieldProps }
