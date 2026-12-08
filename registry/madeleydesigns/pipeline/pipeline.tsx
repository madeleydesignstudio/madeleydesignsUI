"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type StepStatus = "done" | "current" | "next"

type PipelineContextValue = {
  statusOf: (id: string) => StepStatus
  orientation: "horizontal" | "vertical"
  animate: boolean
  onStepClick?: (id: string) => void
}

const PipelineContext = React.createContext<PipelineContextValue | null>(null)

function usePipeline() {
  const context = React.useContext(PipelineContext)
  if (!context) throw new Error("PipelineStep must be used inside <Pipeline>.")
  return context
}

type PipelineProps = Omit<React.ComponentProps<"ol">, "onClick"> & {
  /** Id of the step in progress. Defaults to the first step. */
  current?: string
  /** Stacks vertically below 768px either way. */
  orientation?: "horizontal" | "vertical"
  /** Draws the red rule to the current step. Off with reduced motion. */
  animate?: boolean
  /** Makes done steps buttons, for flows that let you go back. */
  onStepClick?: (id: string) => void
}

function Pipeline({
  current,
  orientation = "horizontal",
  animate = true,
  onStepClick,
  className,
  children,
  ...props
}: PipelineProps) {
  const ids = React.Children.toArray(children).flatMap((child) =>
    React.isValidElement<{ id?: string }>(child) && child.props.id
      ? [child.props.id]
      : []
  )
  const currentIndex = Math.max(0, current ? ids.indexOf(current) : 0)

  const statusOf = React.useCallback(
    (id: string): StepStatus => {
      const index = ids.indexOf(id)
      if (index < currentIndex) return "done"
      if (index === currentIndex) return "current"
      return "next"
    },
    // ids is derived from children; join keeps the dependency stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ids.join("|"), currentIndex]
  )

  return (
    <PipelineContext.Provider
      value={{ statusOf, orientation, animate, onStepClick }}
    >
      <ol
        data-slot="pipeline"
        data-orientation={orientation}
        className={cn(
          "grid list-none p-0",
          orientation === "horizontal" &&
            "md:grid-flow-col md:auto-cols-fr",
          className
        )}
        {...props}
      >
        {children}
      </ol>
    </PipelineContext.Provider>
  )
}

type PipelineStepProps = Omit<React.ComponentProps<"li">, "title" | "id"> & {
  id: string
  title: React.ReactNode
  /** Short mono note beside the title, such as "2 weeks". */
  duration?: React.ReactNode
}

function PipelineStep({
  id,
  title,
  duration,
  className,
  children,
  ...props
}: PipelineStepProps) {
  const { statusOf, orientation, animate, onStepClick } = usePipeline()
  const status = statusOf(id)
  const reached = status !== "next"
  const [drawn, setDrawn] = React.useState(!animate)

  React.useEffect(() => {
    if (!animate) return
    const frame = requestAnimationFrame(() => setDrawn(true))
    return () => cancelAnimationFrame(frame)
  }, [animate])

  const horizontal = orientation === "horizontal"
  const titleNode =
    status === "done" && onStepClick ? (
      <button
        type="button"
        onClick={() => onStepClick(id)}
        className="cursor-pointer text-left underline-offset-4 hover:underline"
      >
        {title}
      </button>
    ) : (
      title
    )

  return (
    <li
      data-slot="pipeline-step"
      data-status={status}
      aria-current={status === "current" ? "step" : undefined}
      className={cn(
        "relative flex flex-col gap-2 pb-8 pl-8",
        horizontal && "md:pt-9 md:pr-8 md:pb-0 md:pl-0",
        className
      )}
      {...props}
    >
      {/* The rule: a hairline, with red drawn over it once reached. */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-0 bottom-0 left-[5px] w-0.5 bg-border",
          horizontal && "md:top-0 md:right-0 md:bottom-auto md:left-0 md:h-0.5 md:w-auto"
        )}
      >
        {reached && (
          <span
            className={cn(
              "absolute inset-0 origin-top bg-primary transition-transform duration-[400ms] ease-out motion-reduce:transition-none",
              horizontal && "md:origin-left",
              drawn ? "scale-100" : "scale-y-0",
              horizontal && (drawn ? "md:scale-100" : "md:scale-x-0 md:scale-y-100")
            )}
          />
        )}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-0 left-0 size-3 border-2",
          horizontal && "md:-top-[5px]",
          status === "current" && "border-primary bg-primary",
          status === "done" && "border-primary bg-background",
          status === "next" && "border-rule bg-background"
        )}
      />
      <div className="-mt-1 flex items-baseline justify-between gap-4 md:mt-0">
        <h3
          className={cn(
            "m-0 text-2xl leading-tight",
            status === "current"
              ? "font-bold text-primary-text"
              : "font-medium"
          )}
        >
          {titleNode}
        </h3>
        {duration && (
          <span className="shrink-0 font-mono text-xs text-muted-foreground">
            {duration}
          </span>
        )}
      </div>
      {children && (
        <div className="text-base leading-relaxed text-foreground">
          {children}
        </div>
      )}
      <span className="sr-only">
        {status === "done" ? "Done" : status === "current" ? "In progress" : "Next"}
      </span>
    </li>
  )
}

export { Pipeline, PipelineStep }
export type { PipelineProps, PipelineStepProps, StepStatus }
