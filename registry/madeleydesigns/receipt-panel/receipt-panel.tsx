"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

function ReceiptPanel({
  title,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  title?: React.ReactNode
}) {
  const titleId = React.useId()
  return (
    <section
      data-slot="receipt-panel"
      aria-labelledby={title ? titleId : undefined}
      className={cn("flex flex-col bg-card p-6 text-card-foreground md:p-8", className)}
      {...props}
    >
      {title && (
        <h2 id={titleId} className="m-0 mb-4 text-2xl leading-tight font-medium">
          {title}
        </h2>
      )}
      {children}
    </section>
  )
}

function ReceiptRows({ className, ...props }: React.ComponentProps<"dl">) {
  return (
    <dl
      data-slot="receipt-rows"
      className={cn("m-0 border-b border-rule", className)}
      {...props}
    />
  )
}

type ReceiptRowProps = Omit<React.ComponentProps<"div">, "children"> & {
  label: React.ReactNode
  value?: React.ReactNode
  /** Shown when there is no value yet. */
  placeholder?: React.ReactNode
  /** Adds a "Change" button that jumps back to the question. */
  onEdit?: () => void
  editLabel?: string
}

function ReceiptRow({
  label,
  value,
  placeholder = "Not yet",
  onEdit,
  editLabel = "Change",
  className,
  ...props
}: ReceiptRowProps) {
  // Flash the row briefly when its value changes, so the eye finds it.
  const [flash, setFlash] = React.useState(false)
  const first = React.useRef(true)
  const key = typeof value === "string" || typeof value === "number" ? value : null
  React.useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    setFlash(true)
    const timer = setTimeout(() => setFlash(false), 700)
    return () => clearTimeout(timer)
  }, [key])

  const empty = value === undefined || value === null || value === ""
  return (
    <div
      data-slot="receipt-row"
      data-flash={flash || undefined}
      className={cn(
        "grid grid-cols-[minmax(84px,auto)_1fr_auto] items-baseline gap-4 border-t border-rule py-2.5 transition-colors duration-700 motion-reduce:transition-none",
        flash && "bg-background",
        className
      )}
      {...props}
    >
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className={cn("m-0 text-base", empty && "text-muted-foreground")}>
        {empty ? placeholder : value}
      </dd>
      {onEdit ? (
        <button
          type="button"
          onClick={onEdit}
          className="cursor-pointer text-sm text-primary-text underline-offset-4 hover:underline"
        >
          {editLabel}
          <span className="sr-only">: {label}</span>
        </button>
      ) : (
        <span />
      )}
    </div>
  )
}

function ReceiptTotal({
  label,
  value,
  note,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label: React.ReactNode
  value: React.ReactNode
  note?: React.ReactNode
}) {
  return (
    <div
      data-slot="receipt-total"
      aria-live="polite"
      className={cn(
        "mt-5 flex flex-col gap-1 bg-strong px-5 py-4 text-strong-foreground",
        className
      )}
      {...props}
    >
      <span className="text-xs opacity-70">{label}</span>
      <span className="text-4xl leading-none font-bold tracking-[-0.03em] tabular-nums">
        {value}
      </span>
      {note && <span className="mt-1 text-xs opacity-70">{note}</span>}
    </div>
  )
}

export { ReceiptPanel, ReceiptRows, ReceiptRow, ReceiptTotal }
export type { ReceiptRowProps }
